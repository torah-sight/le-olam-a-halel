import {CarburetorProvider} from '@react-carburetor/core';
import type {CarburetorScope} from '@react-carburetor/core';
import {StrictMode} from 'react';
import type {JSX} from 'react';
import {App} from '@/app/App';

/**
 * Builds the whole page tree around a scope.
 *
 * @param scope - stores of this render
 */
export function renderPageTree(scope: CarburetorScope): JSX.Element {
    return (
        <StrictMode>
            <CarburetorProvider scope={scope}>
                <App />
            </CarburetorProvider>
        </StrictMode>
    );
}
