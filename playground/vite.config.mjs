import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

/**
 * This playground behaves like a separate consumer application:
 * `nested-vue-accordion` is installed from `file:..` and resolved through the
 * package.json `exports` map, exactly like an npm install from the registry.
 */
export default defineConfig({
  plugins: [vue()],
  resolve: {
    // The package is linked from the repository root. Keep one Vue copy so the
    // accordion and the playground share the same runtime.
    dedupe: ['vue'],
    preserveSymlinks: true,
  },
  optimizeDeps: {
    // The library is rebuilt locally; serving the real ESM output prevents a
    // stale Vite dependency cache from hiding packaging regressions.
    exclude: ['nested-vue-accordion'],
  },
  server: {
    port: 5174,
    strictPort: true,
    fs: {
      allow: [
        fileURLToPath(new URL('.', import.meta.url)),
        fileURLToPath(new URL('..', import.meta.url)),
      ],
    },
  },
})
