import {
  ref,
  computed,
  onMounted,
  onBeforeUnmount,
  watch,
  nextTick,
} from "vue";
import { useMouse } from "@vueuse/core";
import { useRouter } from "vue-router";
// Простая функция throttle без lodash
const throttle = (func: Function, delay: number) => {
  let timeoutId: NodeJS.Timeout;
  return (...args: any[]) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

// Типизация
interface MenuItem {
  path: string;
  label: string;
  position: string;
}

interface IndicatorStyle {
  left: string;
  width?: string;
  [key: string]: string | undefined;
}

export const useMenuInteraction = () => {
  const { x, y } = useMouse();
  const router = useRouter();

  // Состояние
  const xMenu = ref(0);
  const currentPage = ref(router.currentRoute.value.path);
  const isModalVisible = ref(false);
  const focusedIndex = ref(-1);
  const menuElement = ref<HTMLElement | null>(null);
  const activeElement = ref<HTMLElement | null>(null);

  // Конфигурация меню
  const menuItems: MenuItem[] = [
    { path: "/", label: "Главная", position: "13%" },
    { path: "/services", label: "Услуги", position: "32%" },
    { path: "/portfolio", label: "Портфолио", position: "54%" },
    { path: "/about", label: "О компании", position: "80%" },
  ];

  // Вычисляемые свойства
  const mouseOpacity = computed(() =>
    Math.max(0, Math.min(1, (100 - (y.value || 0)) / 100))
  );

  const cursorStyle = computed(() => ({
    opacity: mouseOpacity.value,
    left: `${x.value}px`,
    transform: `translateX(-${xMenu.value}px)`,
  }));

  // Динамическое позиционирование индикатора
  const updateIndicatorPosition = () => {
    if (!menuElement.value || !activeElement.value) return;

    const menuRect = menuElement.value.getBoundingClientRect();
    const activeRect = activeElement.value.getBoundingClientRect();

    // Вычисляем позицию относительно меню
    const relativeLeft = activeRect.left - menuRect.left + activeRect.width / 2;
    const percentage = (relativeLeft / menuRect.width) * 100;

    return {
      left: `${Math.max(0, Math.min(100, percentage))}%`,
    };
  };

  const indicatorStyle = computed((): IndicatorStyle => {
    // Если есть активный элемент, используем динамическое позиционирование
    if (activeElement.value) {
      const position = updateIndicatorPosition();
      if (position) {
        return position;
      }
    }

    // Fallback к статическим позициям
    const currentItem = menuItems.find(
      (item) => item.path === currentPage.value
    );
    return {
      left: currentItem?.position || "13%",
    };
  });

  // Оптимизированные функции
  const updateXMenu = throttle(() => {
    xMenu.value =
      typeof window !== "undefined" ? window.innerWidth / 2 - 270 : xMenu.value;
    // Обновляем позицию индикатора при изменении размера окна
    nextTick(() => {
      updateActiveElement();
    });
  }, 100);

  const throttledUpdateCursor = throttle((mouseX: number, mouseY: number) => {
    // Обновление курсора с оптимизацией
  }, 16); // 60fps

  // Навигация
  const setCurrentPage = (path: string) => {
    currentPage.value = path;
    router.push(path);

    // Обновляем активный элемент после перехода
    nextTick(() => {
      updateActiveElement();
    });
  };

  // Обновление активного элемента
  const updateActiveElement = () => {
    if (!menuElement.value) return;

    const links = menuElement.value.querySelectorAll("a");
    links.forEach((link) => {
      if (link.getAttribute("href") === currentPage.value) {
        activeElement.value = link as HTMLElement;
      }
    });
  };

  // Модальное окно
  const openModal = () => {
    isModalVisible.value = true;
  };

  const closeModal = () => {
    isModalVisible.value = false;
  };

  // Клавиатурная навигация
  const handleKeydown = (event: KeyboardEvent) => {
    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault();
        if (focusedIndex.value > 0) {
          focusedIndex.value--;
          setCurrentPage(menuItems[focusedIndex.value].path);
        }
        break;
      case "ArrowRight":
        event.preventDefault();
        if (focusedIndex.value < menuItems.length - 1) {
          focusedIndex.value++;
          setCurrentPage(menuItems[focusedIndex.value].path);
        }
        break;
      case "Home":
        event.preventDefault();
        focusedIndex.value = 0;
        setCurrentPage(menuItems[0].path);
        break;
      case "End":
        event.preventDefault();
        focusedIndex.value = menuItems.length - 1;
        setCurrentPage(menuItems[menuItems.length - 1].path);
        break;
    }
  };

  // Инициализация
  onMounted(() => {
    updateXMenu();
    window.addEventListener("resize", updateXMenu);
    window.addEventListener("keydown", handleKeydown);

    // Устанавливаем начальный фокус
    const currentIndex = menuItems.findIndex(
      (item) => item.path === currentPage.value
    );
    focusedIndex.value = currentIndex >= 0 ? currentIndex : 0;

    // Обновляем активный элемент после монтирования
    nextTick(() => {
      updateActiveElement();
    });
  });

  onBeforeUnmount(() => {
    window.removeEventListener("resize", updateXMenu);
    window.removeEventListener("keydown", handleKeydown);
  });

  // Следим за изменениями маршрута
  watch(
    () => router.currentRoute.value.path,
    (newPath) => {
      currentPage.value = newPath;
      const newIndex = menuItems.findIndex((item) => item.path === newPath);
      focusedIndex.value = newIndex >= 0 ? newIndex : 0;

      // Обновляем активный элемент при изменении маршрута
      nextTick(() => {
        updateActiveElement();
      });
    }
  );

  return {
    // Состояние
    xMenu,
    currentPage,
    isModalVisible,
    focusedIndex,
    menuElement,

    // Данные
    menuItems,

    // Вычисляемые свойства
    indicatorStyle,
    cursorStyle,

    // Методы
    setCurrentPage,
    openModal,
    closeModal,
    updateXMenu,
    updateActiveElement,
  };
};
