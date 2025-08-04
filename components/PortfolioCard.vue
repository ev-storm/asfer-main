<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from "vue";
import { useThrottleFn } from "@vueuse/core";

// Composable для анимаций карточки
const useCardAnimation = () => {
  const cardOffset = ref(null);

  const generateTranslate = (el, e, value) => {
    if (!el) return;
    el.style.transform = `translate(${e.clientX * value}px, ${
      e.clientY * value
    }px)`;
  };

  const cumulativeOffset = (element) => {
    if (!element) return { top: 0, left: 0 };

    let top = 0,
      left = 0;
    do {
      top += element.offsetTop || 0;
      left += element.offsetLeft || 0;
      element = element.offsetParent;
    } while (element);

    return { top, left };
  };

  const handleMouseMove = (event, cardRef, refs) => {
    if (!cardRef.value) return;

    const e = event;
    const cardElement = cardRef.value;

    // Используем кэшированный offset
    if (!cardOffset.value) {
      cardOffset.value = cumulativeOffset(cardElement);
    }

    const offset = cardOffset.value;
    const x = ((e.pageX - offset.left - 350 / 2) * -1) / 100;
    const y = ((e.pageY - offset.top - 350 / 2) * -1) / 100;

    const matrix = [
      [1, 0, 0, -x * 0.00005],
      [0, 1, 0, -y * 0.00005],
      [0, 0, 1, 1],
      [0, 0, 0, 1],
    ];

    if (refs.circleRef?.value) generateTranslate(refs.circleRef.value, e, 0.05);
    if (refs.titleRef?.value) generateTranslate(refs.titleRef.value, e, 0.03);
    if (refs.titleImageRef?.value)
      generateTranslate(refs.titleImageRef.value, e, 0.03);
    if (refs.descriptionRef?.value)
      generateTranslate(refs.descriptionRef.value, e, 0.03);

    cardElement.style.transform = `matrix3d(${matrix.toString()})`;
  };

  const initCardOffset = (cardRef) => {
    if (cardRef.value) {
      cardOffset.value = cumulativeOffset(cardRef.value);
    }
  };

  return {
    handleMouseMove,
    initCardOffset,
  };
};

// Composable для управления модальным окном
const useModal = () => {
  const isOpen = ref(false);
  const isClosing = ref(false);
  const modalRef = ref(null);
  const backdropRef = ref(null);
  const cardRef = ref(null);
  const isAnimating = ref(false);

  const openModal = () => {
    console.log("openModal called");
    // Сначала показываем модальное окно в начальном состоянии
    isOpen.value = true;
    isClosing.value = false;
    isAnimating.value = false;

    // Даем браузеру время отрисовать начальное состояние
    requestAnimationFrame(() => {
      // Затем запускаем анимацию
      isAnimating.value = true;
      if (modalRef.value) {
        console.log("Adding modal-opening class");
        modalRef.value.classList.add("modal-opening");
      }
      if (backdropRef.value) {
        backdropRef.value.classList.add("modal-backdrop-active");
      }
    });
  };

  const closeModal = () => {
    console.log("closeModal called");
    if (!modalRef.value) {
      console.log("modalRef is null!");
      return;
    }
    isClosing.value = true;
    isAnimating.value = false;
    modalRef.value.classList.add("modal-closing");
    if (backdropRef.value) {
      backdropRef.value.classList.remove("modal-backdrop-active");
    }

    setTimeout(() => {
      isOpen.value = false;
      isClosing.value = false;
      if (modalRef.value) {
        modalRef.value.classList.remove("modal-opening", "modal-closing");
      }
    }, 500);
  };

  return {
    isOpen,
    isClosing,
    isAnimating,
    modalRef,
    backdropRef,
    cardRef,
    openModal,
    closeModal,
  };
};

// Функция для санитизации HTML
const sanitizeHtml = (html) => {
  if (!html) return "";

  // Простая санитизация - удаляем потенциально опасные теги и атрибуты
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "")
    .replace(/on\w+\s*=\s*["'][^"']*["']/gi, "")
    .replace(/javascript:/gi, "")
    .replace(/data:/gi, "");
};

