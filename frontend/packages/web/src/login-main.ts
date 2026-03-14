import { createApp } from 'vue';

// 登录页专用的最小化样式
import '@/assets/style/index.less';

import { setupI18n } from '@lib/shared/locale';
import useLocale from '@lib/shared/locale/useLocale';

import LoginApp from './LoginApp.vue';

import { setupLoginRouter } from './router/loginRouter';

async function setupLoginApp() {
  const app = createApp(LoginApp);

  // 注册国际化（异步但关键）
  await setupI18n(app);

  // 设置国际化
  const { changeLocale } = useLocale((message: string) => {
    // 登录页使用轻量级提示，不依赖复杂的消息系统
    console.log(message);
  });
  changeLocale('zh-CN');

  // 设置登录页专用路由
  setupLoginRouter(app);

  app.mount('#app');
}

setupLoginApp();
