<template>
  <NScrollbar
    :style="{
      overflow: 'auto',
      width: props.isPreview ? '100%' : '100vw',
      height: props.isPreview ? '100%' : '100vh',
    }"
  >
    <div class="login-page" :style="props.isPreview ? '' : 'min-width: 1200px;'">
      <banner />
      <n-spin :show="appStore.getLoginLoadingStatus" class="flex-1">
        <loginForm :is-preview="props.isPreview" />
      </n-spin>
    </div>
  </NScrollbar>
</template>

<script lang="ts" setup>
  import { onMounted } from 'vue';
  import { NScrollbar, NSpin } from 'naive-ui';

  import banner from './components/banner.vue';
  import loginForm from './components/login-form.vue';

  import useAppStore from '@/store/modules/app';

  const appStore = useAppStore();

  const props = defineProps<{
    isPreview?: boolean;
  }>();

  // 标记登录页加载完成，用于移除加载动画
  onMounted(() => {
    // 延迟100ms确保DOM完全渲染
    setTimeout(() => {
      const loadingEl = document.getElementById('loading');
      if (loadingEl) {
        loadingEl.style.display = 'none';
      }
      // 设置全局标记
      (window as any).__loginLoaded = true;
    }, 100);
  });
</script>

<style lang="less" scoped>
  .login-page {
    @apply flex items-center;
  }
</style>
