<template>
  <div
    v-if="loading"
    class="loader-overlay"
    :class="{ 'loader-ending': isEnding }"
  >
    <img
      :src="currentLoaderSrc"
      alt="loading"
      class="loader-image"
      :class="{ 'loader-image-ending': isEnding }"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const loading = ref(true);
const isEnding = ref(false);
const currentLoaderSrc = ref("/loader/loader.svg");

const loaderStart = Date.now();

function startEndingAnimation() {
  isEnding.value = true;
  currentLoaderSrc.value = "/loader/loader-end.svg";

  // Ждем завершения анимации и скрываем лоадер
  setTimeout(() => {
    loading.value = false;
  }, 2500); // Время завершающей анимации (2.5 сек)
}

function hideLoader() {
  const minDuration = 2800;
  const elapsed = Date.now() - loaderStart;
  const remaining = Math.max(0, minDuration - elapsed);

  setTimeout(() => {
    startEndingAnimation();
  }, remaining);
}

onMounted(() => {
  if (document.readyState === "complete") {
    hideLoader();
  } else {
    window.addEventListener("load", hideLoader);
  }
});

onUnmounted(() => {
  window.removeEventListener("load", hideLoader);
});
</script>

<style scoped>
.loader-overlay {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9999;
  width: 100vw;
  height: 100vh;
  background: #0b1e36d0;
  backdrop-filter: blur(30px);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.5s ease-in-out;
}

.loader-overlay.loader-ending {
  background: #0b1e36d0;
  backdrop-filter: blur(30px);
}

.loader-image {
  width: 100vw;
  height: auto;
  transition: all 0.5s ease-in-out;
}
</style>
