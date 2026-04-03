export const platformOverrides = {
    modern: { shadowDom: 'native', customElements: 'native', cssVariables: true, resizeObserver: true },
    legacy: { shadowDom: 'shady', customElements: 'polyfill', cssVariables: 'polyfill', resizeObserver: false },
    ssr: { shadowDom: 'none', interactive: false }
};