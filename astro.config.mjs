import { defineConfig } from 'astro/config';

// on GitHub Actions the site is built for GitHub Pages (kolesnikyulya20-svg.github.io/maren-aesthetics); locally it stays at "/"
const pages = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig(pages ? { site: 'https://kolesnikyulya20-svg.github.io', base: '/maren-aesthetics' } : {});