const props = defineProps({
  description: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  backgroundImage: {
    type: String,
    default: "/assets/img/bord-mov.png",
  },
  titleImage: {
    type: String,
    default: "/assets/img/cases/svg/1.svg",
  },

  // Новые пропы для модального окна
  modalTitle: {
    type: String,
    default: "",
  },
  modalDescription: {
    type: String,
    default: "",
  },
  modalContent: {
    type: String,
    default: "",
  },
  modalImage: {
    type: String,
    default: "/assets/img/cases/1.png",
  },
  size: {
    type: String,
    default: "3 x 6",
  },
  developmentTime: {
    type: String,
    default: "2 дня",
  },
  cost: {
    type: String,
    default: "7 000 ₽",
  },
});

// Добавляем ref для отслеживания видимости
const cardWrapperRef = ref(null);
const isVisible = ref(false);

const emit = defineEmits(["toggle"]);

// Используем composables
const modal = useModal();
const {
  isOpen: isModalOpen,
  isClosing,
  isAnimating,
  modalRef,
  backdropRef,
  cardRef,
  openModal,
  closeModal,
} = modal;
const { handleMouseMove, initCardOffset } = useCardAnimation();

const circleRef = ref();
const descriptionRef = ref();
const titleRef = ref();
const titleImageRef = ref();

// Throttled функция для handleMouseMove
const throttledMouseMove = useThrottleFn((event) => {
  handleMouseMove(event, cardRef, {
    circleRef,
    titleRef,
    titleImageRef,
    descriptionRef,
  });
}, 16); // 60fps

// Мемоизированные вычисляемые свойства для производительности
const cardStyle = computed(() => ({
  backgroundImage: `url(${props.backgroundImage})`,
}));

const modalStyle = computed(() => ({
  backgroundImage: `url(${props.modalImage})`,
}));

const modalTitleText = computed(() => props.modalTitle || props.title);

const modalDescriptionText = computed(
  () => props.modalDescription || props.description
);

// Вычисляемое свойство для санитизированного контента
const sanitizedModalContent = computed(() => {
  return sanitizeHtml(props.modalContent);
});

const toggleExtended = () => {
  console.log("toggleExtended called");
  emit("toggle");

  if (!isModalOpen.value) {
    console.log("Opening modal");
    // Открываем модальное окно
    openModal();
  } else {
    console.log("Closing modal");
    // Закрываем модальное окно
    closeModal();
  }
};

// Сохраняем координаты клика
const handleClick = (event) => {
  console.log("handleClick called");
  try {
    // Stop event propagation to prevent it from reaching the document click handler
    event.stopPropagation();
    window.lastClickEvent = event;
    toggleExtended();
  } catch (error) {
    console.error("Error handling click:", error);
  }
};

const handleOutsideClick = (event) => {
  try {
    // Ignore clicks on the card itself
    if (cardRef.value && cardRef.value.contains(event.target)) {
      return;
    }

    if (isModalOpen.value && !isClosing.value) {
      // Check if click is outside both the modal and the card
      if (modalRef.value && !modalRef.value.contains(event.target)) {
        closeModal();
      }
    }
  } catch (error) {
    console.error("Error handling outside click:", error);
  }
};

// Обработка ошибок загрузки изображений
const handleImageError = (event, fallbackSrc) => {
  if (event.target.src !== fallbackSrc) {
    event.target.src = fallbackSrc;
  }
};

