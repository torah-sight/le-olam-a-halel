import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {describe, expect, it} from '@rstest/core';

/** A fetch event as the worker sees it. */
interface IFetchEvent {
    /** The request. */
    request: {method: string; destination: string; url: string; headers: {get: (name: string) => string | null}};
    /** What the worker answered with, if it answered. */
    answer: Promise<Response> | null;
    /** What the worker asked to keep alive. */
    kept: Promise<unknown>[];
    /** Answers the request. */
    respondWith: (answer: Promise<Response>) => void;
    /** Keeps the worker alive. */
    waitUntil: (work: Promise<unknown>) => void;
}

/** A loaded worker with its fakes. */
interface IWorker {
    /** The script's global scope. */
    scope: Record<string, unknown>;
    /** Handlers the script registered, by event name. */
    handlers: Map<string, (event: unknown) => void>;
    /** Entries of the fake Cache Storage, by URL. */
    store: Map<string, Response>;
    /** Messages sent to pages. */
    messages: {type: string; url: string; share: number}[];
    /** Names of caches that were deleted. */
    deleted: string[];
    /** Number of `fetch` calls made by the worker. */
    fetches: () => number;
}

const URL_OF_SONG = 'https://example.org/site/audio/song.mp3';
const BYTES = Uint8Array.from({length: 20}, (_, i) => i + 1);

/**
 * Splits bytes into a stream of equal chunks.
 *
 * @param bytes - the whole file
 * @param size - chunk size
 */
function streamOf(bytes: Uint8Array, size: number): ReadableStream<Uint8Array> {
    return new ReadableStream({
        start(controller) {
            for (let at = 0; at < bytes.length; at += size) {
                controller.enqueue(bytes.slice(at, at + size));
            }
            controller.close();
        },
    });
}

/**
 * Loads `public/sw.js` into a fresh scope with a fake network, cache and page list.
 *
 * @param network - answers the worker's fetch calls, one after another
 */
function load(network: (call: number) => Promise<Response>): IWorker {
    const handlers = new Map<string, (event: unknown) => void>();
    const store = new Map<string, Response>();
    const messages: IWorker['messages'] = [];
    const deleted: string[] = [];
    let calls = 0;
    const caches = {
        match: async (url: string) => store.get(url)?.clone(),
        open: async () => ({put: async (url: string, response: Response) => void store.set(url, response)}),
        keys: async () => ['recordings-v0', 'recordings-v1', 'other'],
        delete: async (name: string) => void deleted.push(name),
    };
    const client = {postMessage: (message: IWorker['messages'][number]) => void messages.push(message)};
    const self = {
        location: {origin: 'https://example.org'},
        addEventListener: (type: string, handler: (event: unknown) => void) => void handlers.set(type, handler),
        skipWaiting: () => undefined,
        clients: {claim: async () => undefined, matchAll: async () => [client]},
    };
    const scope = {
        self,
        caches,
        fetch: () => network(++calls),
        Response,
        ReadableStream,
        Blob,
        URL,
        Promise,
        Error,
    };
    vm.runInNewContext(readFileSync('public/sw.js', 'utf8'), scope);
    return {scope, handlers, store, messages, deleted, fetches: () => calls};
}

/**
 * A fetch event for a URL.
 *
 * @param url - requested address
 * @param options - method, destination and the Range header
 */
function event(url: string, options: {method?: string; destination?: string; range?: string} = {}): IFetchEvent {
    const request = {
        method: options.method ?? 'GET',
        destination: options.destination ?? 'audio',
        url,
        headers: {get: (name: string) => (name === 'Range' ? (options.range ?? null) : null)},
    };
    const fake: IFetchEvent = {
        request,
        answer: null,
        kept: [],
        respondWith: (answer) => void (fake.answer = answer),
        waitUntil: (work) => void fake.kept.push(work),
    };
    return fake;
}

/**
 * The song as a network answer.
 *
 * @param bytes - the file
 * @param length - the Content-Length to claim
 */
