import { createRouter, createWebHistory } from 'vue-router';

import loginRoutes from './loginRoutes';
import type { App } from 'vue';

export const loginRouter = createRouter({
  history: createWebHistory(import.meta.env.VITE_APP_BASE_URL),
  routes: loginRoutes,
  strict: true,
  scrollBehavior: () => ({ left: 0, top: 0 }),
});

// 登录页路由配置
export function setupLoginRouter(app: App) {
  app.use(loginRouter);
}