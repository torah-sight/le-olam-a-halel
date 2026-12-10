// Downloads each recording once. The first request pulls the whole file into Cache Storage and is
// answered byte range by byte range as data arrives; later requests (seeks, loops, reloads, other
// language pages) come from the cache. Everything except same-origin audio is left to the browser.
'use strict';

/** Cache of full recordings; a new name drops older copies when this worker updates. */
const CACHE = 'recordings-v1';

/** Message type the pages listen for: `{type, url, share}`, share 0–1, or -1 when the download failed. */
const PROGRESS = 'recording-progress';

/** Smallest change of the downloaded share that is worth a message. */
const REPORT_STEP = 0.005;

/** Downloads in flight: URL → promise of a Download, or of null when the file cannot be cached. */
const downloads = new Map();

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
    event.waitUntil(
        (async () => {
            for (const name of await caches.keys()) {
                if (name.startsWith('recordings-') && name !== CACHE) {
                    await caches.delete(name);
                }
            }
            await self.clients.claim();
        })(),
    );
});

self.addEventListener('fetch', (event) => {
    const {request} = event;
    if (request.method === 'GET' && request.destination === 'audio' && new URL(request.url).origin === self.location.origin) {
        event.respondWith(serve(event));
    }
});

/**
 * Tells every open page how much of a recording has arrived.
 *
 * @param {string} url
 * @param {number} share
 */
async function broadcast(url, share) {
    for (const client of await self.clients.matchAll({type: 'window'})) {
        client.postMessage({type: PROGRESS, url, share});
    }
}

/**
 * Answers an audio request from the cache, from a download in flight, or by starting one.
 *
 * @param {FetchEvent} event
 * @returns {Promise<Response>}
 */
async function serve(event) {
    const {request} = event;
    const range = request.headers.get('Range');
    const cached = await caches.match(request.url, {cacheName: CACHE});
    if (cached) {
        const blob = await cached.blob();
        return answer(range, blob.size, cached.headers.get('Content-Type'), (start, end) => blob.slice(start, end + 1));
    }
    let pending = downloads.get(request.url);
    if (pending === undefined) {
        pending = Download.start(request.url);
        downloads.set(request.url, pending);
    }
    const download = await pending;
    if (download === null) {
        return fetch(request);
    }
    event.waitUntil(download.finished);
    return answer(range, download.size, download.type, (start, end) => download.stream(start, end));
}

/**
 * Builds a 200 or 206 response for the requested byte range.
 *
 * @param {string | null} range - `Range` request header
 * @param {number} size - file size, bytes
 * @param {string | null} type - content type
 * @param {(start: number, end: number) => BodyInit} body - bytes from start to end inclusive
 * @returns {Response}
 */
function answer(range, size, type, body) {
    const bounds = parseRange(range, size);
    if (bounds === null) {
        return new Response(null, {status: 416, headers: {'Content-Range': `bytes */${size}`}});
    }
    const [start, end] = bounds;
    const headers = {
        'Content-Type': type ?? 'audio/mpeg',
        'Content-Length': String(end - start + 1),
        'Accept-Ranges': 'bytes',
    };
    if (range !== null) {
        headers['Content-Range'] = `bytes ${start}-${end}/${size}`;
    }
    return new Response(body(start, end), {status: range === null ? 200 : 206, headers});
}

/**
 * Inclusive byte bounds of a `Range` header; the whole file without one; null if unsatisfiable.
 *
 * @param {string | null} range
 * @param {number} size
 * @returns {[number, number] | null}
 */
function parseRange(range, size) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range ?? '');
    if (match === null || (match[1] === '' && match[2] === '')) {
        return [0, size - 1];
    }
    if (match[1] === '') {
        return [Math.max(0, size - Number(match[2])), size - 1];
    }
    const start = Number(match[1]);
    const end = match[2] === '' ? size - 1 : Math.min(Number(match[2]), size - 1);
    return start < size && start <= end ? [start, end] : null;
}