function song(bytes: Uint8Array = BYTES, length: number = bytes.length): Promise<Response> {
    const headers = {'Content-Length': String(length), 'Content-Type': 'audio/mpeg'};
    return Promise.resolve(new Response(streamOf(bytes, 5), {status: 200, headers}));
}

/**
 * Runs the fetch handler and returns the response it gave.
 *
 * @param worker - the loaded worker
 * @param fake - the event
 */
async function serve(worker: IWorker, fake: IFetchEvent): Promise<Response> {
    worker.handlers.get('fetch')?.(fake);
    if (fake.answer === null) {
        throw new Error('the worker did not answer');
    }
    return fake.answer;
}

/**
 * The bytes of a response body.
 *
 * @param response - the response
 */
async function bytesOf(response: Response): Promise<number[]> {
    return [...new Uint8Array(await response.arrayBuffer())];
}

describe('range helpers', () => {
    const worker = load(() => song());
    const parseRange = worker.scope['parseRange'] as (range: string | null, size: number) => [number, number] | null;

    it('serve the whole file without a range or with an empty one', () => {
        expect(parseRange(null, 100)).toEqual([0, 99]);
        expect(parseRange('bytes=0-', 100)).toEqual([0, 99]);
        expect(parseRange('bytes=-', 100)).toEqual([0, 99]);
        expect(parseRange('garbage', 100)).toEqual([0, 99]);
    });

    it('read a closed range, an open range and a suffix', () => {
        expect(parseRange('bytes=10-20', 100)).toEqual([10, 20]);
        expect(parseRange('bytes=10-', 100)).toEqual([10, 99]);
        expect(parseRange('bytes=-5', 100)).toEqual([95, 99]);
    });

    it('clip a range to the file', () => {
        expect(parseRange('bytes=90-500', 100)).toEqual([90, 99]);
        expect(parseRange('bytes=-500', 100)).toEqual([0, 99]);
    });

    it('refuse a range that starts after the end or runs backwards', () => {
        expect(parseRange('bytes=100-', 100)).toBeNull();
        expect(parseRange('bytes=50-40', 100)).toBeNull();
    });
});

describe('answer', () => {
    const worker = load(() => song());
    const answer = worker.scope['answer'] as (
        range: string | null,
        size: number,
        type: string | null,
        body: (start: number, end: number) => BodyInit,
    ) => Response;
    const slice = (start: number, end: number): BodyInit => BYTES.slice(start, end + 1);

    it('answers 200 with the length and type when no range is asked', async () => {
        const response = answer(null, 20, 'audio/mpeg', slice);
        expect(response.status).toBe(200);
        expect(response.headers.get('Content-Length')).toBe('20');
        expect(response.headers.get('Content-Type')).toBe('audio/mpeg');
        expect(response.headers.get('Accept-Ranges')).toBe('bytes');
        expect(await bytesOf(response)).toHaveLength(20);
    });

    it('answers 206 with the range for a range request', async () => {
        const response = answer('bytes=5-9', 20, null, slice);
        expect(response.status).toBe(206);
        expect(response.headers.get('Content-Range')).toBe('bytes 5-9/20');
        expect(response.headers.get('Content-Type')).toBe('audio/mpeg');
        expect(await bytesOf(response)).toEqual([6, 7, 8, 9, 10]);
    });

    it('answers 416 when the range cannot be satisfied', () => {
        const response = answer('bytes=40-', 20, null, slice);
        expect(response.status).toBe(416);
        expect(response.headers.get('Content-Range')).toBe('bytes */20');
    });
});

