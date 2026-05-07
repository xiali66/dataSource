import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import federation from '@originjs/vite-plugin-federation'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: 'data-source-app',
      filename: 'remoteEntry.js',
      exposes: {
        './DataSourceIndex': './src/views/dataSource/index.vue'
      },
      shared: ['vue', 'vue-router', 'ant-design-vue']
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
