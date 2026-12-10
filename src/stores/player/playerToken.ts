import {carburetorToken} from '@react-carburetor/core';
import {PlayerCarburetor} from '@/stores/player/PlayerCarburetor';

/** Creates a stopped player at the start. */
function createPlayer(): PlayerCarburetor {
    return new PlayerCarburetor({playing: false, current: 0, duration: 0});
}

/** Scope token of the song player. */
export const playerToken = carburetorToken(createPlayer, 'player');
