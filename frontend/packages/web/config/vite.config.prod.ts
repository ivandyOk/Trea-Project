import configCompressPlugin from './plugin/compress';
import configVisualizerPlugin from './plugin/visualizer';
import baseConfig from './vite.config.base';
import legacy from '@vitejs/plugin-legacy';
import { mergeConfig } from 'vite';
import { resolve } from 'path';

export default mergeConfig(
  {
    mode: 'production',
    plugins: [
      configCompressPlugin('gzip'),
      configVisualizerPlugin(),
      // 兼容性配置，配合package.json中的browserslist使用
      legacy({
        targets: ['defaults', 'not IE 11'],
      }),
    ],
    build: {
      rollupOptions: {
        input: {
          main: resolve(__dirname, '../index.html'),
          login: resolve(__dirname, '../login.html'),
        },
        output: {
          manualChunks: {
            vue: ['vue', 'vue-router', 'pinia', '@vueuse/core', 'vue-i18n'],
            chart: ['echarts', 'vue-echarts'],
          },
        },
      },
      chunkSizeWarningLimit: 2000,
    },
  },
  baseConfig
);
