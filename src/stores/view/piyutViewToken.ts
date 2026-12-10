import {carburetorToken} from '@react-carburetor/core';
import {PiyutViewCarburetor} from '@/stores/view/PiyutViewCarburetor';

/** Creates the reader's view with part colours on and nothing picked. */
function createPiyutView(): PiyutViewCarburetor {
    return new PiyutViewCarburetor({acrostic: false, parts: true, nikud: false, flipped: false, selectedWord: null});
}

/** Scope token of the reader's view. */
export const piyutViewToken = carburetorToken(createPiyutView, 'piyutView');
