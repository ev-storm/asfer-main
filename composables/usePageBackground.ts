import { ref, watch, onMounted, onUnmounted } from "vue";
import { useRoute } from "vue-router";

export const usePageBackground = () => {
  const route = useRoute();
  const currentBackground = ref("#9CBCE0"); // дефолный фон
  let scrollTimeout: number | null = null;

  // Маппинг страниц к цветам фона
  const pageBackgrounds: Record<string, string> = {
    "/": "#0b1e36", // index
    "/index": "#0b1e36", // альтернативный путь
    "/about": "#9CBCE0",
    "/portfolio": "#9CBCE0",
    "/services": "#9CBCE0",
    "/fog-light-demo": "#9CBCE0",
  };

  // Функция для установки фона
  const setBackground = (color: string) => {
    currentBackground.value = color;
    document.body.style.backgroundColor = color;
  };

  // Функция для установки фона с изображением
  const setBackgroundWithImage = (color: string, imageUrl?: string) => {
    currentBackground.value = color;
    document.body.style.backgroundColor = color;

    if (imageUrl) {
      document.body.style.backgroundImage = imageUrl;
      document.body.style.backgroundSize = "cover";
      document.body.style.backgroundPosition = "center";
      document.body.style.backgroundRepeat = "no-repeat";
      // Убираем pointerEvents: "none" чтобы элементы оставались кликабельными
    }
  };

  // Функция для плавного перехода между цветами
  const transitionBackground = (fromColor: string, toColor: string) => {
    document.body.style.transition = `background-color 0.8s cubic-bezier(0.4, 0, 0.2, 1)`;
    document.body.style.backgroundColor = toColor;
  };

  // Функция для плавного перехода с изображениями
  const transitionBackgroundWithImage = (
    fromColor: string,
    toColor: string,
    fromImage?: string,
    toImage?: string
  ) => {
    document.body.style.transition = `background-color 0.8s cubic-bezier(0.4, 0, 0.2, 1)`;
    document.body.style.backgroundColor = toColor;

    if (toImage) {
      document.body.style.backgroundImage = toImage;
      document.body.style.backgroundSize = "cover";
      document.body.style.backgroundPosition = "center";
      document.body.style.backgroundRepeat = "no-repeat";
      // Убираем pointerEvents: "none" чтобы элементы оставались кликабельными
    }
  };

  // Throttled функция для обработки скролла
  const throttledHandleScroll = () => {
    if (scrollTimeout) return;

    scrollTimeout = window.setTimeout(() => {
      handleScroll();
      scrollTimeout = null;
    }, 16); // ~60fps
  };

  // Функция для обработки скролла на главной странице
  const handleScroll = () => {
    if (route.path === "/" || route.path === "/index") {
      const b3Element = document.querySelector(".b-3") as HTMLElement;
      if (!b3Element) return;

      const rect = b3Element.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Определяем, виден ли блок b-3 в области просмотра
      const isVisible = rect.top <= windowHeight && rect.bottom >= 0;

      if (isVisible) {
        // Если блок виден, устанавливаем светлый фон
        setBackground("#9CBCE0");
      } else if (rect.top > windowHeight) {
        // Если блок еще не виден, устанавливаем темный фон
        setBackground("#0b1e36");
      } else if (rect.bottom < 0) {
        // Если блок уже пройден, устанавливаем светлый фон
        setBackground("#9CBCE0");
      }
    }
  };

  // Следим за изменениями маршрута
  watch(
    () => route.path,
    (newPath) => {
      const newBackground = pageBackgrounds[newPath] || "#88beff";
      const currentColor =
        document.body.style.backgroundColor || currentBackground.value;

      // Плавно переходим только к новому цвету
      transitionBackground(currentColor, newBackground);
      currentBackground.value = newBackground;
    },
    { immediate: true }
  );

  // Инициализация статичного фонового изображения
  const initStaticBackgroundImage = () => {
    // Устанавливаем статичное полупрозрачное изображение поверх всех цветов
    document.body.style.backgroundImage = "url('/back.png')";
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
    // Убираем pointerEvents: "none" чтобы элементы оставались кликабельными

    // Отладочная информация
    console.log(
      "Static background image set:",
      document.body.style.backgroundImage
    );
  };

  // Инициализация при монтировании
  const initBackground = () => {
    const initialPath = route.path;
    const initialBackground = pageBackgrounds[initialPath] || "#88beff";

    // Устанавливаем цвет фона
    setBackground(initialBackground);

    // Устанавливаем статичное изображение поверх
    initStaticBackgroundImage();
  };

  // Добавляем и удаляем слушатель скролла
  onMounted(() => {
    window.addEventListener("scroll", throttledHandleScroll, { passive: true });
  });

  onUnmounted(() => {
    window.removeEventListener("scroll", throttledHandleScroll);
    if (scrollTimeout) {
      clearTimeout(scrollTimeout);
    }
  });

  return {
    currentBackground,
    setBackground,
    setBackgroundWithImage,
    transitionBackground,
    transitionBackgroundWithImage,
    initBackground,
    initStaticBackgroundImage,
  };
};
