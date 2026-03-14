import { createApp } from 'vue';
// TODO 国际化接口对接
import localforage from 'localforage';

import '@/assets/style/index.less';

import { setupI18n } from '@lib/shared/locale';
import useLocale from '@lib/shared/locale/useLocale';

import CrmIcon from '@/components/pure/crm-icon-font/index.vue';
import App from './App.vue';

// eslint-disable-next-line import/no-unresolved
import 'virtual:svg-icons-register';
import directive from './directive/index';
import useDiscreteApi from './hooks/useDiscreteApi';
import router from './router';
import store from './store';

// 判断当前是否在登录页
function isLoginPage() {
  const { hash } = window.location;
  return hash === '#/login' || hash === '' || hash === '#/';
}

async function setupApp() {
  const app = createApp(App);
  const { message } = useDiscreteApi();

  app.use(store);

  // 初始化本地存储（同步操作，不阻塞）
  localforage.config({
    driver: localforage.INDEXEDDB,
    name: 'CordysCrm',
    version: 1.0,
    storeName: 'crmTable',
  });

  // 对于登录页，先初始化i18n（必须先初始化，否则App.vue会用到），但不等待异步语言包
  if (isLoginPage()) {
    // 先同步初始化i18n（这步不阻塞，因为是同步操作）
    await setupI18n(app);
    
    // 注册最基本的组件和路由
    app.component('CrmIcon', CrmIcon);
    app.use(router);
    app.use(directive);

    // 立即挂载应用
    app.mount('#app');
  } else {
    // 非登录页，保持原有完整的初始化逻辑
    await setupI18n(app);
    app.component('CrmIcon', CrmIcon);

    const localLocale = localStorage.getItem('CRM-locale');
    if (!localLocale) {
      const locale = useLocale(message.loading);
      const { changeLocale } = locale;
      changeLocale('zh-CN');
    }

    app.use(router);

    app.use(directive);
    app.mount('#app');
  }
}

setupApp();
