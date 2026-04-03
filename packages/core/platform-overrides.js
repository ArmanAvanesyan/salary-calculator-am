export const platformOverrides = {
    node: { fs: true, crypto: true },
    browser: { indexedDB: false, webWorkers: false, crypto: 'web' },
    worker: { noDom: true },
    reactNative: { polyfills: ['url', 'whatwg-fetch'] }
};