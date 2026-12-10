import {afterEach, describe, expect, it, rs} from '@rstest/core';
import {registerServiceWorker} from '@/entry/registerServiceWorker';

afterEach(() => {
    rs.unstubAllGlobals();
});

describe('registerServiceWorker', () => {
    it('registers sw.js at the site root over http(s)', () => {
        const register = rs.fn(() => Promise.resolve({}));
        rs.stubGlobal('navigator', {serviceWorker: {register}});
        rs.stubGlobal('window', {location: {protocol: 'https:'}});
        registerServiceWorker();
        expect(register).toHaveBeenCalledWith('../sw.js');
    });

    it('does nothing over file://, where there are no service workers', () => {
        const register = rs.fn(() => Promise.resolve({}));
        rs.stubGlobal('navigator', {serviceWorker: {register}});
        rs.stubGlobal('window', {location: {protocol: 'file:'}});
        registerServiceWorker();
        expect(register).not.toHaveBeenCalled();
    });

    it('does nothing in a browser without service workers', () => {
        rs.stubGlobal('navigator', {});
        rs.stubGlobal('window', {location: {protocol: 'https:'}});
        expect(() => registerServiceWorker()).not.toThrow();
    });

    it('lets the page go on when the registration fails', async () => {
        const register = rs.fn(() => Promise.reject(new Error('blocked')));
        rs.stubGlobal('navigator', {serviceWorker: {register}});
        rs.stubGlobal('window', {location: {protocol: 'https:'}});
        expect(() => registerServiceWorker()).not.toThrow();
        await new Promise((resolve) => setTimeout(resolve, 0));
        expect(register).toHaveBeenCalledTimes(1);
    });
});
