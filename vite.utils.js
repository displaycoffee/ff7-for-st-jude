/* Packages */
import tanstackRouter from '@tanstack/router-plugin/vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';
import sitemap from 'vite-plugin-sitemap';
import Icons from 'unplugin-icons/vite';
import { FileSystemIconLoader } from 'unplugin-icons/loaders';
import { fileURLToPath } from 'url';
import { assetFileNames, chunkFileNames, cssTarget, entryFileNames, tokensWatch } from '@displaycoffee/burmecia/vite';

/* Scripts */
import { sitemapConfig } from './vite.sitemap.js';

export const viteUtils = {
	plugins: [
		tanstackRouter({
			routesDirectory: './routes',
			generatedRouteTree: './routeTree.gen.ts',
			routeFileIgnorePattern: '^(scripts|styles)$',
		}),
		react(),
		basicSsl(),
		sitemap(sitemapConfig),
		tokensWatch(),
		Icons({
			compiler: 'jsx',
			jsx: 'react',
			customCollections: {
				pixel: FileSystemIconLoader(fileURLToPath(new URL('./src/_core/icons', import.meta.url))), // Pixel Operator 8 glyphs as SVGs, e.g. ~icons/pixel/angle-down
			},
		}),
	],
	assetFileNames,
	chunkFileNames,
	cssTarget,
	entryFileNames,
};
