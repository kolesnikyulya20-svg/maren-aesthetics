// GitHub Pages serves the site under /maren-aesthetics/, so root-relative links get that prefix (locally the base is "/")
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => (path.startsWith('/') && !path.startsWith('//') ? base + path : path);
