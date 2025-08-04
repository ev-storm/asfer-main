<template>
  <div ref="container" class="demo-container">
    <div v-if="loading" class="loading-overlay">
      <div class="loading-spinner"></div>
      <p>Загрузка эффектов...</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const container = ref(null);
const loading = ref(true);
let scene, camera, renderer, controls, cube;

onMounted(async () => {
  if (process.client) {
    const THREE = await import("three");
    const { OrbitControls } = await import(
      "three/examples/jsm/controls/OrbitControls.js"
    );

    initThree(THREE, OrbitControls);
    createCube(THREE);
    animate(THREE);
  }
});

onUnmounted(() => {
  if (renderer) {
    renderer.dispose();
  }
  if (controls) {
    controls.dispose();
  }
});

const initThree = (THREE, OrbitControls) => {
  // Создаем сцену
  scene = new THREE.Scene();
  scene.background = null;

  // Создаем камеру
  camera = new THREE.PerspectiveCamera(
    75,
    container.value.clientWidth / container.value.clientHeight,
    0.1,
    1000
  );
  camera.position.set(0, 0, 5);

  // Создаем рендерер
  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: false,
    premultipliedAlpha: false, // Для лучшей работы с прозрачностью
  });
  renderer.setSize(container.value.clientWidth, container.value.clientHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2; // Увеличиваем экспозицию
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.sortObjects = true; // Правильная сортировка прозрачных объектов

  container.value.appendChild(renderer.domElement);

  // Загружаем изображение как окружение
  const textureLoader = new THREE.TextureLoader();
  const envTexture = textureLoader.load("/assets/img/2.jpg");

  // Создаем кубическую карту из изображения
  const envMap = new THREE.CubeTexture([
    envTexture,
    envTexture,
    envTexture, // px, nx, py
    envTexture,
    envTexture,
    envTexture, // ny, pz, nz
  ]);
  scene.environment = envMap;

  // Добавляем очень интенсивное освещение для зеркального эффекта
  const ambientLight = new THREE.AmbientLight(0xffffff, 3.0);
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 4.5);
  directionalLight.position.set(5, 5, 5);
  scene.add(directionalLight);

  // Добавляем второй направленный свет
  const directionalLight2 = new THREE.DirectionalLight(0xffffff, 3.0);
  directionalLight2.position.set(-5, -5, -5);
  scene.add(directionalLight2);

  // Добавляем третий направленный свет для усиления зеркального эффекта
  const directionalLight3 = new THREE.DirectionalLight(0xffffff, 2.5);
  directionalLight3.position.set(0, 10, 0);
  scene.add(directionalLight3);

  // Множество цветных источников света с увеличенной интенсивностью
  const colors = [
    { color: 0xff4444, pos: [20, 0, 0], intensity: 3.0 },
    { color: 0x4444ff, pos: [-20, 0, 0], intensity: 3.0 },
    { color: 0x44ff44, pos: [0, 20, 0], intensity: 3.0 },
    { color: 0xffff44, pos: [0, 0, 20], intensity: 2.5 },
    { color: 0xff44ff, pos: [0, 0, -20], intensity: 2.5 },
    { color: 0xff8844, pos: [15, 15, 0], intensity: 2.0 },
    { color: 0x44ffff, pos: [-15, -15, 0], intensity: 2.0 },
    { color: 0xff44aa, pos: [0, 15, 15], intensity: 2.0 },
    { color: 0x88ff44, pos: [0, -15, -15], intensity: 2.0 },
    { color: 0xff4488, pos: [15, 0, 15], intensity: 1.8 },
    { color: 0x44ff88, pos: [-15, 0, -15], intensity: 1.8 },
    // Дополнительные источники света
    { color: 0xffaa44, pos: [25, 5, 5], intensity: 1.5 },
    { color: 0x44aaff, pos: [-25, -5, -5], intensity: 1.5 },
    { color: 0xaa44ff, pos: [5, 25, 5], intensity: 1.5 },
    { color: 0xff44aa, pos: [-5, -25, -5], intensity: 1.5 },
    { color: 0x44ffaa, pos: [5, 5, 25], intensity: 1.5 },
    { color: 0xaa44aa, pos: [-5, -5, -25], intensity: 1.5 },
    { color: 0xffffaa, pos: [10, 20, 10], intensity: 1.2 },
    { color: 0xaaffff, pos: [-10, -20, -10], intensity: 1.2 },
    { color: 0xffaaff, pos: [20, 10, 10], intensity: 1.2 },
    { color: 0xaaffaa, pos: [-20, -10, -10], intensity: 1.2 },
  ];

  colors.forEach(({ color, pos, intensity }) => {
    const light = new THREE.PointLight(color, intensity, 100);
    light.position.set(...pos);
    scene.add(light);
  });

  // Добавляем дополнительные источники света с анимацией
  const animatedLights = [
    { color: 0xff6666, basePos: [30, 0, 0], intensity: 2.0 },
    { color: 0x6666ff, basePos: [-30, 0, 0], intensity: 2.0 },
    { color: 0x66ff66, basePos: [0, 30, 0], intensity: 2.0 },
    { color: 0xffff66, basePos: [0, 0, 30], intensity: 2.0 },
  ];

  animatedLights.forEach(({ color, basePos, intensity }) => {
    const light = new THREE.PointLight(color, intensity, 150);
    light.position.set(...basePos);
    scene.add(light);

    // Сохраняем ссылку на свет для анимации
    if (!scene.animatedLights) scene.animatedLights = [];
    scene.animatedLights.push({
      light,
      basePos,
      speed: 0.02 + Math.random() * 0.03,
    });
  });

  // Настраиваем контролы
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.enableZoom = false;
  controls.enablePan = true;
  controls.enableRotate = true;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.5;

  window.addEventListener("resize", onWindowResize);
};

