<template>
  <n-config-provider :locale="naiveUILocale" :date-locale="naiveUIDateLocale">
    <n-message-provider>
      <n-dialog-provider>
        <RouterView />
      </n-dialog-provider>
    </n-message-provider>
  </n-config-provider>
</template>

<script setup lang="ts">
  import { dateZhCN, NConfigProvider, NDialogProvider, NMessageProvider, zhCN } from 'naive-ui';

  import useLocale from '@lib/shared/locale/useLocale';
// 获取当前语言
  const { currentLocale } = useLocale((message: string) => {
    // 登录页使用轻量级提示，不依赖复杂的消息系统
    // eslint-disable-next-line no-console
    console.log(message);
  });

  const naiveUILocale = computed(() => {
    return currentLocale.value === 'zh-CN' ? zhCN : zhCN; // 登录页只支持中文
  });

  const naiveUIDateLocale = computed(() => {
    return currentLocale.value === 'zh-CN' ? dateZhCN : dateZhCN;
  });
</script>