describe('fetch handler', () => {
    it('leaves everything except same-origin audio GET requests to the browser', () => {
        const worker = load(() => song());
        for (const other of [
            event(URL_OF_SONG, {method: 'POST'}),
            event(URL_OF_SONG, {destination: 'image'}),
            event('https://other.example/song.mp3'),
        ]) {
            worker.handlers.get('fetch')?.(other);
            expect(other.answer).toBeNull();
        }
        expect(worker.fetches()).toBe(0);
    });

    it('downloads the file once, answers from the stream and keeps the whole file in the cache', async () => {
        const worker = load(() => song());
        const fake = event(URL_OF_SONG);
        const response = await serve(worker, fake);
        expect(response.status).toBe(200);
        expect(await bytesOf(response)).toEqual([...BYTES]);
        await Promise.all(fake.kept);
        expect(worker.fetches()).toBe(1);
        expect([...worker.store.keys()]).toEqual([URL_OF_SONG]);
        expect(await bytesOf(worker.store.get(URL_OF_SONG) as Response)).toEqual([...BYTES]);
    });

    it('serves ranges while the download is on, with one download for all of them', async () => {
        const worker = load(() => song());
        const first = event(URL_OF_SONG, {range: 'bytes=0-'});
        const tail = event(URL_OF_SONG, {range: 'bytes=15-'});
        const [head, end] = await Promise.all([serve(worker, first), serve(worker, tail)]);
        expect(head.status).toBe(206);
        expect(await bytesOf(end)).toEqual([16, 17, 18, 19, 20]);
        expect(end.headers.get('Content-Range')).toBe('bytes 15-19/20');
        expect(await bytesOf(head)).toEqual([...BYTES]);
        await Promise.all([...first.kept, ...tail.kept]);
        expect(worker.fetches()).toBe(1);
    });

    it('serves later requests from the cache, ranges included, without the network', async () => {
        const worker = load(() => song());
        const first = event(URL_OF_SONG);
        await bytesOf(await serve(worker, first));
        await Promise.all(first.kept);
        const again = await serve(worker, event(URL_OF_SONG, {range: 'bytes=-4'}));
        expect(again.status).toBe(206);
        expect(again.headers.get('Content-Range')).toBe('bytes 16-19/20');
        expect(await bytesOf(again)).toEqual([17, 18, 19, 20]);
        expect(await bytesOf(await serve(worker, event(URL_OF_SONG)))).toEqual([...BYTES]);
        expect(worker.fetches()).toBe(1);
    });

    it('tells every page how much has arrived, ending with the whole', async () => {
        const worker = load(() => song());
        const fake = event(URL_OF_SONG);
        await bytesOf(await serve(worker, fake));
        await Promise.all(fake.kept);
        const shares = worker.messages.map((message) => message.share);
        expect(shares.at(-1)).toBe(1);
        expect(shares.slice(0, -1).every((share) => share > 0 && share < 1)).toBe(true);
        expect(worker.messages.every((message) => message.type === 'recording-progress' && message.url === URL_OF_SONG)).toBe(true);
    });

    it('does not cache a download that came up short, and tells the pages it failed', async () => {
        const worker = load(() => song(BYTES.slice(0, 15), 20));
        const fake = event(URL_OF_SONG);
        const response = await serve(worker, fake);
        await bytesOf(response).catch(() => []);
        await Promise.all(fake.kept);
        expect(worker.store.size).toBe(0);
        expect(worker.messages.at(-1)?.share).toBe(-1);
    });

    it('leaves the request to the browser when the file has no length or the network fails', async () => {
        const direct = (): Response => new Response('direct');
        const noLength = load((call) => (call === 1 ? Promise.resolve(new Response('x')) : Promise.resolve(direct())));
        expect(await (await serve(noLength, event(URL_OF_SONG))).text()).toBe('direct');
        const offline = load((call) => (call === 1 ? Promise.reject(new Error('offline')) : Promise.resolve(direct())));
        expect(await (await serve(offline, event(URL_OF_SONG))).text()).toBe('direct');
        const refused = load((call) =>
            call === 1 ? Promise.resolve(new Response('no', {status: 404, headers: {'Content-Length': '2'}})) : Promise.resolve(direct()),
        );
        expect(await (await serve(refused, event(URL_OF_SONG))).text()).toBe('direct');
    });
});

describe('lifecycle', () => {
    it('takes over at once and drops older recording caches only', async () => {
        const worker = load(() => song());
        const activate = {waitUntil: (work: Promise<unknown>) => void (kept = work)};
        let kept: Promise<unknown> = Promise.resolve();
        worker.handlers.get('install')?.({});
        worker.handlers.get('activate')?.(activate);
        await kept;
        expect(worker.deleted).toEqual(['recordings-v0']);
    });
});
