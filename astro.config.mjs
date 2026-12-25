// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	// Canonical origin: used for canonical URLs, absolute OG URLs and the sitemap.
	site: 'https://centerautomation.ai',
	trailingSlash: 'ignore',
	// English at /, Turkish at /tr/, German at /de/. Copy lives in src/i18n/.
	i18n: {
		defaultLocale: 'en',
		locales: ['en', 'tr', 'de'],
		routing: { prefixDefaultLocale: false },
	},
	integrations: [
		sitemap({
			i18n: {
				defaultLocale: 'en',
				locales: { en: 'en', tr: 'tr', de: 'de' },
			},
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
	// Fonts are downloaded at build time and served from this site (no third-party requests).
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: 'Instrument Sans',
			cssVariable: '--font-brand',
			weights: ['400 700'],
			styles: ['normal'],
			subsets: ['latin', 'latin-ext'], // latin-ext covers Turkish ş ğ ı İ and German ß
			display: 'swap',
			fallbacks: ['ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
		},
	],
});
