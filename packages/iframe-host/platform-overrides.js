export const platformOverrides = {
    crossOrigin: { postMessage: true, sandbox: ['allow-scripts', 'allow-same-origin'] },
    sameOrigin: { sandbox: [] },
    sandboxed: { sandbox: ['allow-scripts'] }
};