<template>
  <div ref="container" class="three-container">
    <div v-if="loading" class="loading-overlay">
      <div class="loading-spinner"></div>
      <p>Загрузка 3D модели...</p>
    </div>
    <div v-if="error" class="error-overlay">
      <p>Ошибка загрузки модели</p>
      <button @click="retryLoad" class="retry-btn">Повторить</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const props = defineProps({
  modelPath: {
    type: String,
    required: true,
  },
});

const container = ref(null);
const loading = ref(true);
const error = ref(false);
let scene, camera, renderer, controls, model;

onMounted(async () => {
  // Загружаем Three.js только на клиенте
  if (process.client) {
    const THREE = await import("three");
    const { GLTFLoader } = await import(
      "three/examples/jsm/loaders/GLTFLoader.js"
    );
    const { OrbitControls } = await import(
      "three/examples/jsm/controls/OrbitControls.js"
    );

    initThree(THREE, GLTFLoader, OrbitControls);
    loadModel(THREE, GLTFLoader);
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

const initThree = (THREE, GLTFLoader, OrbitControls) => {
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
  });
  renderer.setSize(container.value.clientWidth, container.value.clientHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;

  container.value.appendChild(renderer.domElement);

  // Создаем программное цветное окружение для отражений
  const createGradientTexture = (size, color1, color2) => {
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");

    const gradient = ctx.createLinearGradient(0, 0, size, size);
    gradient.addColorStop(0, color1);
    gradient.addColorStop(1, color2);

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);

    return new THREE.CanvasTexture(canvas);
  };

  // Создаем градиентные текстуры для каждой стороны куба
  const envTextures = [
    createGradientTexture(512, "#ff4444", "#ff8844"), // px - красный к оранжевому
    createGradientTexture(512, "#4444ff", "#8844ff"), // nx - синий к фиолетовому
    createGradientTexture(512, "#44ff44", "#44ff88"), // py - зеленый к голубому
    createGradientTexture(512, "#ff44ff", "#ff8844"), // ny - розовый к оранжевому
    createGradientTexture(512, "#44ffff", "#4488ff"), // pz - голубой к синему
    createGradientTexture(512, "#ffff44", "#ff8844"), // nz - желтый к оранжевому
  ];

  const envMap = new THREE.CubeTexture(envTextures);
  scene.environment = envMap;

  // Добавляем освещение
  const ambientLight = new THREE.AmbientLight(0xffffff, 1.0);
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 2.0);
  directionalLight.position.set(5, 5, 5);
  scene.add(directionalLight);

  const pointLight = new THREE.PointLight(0xffffff, 1.5, 120);
  pointLight.position.set(-5, 5, 5);
  scene.add(pointLight);

  // Добавляем множество цветных источников света
  const redLight = new THREE.PointLight(0xff4444, 1.5, 100);
  redLight.position.set(20, 0, 0);
  scene.add(redLight);

  const blueLight = new THREE.PointLight(0x4444ff, 1.5, 100);
  blueLight.position.set(-20, 0, 0);
  scene.add(blueLight);

  const greenLight = new THREE.PointLight(0x44ff44, 1.5, 100);
  greenLight.position.set(0, 20, 0);
  scene.add(greenLight);

  const yellowLight = new THREE.PointLight(0xffff44, 1.2, 80);
  yellowLight.position.set(0, 0, 20);
  scene.add(yellowLight);

  const purpleLight = new THREE.PointLight(0xff44ff, 1.2, 80);
  purpleLight.position.set(0, 0, -20);
  scene.add(purpleLight);

  const orangeLight = new THREE.PointLight(0xff8844, 1.0, 70);
  orangeLight.position.set(15, 15, 0);
  scene.add(orangeLight);

  const cyanLight = new THREE.PointLight(0x44ffff, 1.0, 70);
  cyanLight.position.set(-15, -15, 0);
  scene.add(cyanLight);

  const pinkLight = new THREE.PointLight(0xff44aa, 1.0, 70);
  pinkLight.position.set(0, 15, 15);
  scene.add(pinkLight);

  const limeLight = new THREE.PointLight(0x88ff44, 1.0, 70);
  limeLight.position.set(0, -15, -15);
  scene.add(limeLight);

  const magentaLight = new THREE.PointLight(0xff4488, 0.8, 60);
  magentaLight.position.set(15, 0, 15);
  scene.add(magentaLight);

  const tealLight = new THREE.PointLight(0x44ff88, 0.8, 60);
  tealLight.position.set(-15, 0, -15);
  scene.add(tealLight);

  // Настраиваем контролы
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.enableZoom = false; // Запрещаем увеличение
  controls.enablePan = true;
  controls.enableRotate = true;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.5;

  // Обработчик изменения размера окна
  window.addEventListener("resize", onWindowResize);
};

const loadModel = (THREE, GLTFLoader) => {
  const loader = new GLTFLoader();

  loader.load(
    props.modelPath,
    (gltf) => {
      model = gltf.scene;

      // Применяем металлическую текстуру ко всем материалам модели
      model.traverse((child) => {
        if (child.isMesh) {
          // Создаем металлический материал с рассеиванием
          const metalMaterial = new THREE.MeshStandardMaterial({
            color: 0xcccccc,
            metalness: 0.7,
            roughness: 0.4,
            envMapIntensity: 2.0,
            clearcoat: 0.6,
            clearcoatRoughness: 0.3,
          });

          child.material = metalMaterial;
        }
      });

      // Центрируем модель
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      model.position.sub(center);

      // Масштабируем модель
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z);
      const scale = 2 / maxDim;
      model.scale.setScalar(scale);

      scene.add(model);
      loading.value = false;
      error.value = false;
    },
    (progress) => {
      console.log(
        "Loading progress:",
        (progress.loaded / progress.total) * 100 + "%"
      );
    },
    (loadError) => {
      console.error("Error loading model:", loadError);
      loading.value = false;
      error.value = true;
    }
  );
};

const retryLoad = async () => {
  if (process.client) {
    error.value = false;
    loading.value = true;

    const THREE = await import("three");
    const { GLTFLoader } = await import(
      "three/examples/jsm/loaders/GLTFLoader.js"
    );

    loadModel(THREE, GLTFLoader);
  }
};

const animate = (THREE) => {
  requestAnimationFrame(() => animate(THREE));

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
.three-container {
  width: 100%;
  height: 100%;
  border-radius: 20px;
  overflow: hidden;
  position: relative;
}

.three-container canvas {
  display: block;
  width: 100% !important;
  height: 100% !important;
}

.loading-overlay,
.error-overlay {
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

.retry-btn {
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.5);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 5px;
  cursor: pointer;
  margin-top: 1rem;
  transition: all 0.3s ease;
}

.retry-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.05);
}
</style>
