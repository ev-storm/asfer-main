<!-- ServicesAnimation.vue -->
<script setup>
import { ref, onMounted, onUnmounted } from "vue";

// Состояние для хранения позиции курсора и смещений
const mouseX = ref(0);
const transforms = ref({
  layer1: 0,
  layer2: 0,
  layer3: 0,
});

// Коэффициенты скорости для каждого слоя
const SPEED_MULTIPLIERS = {
  layer1: 0.05, // Самый медленный
  layer2: 0.08, // Средняя скорость
  layer3: 0.12, // Самый быстрый
};

// Генерация массивов изображений для слоев
const cityImages1 = ref([]);
const cityImages2 = ref([]);
const cityImages3 = ref([]);

// Функция для генерации массива изображений
const generateImageArray = (svgPath, arrayRef) => {
  const imageCount = Math.ceil(window.innerWidth / 200) + 4; // +4 для запаса

  for (let i = 0; i < imageCount * 2; i++) {
    arrayRef.value.push({
      id: i,
      src: svgPath,
    });
  }
};

// Обработчик движения мыши
const handleMouseMove = (event) => {
  mouseX.value = event.clientX;

  // Вычисляем относительное положение курсора (от -1 до 1)
  const relativeX = (mouseX.value / window.innerWidth) * 2 - 1;

  // Обновляем трансформации для каждого слоя
  transforms.value = {
    layer1: relativeX * window.innerWidth * SPEED_MULTIPLIERS.layer1,
    layer2: relativeX * window.innerWidth * SPEED_MULTIPLIERS.layer2,
    layer3: relativeX * window.innerWidth * SPEED_MULTIPLIERS.layer3,
  };
};

onMounted(() => {
  // Генерируем массивы для каждого слоя
  generateImageArray("/assets/svg/service/1.svg", cityImages1);
  generateImageArray("/assets/svg/service/2.svg", cityImages2);
  generateImageArray("/assets/svg/service/3.svg", cityImages3);

  // Добавляем слушатель движения мыши
  window.addEventListener("mousemove", handleMouseMove);
});

onUnmounted(() => {
  // Удаляем слушатель при размонтировании
  window.removeEventListener("mousemove", handleMouseMove);

  // Очищаем массивы
  cityImages1.value = [];
  cityImages2.value = [];
  cityImages3.value = [];
});
</script>

<template>
  <div class="services-animation">
    <div class="city-con-con">
      <div
        class="city-con city-con-1"
        :style="{ transform: `translateX(${transforms.layer1}px)` }"
      >
        <img
          v-for="image in cityImages1"
          :key="image.id"
          class="city"
          :src="image.src"
          alt=""
        />
      </div>
      <div
        class="city-con city-con-2"
        :style="{ transform: `translateX(${transforms.layer2}px)` }"
      >
        <img
          v-for="image in cityImages2"
          :key="image.id"
          class="city"
          :src="image.src"
          alt=""
        />
      </div>
      <div
        class="city-con city-con-3"
        :style="{ transform: `translateX(${transforms.layer3}px)` }"
      >
        <img
          v-for="image in cityImages3"
          :key="image.id"
          class="city"
          :src="image.src"
          alt=""
        />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.services-animation {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  pointer-events: none;
  z-index: 0;
}

.city-con-con {
  width: 100%;
  height: 250px;
  overflow: hidden;
  position: relative;
}

.city-con {
  display: flex;
  height: 100%;
  position: absolute;
  bottom: 0;
  left: -50%;
  width: fit-content;
  will-change: transform;
  transition: transform 0.1s ease-out;

  img {
    height: 100%;
    object-fit: contain;
  }

  &.city-con-1 {
    filter: blur(2px);
    z-index: 1;
  }

  &.city-con-2 {
    filter: blur(1px);
    z-index: 2;
  }

  &.city-con-3 {
    z-index: 3;
  }
}
</style>
