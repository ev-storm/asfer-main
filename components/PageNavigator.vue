<template>
  <nav class="page-navigator">
    <ul>
      <li v-for="anchor in anchors" :key="anchor.id">
        <button
          :class="{ active: activeAnchor === anchor.id }"
          @click="scrollToAnchor(anchor.id)"
        >
          <span class="dot"></span>
          <span class="label">{{ anchor.label }}</span>
        </button>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from "vue";
import { useRoute, onBeforeRouteLeave, onBeforeRouteUpdate } from "vue-router";

interface Anchor {
  id: string;
  label: string;
}

const anchors = ref<Anchor[]>([]);
const activeAnchor = ref<string | null>(null);
const route = useRoute();

let mutationObserver: MutationObserver | null = null;

function collectAnchors() {
  // Ищем все элементы с id, начинающимся с 'anchor_'
  const blocks = Array.from(
    document.querySelectorAll('[id^="anchor_"]')
  ) as HTMLElement[];
  anchors.value = blocks
    .filter((el) => el.offsetParent !== null) // только реально видимые
    .map((el) => ({
      id: el.id,
      label: el.getAttribute("data") || el.id,
    }));
}

function scrollToAnchor(id: string) {
  const el = document.getElementById(id);
  if (el) {
    const headerOffset = 80; // высота вашего header
    const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - headerOffset;
    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  }
}

function updateActiveAnchor() {
  let found = false;
  for (const anchor of anchors.value) {
    const el = document.getElementById(anchor.id);
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight / 2 && rect.bottom > 0) {
        activeAnchor.value = anchor.id;
        found = true;
        break;
      }
    }
  }
  if (!found) {
    activeAnchor.value = null;
  }
}

onMounted(() => {
  collectAnchors();
  window.addEventListener("scroll", updateActiveAnchor, { passive: true });
  window.addEventListener("resize", collectAnchors);
  updateActiveAnchor();
  // MutationObserver для отслеживания изменений DOM
  mutationObserver = new MutationObserver(() => {
    collectAnchors();
    updateActiveAnchor();
  });
  mutationObserver.observe(document.body, { childList: true, subtree: true });
});

watch(
  () => route.fullPath,
  async () => {
    anchors.value = [];
    await nextTick();
    setTimeout(() => {
      collectAnchors();
      updateActiveAnchor();
    }, 200);
  }
);

onBeforeRouteLeave(() => {
  anchors.value = [];
});
onBeforeRouteUpdate(() => {
  anchors.value = [];
});

onUnmounted(() => {
  window.removeEventListener("scroll", updateActiveAnchor);
  window.removeEventListener("resize", collectAnchors);
  if (mutationObserver) mutationObserver.disconnect();
});
</script>

<script lang="ts">
export default {};
</script>

<style scoped>
.page-navigator {
  position: fixed;
  top: 50%;
  left: 1%;
  transform: translateY(-50%);
  z-index: 1000;
  background: rgba(69, 107, 174, 0.2196078431);
  border-radius: 40px;
  padding: 16px 8px;
  transition: background 0.2s;
  backdrop-filter: blur(70px);
}
.page-navigator ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
.page-navigator li {
  margin-bottom: 12px;
}
.page-navigator button {
  display: flex;
  align-items: center;
  background: none;
  border: none;
  color: #fff;
  font-size: 16px;
  padding: 6px 8px;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
  position: relative;
}
.page-navigator .dot {
  display: inline-block;
  width: 5px;
  height: 12px;
  border-radius: 40px;
  background: #ffffff70;
  margin-right: 0px;
  transition: background 0.2s, box-shadow 0.2s, opacity 0.3s;
  opacity: 1;
}
.page-navigator button.active .dot,
.page-navigator button:hover .dot {
  background: #ffffff;
}
.page-navigator button.active .label,
.page-navigator button:hover .label {
  color: #ffffff;
  transition: all 0.3s ease-in-out;
}

.page-navigator:hover .dot,
.page-navigator:focus-within .dot {
  opacity: 0;
}
.page-navigator .label {
  opacity: 0;
  max-width: 0;
  white-space: nowrap;
  overflow: hidden;
  color: #ffffff6f;
  font-size: 15px;
  margin-left: 0;
  transition: opacity 0.3s, max-width 0.3s, margin-left 0.3s;
}
.page-navigator:hover .label,
.page-navigator:focus-within .label {
  opacity: 1;
  max-width: 200px;
  margin-left: 10px;
}
</style>