const createCube = (THREE) => {
  // Создаем геометрию куба
  const geometry = new THREE.BoxGeometry(2, 2, 2);

  // Создаем зеркальный стеклянный материал
  const material = new THREE.MeshStandardMaterial({
    color: 0x0066ff, // Синий цвет куба
    metalness: 0.9, // Высокая металличность для зеркального эффекта
    roughness: 0.0, // Полная гладкость для зеркала
    envMapIntensity: 5.0, // Очень высокая интенсивность отражения
    clearcoat: 1.0, // Максимальное прозрачное покрытие
    clearcoatRoughness: 0.0, // Полная гладкость прозрачного покрытия
    transparent: true, // Включаем прозрачность
    opacity: 0.8, // Увеличиваем непрозрачность еще больше
    side: THREE.DoubleSide, // Рендерим обе стороны
    depthWrite: false, // Отключаем запись в буфер глубины для лучшей прозрачности
    reflectivity: 1.0, // Максимальная отражательная способность
  });

  cube = new THREE.Mesh(geometry, material);
  scene.add(cube);
  loading.value = false;
};

const animate = (THREE) => {
  requestAnimationFrame(() => animate(THREE));

  if (cube) {
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;
  }

  // Анимация источников света
  if (scene && scene.animatedLights) {
    scene.animatedLights.forEach(({ light, basePos, speed }) => {
      const time = Date.now() * 0.001;
      light.position.x = basePos[0] + Math.sin(time * speed) * 10;
      light.position.y = basePos[1] + Math.cos(time * speed * 0.7) * 8;
      light.position.z = basePos[2] + Math.sin(time * speed * 0.5) * 6;
    });
  }

  if (controls) {
    controls.update();
  }

  if (renderer && scene && camera) {
    renderer.render(scene, camera);
  }
};

const onWindowResize = () => {
  if (camera && renderer && container.value) {
    camera.aspect = container.value.clientWidth / container.value.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.value.clientWidth, container.value.clientHeight);
  }
};
</script>

<style scoped>
.demo-container {
  width: 100%;
  height: 100%;
  border-radius: 20px;
  overflow: hidden;
  position: relative;
}

.demo-container canvas {
  display: block;
  width: 100% !important;
  height: 100% !important;
}

.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.8);
  color: white;
  z-index: 10;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-top: 3px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
