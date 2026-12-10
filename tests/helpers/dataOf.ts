import type {Carburetor} from '@react-carburetor/core';

/**
 * The raw state of a store, for assertions; the field is protected in the library.
 *
 * @param store - the store
 */
export function dataOf<T extends object>(store: Carburetor<T>): T {
    return (store as unknown as {data: T}).data;
}