// Настраиваем Intersection Observer
onMounted(() => {
  try {
    // Инициализируем offset при монтировании
    initCardOffset(cardRef);

    document.addEventListener("mousemove", throttledMouseMove);
    document.addEventListener("click", handleOutsideClick);

    // Создаем Intersection Observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Обновляем видимость в зависимости от того, видна ли карточка
          isVisible.value = entry.isIntersecting;
        });
      },
      {
        threshold: 0.5, // Триггер когда 50% карточки видно/не видно
        rootMargin: "50px", // Небольшой отступ для более раннего срабатывания
      }
    );

    // Начинаем наблюдение
    if (cardWrapperRef.value) {
      observer.observe(cardWrapperRef.value);
    }

    // Очищаем observer при размонтировании
    onUnmounted(() => {
      observer.disconnect();
    });
  } catch (error) {
    console.error("Error in onMounted:", error);
  }
});

// Очищаем все обработчики при размонтировании
onUnmounted(() => {
  try {
    document.removeEventListener("mousemove", throttledMouseMove);
    document.removeEventListener("click", handleOutsideClick);
  } catch (error) {
    console.error("Error in onUnmounted:", error);
  }
});
</script>

<template>
  <div
    ref="cardWrapperRef"
    class="portfolio-card-wrapper"
    :class="{ 'is-visible': isVisible }"
    @click.stop="handleClick"
  >
    <div ref="cardRef" class="portfolio-card" :style="cardStyle">
      <!-- Статичные элементы с v-memo для оптимизации -->
      <div v-memo="[title]" ref="titleRef" class="portfolio-card__title">
        {{ title }}
      </div>

      <div
        v-memo="[titleImage]"
        ref="titleImageRef"
        class="portfolio-card__title-image"
      >
        <img
          :src="titleImage"
          alt=""
          @error="handleImageError($event, '/assets/img/cases/svg/1.svg')"
        />
      </div>

      <div
        v-memo="[description]"
        ref="descriptionRef"
        class="portfolio-card__description"
      >
        {{ description }}
      </div>

      <div class="portfolio-card__margin"></div>

      <!-- Статичные элементы с v-memo -->
      <div
        v-memo="[size, developmentTime, cost]"
        class="portfolio-card__option"
      >
        <h3>
          Размер <br /><b>{{ size }}</b>
        </h3>
        <div class="portfolio-card__option-margin"></div>
        <h3>
          Срок разработки<br /><b>{{ developmentTime }}</b>
        </h3>
        <div class="portfolio-card__option-margin"></div>
        <h3>
          Стоимость<br /><b>{{ cost }}</b>
        </h3>
      </div>

      <!-- Вынесенный SVG компонент -->
      <svg
        ref="circleRef"
        class="portfolio-card__logo"
        viewBox="0 0 69 57"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0.171875 28.8193C0.171875 44.1897 12.6321 56.65 28.0026 56.65C39.2885 56.65 49.0054 49.9322 53.3728 40.2772V56.6495H68.6008V0.988826H53.3728V17.3613C49.0054 7.7063 39.2885 0.988525 28.0026 0.988525C12.6321 0.988525 0.171875 13.4488 0.171875 28.8193Z"
          fill="#D9D9D9"
        />
      </svg>

      <div class="portfolio-card-blur"></div>
    </div>

    <!-- Модальное окно -->
    <Teleport to="body">
      <!-- Backdrop -->
      <div
        v-show="isModalOpen"
        ref="backdropRef"
        class="modal-backdrop"
        :class="{
          'modal-backdrop-active': isAnimating && !isClosing,
        }"
        @click="closeModal"
      ></div>

      <!-- Modal -->
      <div
        v-show="isModalOpen"
        ref="modalRef"
        class="portfolio-card-more"
        :class="{
          'modal-opening': isAnimating && !isClosing,
          'modal-closing': isClosing,
        }"
        :style="modalStyle"
        @click.stop
      >
        <div class="modal-header">
          <h2 class="modal-title">{{ modalTitleText }}</h2>
        </div>

        <div class="modal-content">
          <div class="modal-text">
            <h1 class="modal-description">
              {{ modalDescriptionText }}
            </h1>
            <div
              class="modal-full-content"
              v-if="sanitizedModalContent"
              v-html="sanitizedModalContent"
            ></div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style lang="scss" scoped>
@import "~/assets/css/portfolio.scss";
</style>
