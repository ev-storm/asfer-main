import { onMounted, onUnmounted } from "vue";

export function useB4Animation() {
  let ticking = false;
  let b4Element: HTMLElement | null = null;
  let b4TextElement: HTMLElement | null = null;
  let svgPaths: SVGPathElement[] = [];

  const animateSvgPaths = (isVisible: boolean) => {
    svgPaths.forEach((path) => {
      if (!path) return;

      const length = path.getTotalLength();

      if (isVisible) {
        // Подготавливаем path к анимации
        path.style.strokeDasharray = `${length}`;
        path.style.strokeDashoffset = `${length}`;
        path.style.transition = "none";

        // Форсируем reflow
        path.getBoundingClientRect();

        // Запускаем анимацию
        path.style.transition = "stroke-dashoffset 1.5s ease-in-out";
        path.style.strokeDashoffset = "0";
      } else {
        path.style.transition = "stroke-dashoffset 0.8s ease-in-out";
        path.style.strokeDashoffset = `${length}`;
      }
    });
  };

  const updateTextAnimation = (isVisible: boolean) => {
    if (!b4TextElement) return;

    // Сохраняем ссылку на элемент в замыкании для setTimeout
    const textElement = b4TextElement;

    if (isVisible) {
      // Задержка перед началом анимации текста
      setTimeout(() => {
        if (!textElement) return;
        textElement.style.transition =
          "all 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)";
        textElement.style.opacity = "1";
        textElement.style.transform = "scale(1) translate3d(0, 0, 0)";

        // Запускаем анимацию SVG paths после появления текста
        setTimeout(() => {
          animateSvgPaths(true);
        }, 200);
      }, 600);
    } else {
      textElement.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
      textElement.style.opacity = "0";
      textElement.style.transform = "scale(0.8) translate3d(0, 0, -200px)";
      animateSvgPaths(false);
    }
  };

  const updateHeight = () => {
    if (!b4Element) return;

    const rect = b4Element.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const triggerPoint = windowHeight * 0.4; // Триггер на 40% высоты окна

    // Устанавливаем transition один раз при монтировании
    b4Element.style.transition = "height 1s ease-in-out";

    const isVisible = rect.top <= triggerPoint && rect.bottom >= 0;

    if (isVisible) {
      // Открываем когда блок входит в зону видимости
      b4Element.style.height = "60vh";
      updateTextAnimation(true);
    } else {
      // Закрываем когда блок выходит из зоны видимости
      b4Element.style.height = "0vh";
      updateTextAnimation(false);
    }
  };

  const handleScroll = () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateHeight();
        ticking = false;
      });
      ticking = true;
    }
  };

  onMounted(() => {
    b4Element = document.querySelector(".b4");
    b4TextElement = document.querySelector(".b4-text");
    // Собираем все SVG paths из .b4-text-item
    svgPaths = Array.from(document.querySelectorAll(".b4-text-item svg path"));

    if (b4Element && b4TextElement) {
      // Устанавливаем начальные стили
      b4Element.style.height = "0vh";
      b4TextElement.style.opacity = "0";
      b4TextElement.style.transform = "scale(0.8) translate3d(0, 0, -200px)";

      // Инициализируем начальное состояние SVG paths
      svgPaths.forEach((path) => {
        if (!path) return;
        const length = path.getTotalLength();
        path.style.strokeDasharray = `${length}`;
        path.style.strokeDashoffset = `${length}`;
      });

      window.addEventListener("scroll", handleScroll, { passive: true });
      // Проверяем начальное состояние
      updateHeight();
    }
  });

  onUnmounted(() => {
    window.removeEventListener("scroll", handleScroll);
  });
}
