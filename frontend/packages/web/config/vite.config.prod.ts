import configCompressPlugin from './plugin/compress';
import configVisualizerPlugin from './plugin/visualizer';
import baseConfig from './vite.config.base';
import legacy from '@vitejs/plugin-legacy';
import { mergeConfig } from 'vite';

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
        output: {
          manualChunks: (id) => {
            // 登录页相关代码独立拆分
            if (id.includes('views/base/login')) {
              return 'login';
            }
            // Naive UI 组件库独立拆分
            if (id.includes('node_modules/naive-ui')) {
              return 'naive-ui';
            }
            // Vue 生态相关
            if (id.includes('node_modules/vue') || id.includes('node_modules/vue-router') || id.includes('node_modules/pinia')) {
              return 'vue';
            }
            // 图表库独立拆分
            if (id.includes('node_modules/echarts')) {
              return 'chart';
            }
            // 其他第三方库
            if (id.includes('node_modules')) {
              return 'vendor';
            }
          },
        },
      },
      chunkSizeWarningLimit: 2000,
    },
  },
  baseConfig
);
