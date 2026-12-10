import {act} from 'react';

/** Loads the browser entry, which mounts the page at import time. */
export async function boot(): Promise<void> {
    (globalThis as {IS_REACT_ACT_ENVIRONMENT?: boolean}).IS_REACT_ACT_ENVIRONMENT = true;
    await act(async () => {
        await import('@/entry/client');
    });
}