/** One network download of a whole file, readable while it arrives and saved to the cache at the end. */
class Download {
    /**
     * Fetches the file; null when it cannot be cached (error status, unknown size).
     *
     * @param {string} url
     * @returns {Promise<Download | null>}
     */
    static async start(url) {
        try {
            const response = await fetch(url);
            const size = Number(response.headers.get('Content-Length'));
            if (response.ok && response.body !== null && size > 0) {
                return new Download(url, response, size);
            }
            void response.body?.cancel();
        } catch {
            // Offline: the browser retries with its own request.
        }
        downloads.delete(url);
        return null;
    }

    /**
     * @param {string} url
     * @param {Response} response
     * @param {number} size
     */
    constructor(url, response, size) {
        this.url = url;
        this.size = size;
        this.reported = 0;
        this.type = response.headers.get('Content-Type');
        /** @type {Uint8Array[]} */
        this.chunks = [];
        /** @type {number[]} start offset of each chunk */
        this.offsets = [];
        this.received = 0;
        this.failed = false;
        /** @type {(() => void)[]} */
        this.waiters = [];
        this.finished = this.pump(response.body.getReader())
            .then(() => caches.open(CACHE))
            .then((cache) => cache.put(url, this.toResponse()))
            .then(() => broadcast(url, 1))
            .catch(() => {
                this.failed = true;
                void broadcast(url, -1);
            })
            .finally(() => {
                downloads.delete(url);
                this.wake();
            });
    }

    /**
     * Reads the network body to the end.
     *
     * @param {ReadableStreamDefaultReader<Uint8Array>} reader
     */
    async pump(reader) {
        for (;;) {
            const {done, value} = await reader.read();
            if (done) {
                break;
            }
            this.offsets.push(this.received);
            this.chunks.push(value);
            this.received += value.byteLength;
            this.wake();
            this.report();
        }
        if (this.received !== this.size) {
            throw new Error('incomplete download');
        }
    }

    /** Sends the downloaded share when it has moved enough since the last message. */
    report() {
        const share = this.received / this.size;
        if (share < 1 && share - this.reported >= REPORT_STEP) {
            this.reported = share;
            void broadcast(this.url, share);
        }
    }

    /** The full file as a cacheable response. */
    toResponse() {
        const type = this.type ?? 'audio/mpeg';
        const headers = {'Content-Type': type, 'Content-Length': String(this.size)};
        return new Response(new Blob(this.chunks, {type}), {headers});
    }

    /** Resolves everyone waiting for more bytes. */
    wake() {
        const waiters = this.waiters;
        this.waiters = [];
        for (const resolve of waiters) {
            resolve();
        }
    }

    /**
     * Bytes from start to end inclusive, delivered as they arrive.
     *
     * @param {number} start
     * @param {number} end
     * @returns {ReadableStream<Uint8Array>}
     */
    stream(start, end) {
        let position = start;
        return new ReadableStream({
            pull: async (controller) => {
                while (position >= this.received && !this.failed) {
                    await new Promise((resolve) => this.waiters.push(resolve));
                }
                if (position >= this.received) {
                    controller.error(new Error('download failed'));
                    return;
                }
                const bytes = this.read(position, end + 1);
                position += bytes.byteLength;
                controller.enqueue(bytes);
                if (position > end) {
                    controller.close();
                }
            },
        });
    }

    /**
     * A copy of the bytes from `from` up to `to` (exclusive), within one chunk.
     *
     * @param {number} from
     * @param {number} to
     * @returns {Uint8Array}
     */
    read(from, to) {
        let low = 0;
        let high = this.offsets.length - 1;
        while (low < high) {
            const middle = (low + high + 1) >> 1;
            if (this.offsets[middle] <= from) {
                low = middle;
            } else {
                high = middle - 1;
            }
        }
        const chunk = this.chunks[low];
        const offset = from - this.offsets[low];
        return chunk.slice(offset, Math.min(chunk.byteLength, offset + to - from));
    }
}
