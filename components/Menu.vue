<script setup lang="ts">
import { useMenuInteraction } from "~/composables/useMenuInteraction";
import { ref, onMounted } from "vue";

const {
  xMenu,
  currentPage,
  isModalVisible,
  focusedIndex,
  menuItems,

  indicatorStyle,
  cursorStyle,
  menuElement,
  setCurrentPage,
  openModal,
  closeModal,
  updateActiveElement,
} = useMenuInteraction();

// Состояние для подменю
const isSubmenuVisible = ref(false);

// Функции для управления подменю
const showSubmenu = () => {
  isSubmenuVisible.value = true;
};

const hideSubmenu = () => {
  isSubmenuVisible.value = false;
};

// Отладочная информация
onMounted(() => {
  const header = document.querySelector("header");
  if (header) {
    const computedStyle = window.getComputedStyle(header);
    console.log("Header position:", computedStyle.position);
    console.log("Header z-index:", computedStyle.zIndex);
    console.log("Header top:", computedStyle.top);
    console.log("Header left:", computedStyle.left);
    console.log("Header right:", computedStyle.right);
  }
});
</script>

<template>
  <header role="banner">
    <div class="logo">
      <nuxt-link to="/" aria-label="Перейти на главную страницу">
        <img src="/assets/svg/logo.svg" alt="Логотип ASFER" />
      </nuxt-link>
    </div>

    <nav class="menu-con" role="navigation" aria-label="Главное меню">
      <ul class="menu" ref="menuElement">
        <li
          v-for="(item, index) in menuItems"
          :key="item.path"
          class="menu-item"
          :class="{ 'has-submenu': item.label === 'О компании' }"
          @mouseenter="item.label === 'О компании' ? showSubmenu() : null"
          @mouseleave="item.label === 'О компании' ? hideSubmenu() : null"
        >
          <nuxt-link
            :to="item.path"
            :class="{ active: currentPage === item.path }"
            :aria-current="currentPage === item.path ? 'page' : undefined"
            :tabindex="focusedIndex === index ? 0 : -1"
            @click="setCurrentPage(item.path)"
          >
            {{ item.label }}
          </nuxt-link>
        </li>
      </ul>

      <div class="indicator" :style="indicatorStyle" aria-hidden="true"></div>
      <div
        class="submenu"
        :class="{ 'submenu-visible': isSubmenuVisible }"
        @mouseenter="showSubmenu"
        @mouseleave="hideSubmenu"
      >
        <div class="submenu-content">
          <h2>о компании</h2>
        </div>
      </div>
    </nav>

    <div class="modal-btn-con">
      <button
        class="modal-btn"
        :aria-label="
          isModalVisible ? 'Закрыть модальное окно' : 'Открыть модальное окно'
        "
        :aria-expanded="isModalVisible"
        @click="isModalVisible ? closeModal() : openModal()"
      >
        <transition name="fade-menu-btn">
          <img
            v-if="!isModalVisible"
            class="open-btn"
            src="/assets/svg/modal-open.svg"
            alt=""
            aria-hidden="true"
          />
        </transition>
        <transition name="fade-menu-btn">
          <img
            v-if="isModalVisible"
            class="close-btn"
            src="/assets/svg/modal-close.svg"
            alt=""
            aria-hidden="true"
          />
        </transition>
      </button>
    </div>

    <Modal :isVisible="isModalVisible" />
  </header>
</template>

<style lang="scss" scoped>
@import "~/assets/css/menu.scss";

// Дополнительные стили для подменю
.has-submenu {
  position: relative;
}

.submenu {
  position: absolute;
  top: 120%;
  left: 0;
  width: 100%;
  height: 300px;
  background: #5885d338;
  backdrop-filter: blur(100px);
  -webkit-backdrop-filter: blur(100px);
  border-radius: 40px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-20px);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 5;
}

.submenu-visible {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.submenu-content {
  padding: 2rem;
  color: white;

  h2 {
    font-family: "TTFirsNeue";
    font-weight: 400;
    font-size: 1.2rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin: 0;
  }
}
</style>
