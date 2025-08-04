<script setup lang="ts">
import { usePageBackground } from "~/composables/usePageBackground";
import { onMounted } from "vue";
import PageNavigator from "~/components/PageNavigator.vue";
import Footer from "~/components/Footer.vue";

// Инициализируем управление фоном страниц
const { initBackground } = usePageBackground();

// Инициализируем фон при загрузке layout
onMounted(() => {
  initBackground();
});
</script>

<template>
  <div class="app-container">
    <Menu />
    <Loader />
    <PageNavigator />
    <main class="main-content">
      <slot />
    </main>
    <Footer />
  </div>
</template>

<style lang="scss">
@use "~/assets/css/variables.scss" as *;

body {
  margin: 0;
  padding: 0;
  background-color: $bg-default;
  transition: background-color 0.3s ease-in-out;
  min-height: 100vh;
  overflow-x: hidden;
}

.app-container {
  position: relative;
  min-height: 100vh;
  width: 100%;
  overflow-x: hidden;
}

.main-content {
  min-height: 100vh;
  padding-top: 100px;
  position: relative;
  width: 100%;
  z-index: 1;
  perspective: 1000px;
  transform-style: preserve-3d;
}

// Оптимизированные анимации страниц
.page-enter-active,
.page-leave-active {
  transition: all 0.5s ease-in-out;
  will-change: opacity, transform;
  backface-visibility: hidden;
  position: absolute;
  width: 100%;
}

.page-enter-from {
  opacity: 0;
  transform: translateX(60px);
}

.page-leave-to {
  opacity: 0;
  transform: translateX(-60px);
}
</style>
