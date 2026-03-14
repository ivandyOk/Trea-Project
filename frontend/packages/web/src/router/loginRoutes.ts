import type { RouteRecordRaw } from 'vue-router';

// 登录页专用路由，只包含最基础的功能
const loginRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/base/login/index.vue'),
    meta: {
      title: '登录',
      noAuth: true,
    },
  },
];

export default loginRoutes;