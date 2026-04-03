export const platformOverrides = {
    react18: { concurrent: true, suspense: true },
    react17: { concurrent: false, suspense: false },
    nextjs: { clientComponent: true }
};