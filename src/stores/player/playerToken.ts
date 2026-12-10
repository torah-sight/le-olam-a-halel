import {carburetorToken} from '@react-carburetor/core';
import {PlayerCarburetor} from '@/stores/player/PlayerCarburetor';

/** Creates a stopped player with nothing downloaded. */
function createPlayer(): PlayerCarburetor {
    return new PlayerCarburetor({
        playing: false,
        loading: false,
        current: 0,
        duration: 0,
        buffered: 0,
        downloading: false,
        volume: 1,
        fileShare: 0,
        fileKnown: false,
    });
}

/** Scope token of the song player. */
export const playerToken = carburetorToken(createPlayer, 'player');
