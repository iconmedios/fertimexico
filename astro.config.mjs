import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import UnoCSS from 'unocss/astro'
import svelte from '@astrojs/svelte';
import sitemap from '@astrojs/sitemap';
import robots from 'astro-robots';
import compressor from 'astro-compressor';
import { config } from './src/lib/site'
const domain = config.site.url;

// https://astro.build/config
export default defineConfig({
    site: domain,
    integrations: [icon(),UnoCSS({injectReset: false}),svelte(),sitemap(),robots(),compressor()],
    vite: {
        build: {
          //Personalizar los nombres de los archivos generados
          rollupOptions: {
            output: {
              entryFileNames: 'assets/js/app.[hash].js',
              chunkFileNames: 'assets/js/astro.[hash].js',
              assetFileNames: 'assets/css/style.[hash][extname]',
            },
          },
        },
      },

});