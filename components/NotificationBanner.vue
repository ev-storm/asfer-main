<script setup lang="ts">
interface Props {
  message: string;
  type?: "success" | "error" | "info";
  show: boolean;
}

const props = defineProps<Props>();
const emit = defineEmits(["close"]);

// Автоматически скрываем баннер через 3 секунды
watch(
  () => props.show,
  (newValue) => {
    if (newValue) {
      setTimeout(() => {
        emit("close");
      }, 3000);
    }
  }
);
</script>

<template>
  <Teleport to="body">
    <Transition name="slide-fade">
      <div v-if="show" class="notification-banner" :class="type">
        <div class="content">
          <span class="message">{{ message }}</span>
          <button class="close-btn" @click="$emit('close')">&times;</button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped lang="scss">
.notification-banner {
  position: fixed;
  bottom: 30px;
  left: 30px;
  z-index: 99999;
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(10px);
  padding: 15px 40px;
  border-radius: 40px;
  min-width: 300px;
  max-width: 400px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
}

.message {
  color: white;
  font-size: 14px;
  line-height: 1.4;
  flex-grow: 1;
}

.close-btn {
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.6);
  font-size: 20px;
  cursor: pointer;
  padding: 0;
  line-height: 1;
  transition: color 0.3s ease;

  &:hover {
    color: white;
  }
}

// Анимация появления/исчезновения
.slide-fade-enter-active {
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.slide-fade-leave-active {
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.slide-fade-enter-from {
  transform: translateX(-60px);
  opacity: 0;
}

.slide-fade-leave-to {
  transform: translateX(-60px);
  opacity: 0;
}

// Типы уведомлений (если понадобятся разные цвета)
.success {
  border-left: 3px solid #00ff95;
}

.error {
  border-left: 3px solid #ff4444;
}

.info {
  border-left: 3px solid #3498db;
}
</style>
