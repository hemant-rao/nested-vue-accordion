import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

/**
 * Library build: ESM + CommonJS + UMD, Vue externalized.
 * The demo app still builds with Vue CLI, so the two pipelines stay separate.
 */
export default defineConfig({
  plugins: [vue()],
  // The demo app keeps its HTML/favicon in `public/`. A library build must not
  // copy those files into `dist`.
  publicDir: false,
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2020',
    sourcemap: true,
    cssCodeSplit: false,
    lib: {
      entry: fileURLToPath(new URL('./src/index.js', import.meta.url)),
      name: 'NestedVueAccordion',
      formats: ['es', 'cjs', 'umd'],
      fileName: (format) =>
        format === 'es'
          ? 'nested-vue-accordion.esm.js'
          : format === 'cjs'
            ? 'nested-vue-accordion.cjs'
            : 'nested-vue-accordion.umd.js',
      cssFileName: 'nested-vue-accordion',
    },
    rollupOptions: {
      external: ['vue'],
      output: {
        exports: 'named',
        globals: { vue: 'Vue' },
      },
    },
  },
})
