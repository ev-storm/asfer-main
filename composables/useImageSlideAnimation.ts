export const useImageSlideAnimation = () => {
  // Функция инициализации анимации выезда изображения
  const initImageSlide = (selector: string = ".img_b-1") => {
    const images = document.querySelectorAll(
      selector
    ) as NodeListOf<HTMLElement>;

    if (images.length === 0) {
      console.warn(`Элементы с селектором "${selector}" не найдены`);
      return;
    }

    // Инициализируем изображения - скрываем их справа
    images.forEach((image) => {
      // Устанавливаем начальное положение (справа за пределами экрана)
      image.style.transform = "translateX(100%)";
      image.style.transition = "transform 0.8s ease-in-out";
      image.style.opacity = "0";
    });

    // Функция обработки скролла
    const handleScroll = () => {
      images.forEach((image) => {
        const rect = image.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        // Определяем, когда изображение должно начать анимацию
        // Анимация начинается, когда изображение входит в viewport
        const triggerPoint = windowHeight * 0.8; // 80% высоты экрана

        if (rect.top <= triggerPoint && rect.bottom >= 0) {
          // Вычисляем прогресс анимации
          const progress = Math.max(
            0,
            Math.min(1, (triggerPoint - rect.top) / (windowHeight * 0.3))
          );

          // Применяем анимацию
          if (progress > 0) {
            image.style.transform = `translateX(${(1 - progress) * 100}%)`;
            image.style.opacity = progress.toString();
          }
        } else if (rect.top > triggerPoint) {
          // Сбрасываем анимацию, если изображение выше trigger point
          image.style.transform = "translateX(100%)";
          image.style.opacity = "0";
        }
      });
    };

    // Добавляем обработчик скролла
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Вызываем один раз для инициализации
    handleScroll();

    // Возвращаем функцию очистки
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  };

  // Функция инициализации с кастомными настройками
  const init = (options?: {
    selector?: string;
    triggerPoint?: number; // в процентах от высоты экрана
    duration?: number; // в секундах
    easing?: string;
    direction?: "left" | "right"; // направление выезда
    animateOpposite?: boolean; // анимировать противоположные элементы
  }) => {
    const {
      selector = ".img_b-1",
      triggerPoint = 0.8,
      duration = 0.8,
      easing = "ease-out",
      direction = "right",
      animateOpposite = false,
    } = options || {};

    const images = document.querySelectorAll(
      selector
    ) as NodeListOf<HTMLElement>;

    if (images.length === 0) {
      console.warn(`Элементы с селектором "${selector}" не найдены`);
      return () => {};
    }

    // Инициализируем изображения
    images.forEach((image) => {
      const translateX = direction === "right" ? "100%" : "-100%";
      image.style.transform = `translateX(${translateX})`;
      image.style.transition = `transform ${duration}s ${easing}`;
      image.style.opacity = "0";
      // Отключаем 3D-эффекты
      image.style.transformStyle = "flat";
      image.style.backfaceVisibility = "hidden";
      image.style.perspective = "none";
    });

    // Если включена анимация противоположных элементов, находим h2
    let oppositeElements: NodeListOf<HTMLElement> | null = null;
    if (animateOpposite) {
      images.forEach((image) => {
        const container = image.closest('[class*="_b-2-con"]');
        if (container) {
          const h2 = container.querySelector("h2") as HTMLElement;
          if (h2) {
            // Инициализируем h2 с противоположным направлением
            const oppositeDirection = direction === "right" ? "left" : "right";
            const translateX = oppositeDirection === "right" ? "100%" : "-100%";
            h2.style.transform = `translateX(${translateX})`;
            h2.style.transition = `transform ${duration}s ${easing}`;
            h2.style.opacity = "0";
          }
        }
      });
    }

    const handleScroll = () => {
      images.forEach((image) => {
        const rect = image.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const triggerY = windowHeight * triggerPoint;

        if (rect.top <= triggerY && rect.bottom >= 0) {
          const progress = Math.max(
            0,
            Math.min(1, (triggerY - rect.top) / (windowHeight * 0.3))
          );

          if (progress > 0) {
            const translateX =
              direction === "right"
                ? `${(1 - progress) * 100}%`
                : `${(progress - 1) * 100}%`;
            image.style.transform = `translateX(${translateX})`;
            image.style.transformStyle = "flat";
            image.style.backfaceVisibility = "hidden";
            image.style.perspective = "none";
            image.style.opacity = progress.toString();

            // Анимируем противоположный h2 элемент
            if (animateOpposite) {
              const container = image.closest('[class*="_b-2-con"]');
              if (container) {
                const h2 = container.querySelector("h2") as HTMLElement;
                if (h2) {
                  const oppositeDirection =
                    direction === "right" ? "left" : "right";
                  const oppositeTranslateX =
                    oppositeDirection === "right"
                      ? `${(1 - progress) * 100}%`
                      : `${(progress - 1) * 100}%`;
                  h2.style.transform = `translateX(${oppositeTranslateX})`;
                  h2.style.opacity = progress.toString();
                }
              }
            }
          }
        } else if (rect.top > triggerY) {
          const translateX = direction === "right" ? "100%" : "-100%";
          image.style.transform = `translateX(${translateX})`;
          image.style.opacity = "0";

          // Сбрасываем анимацию h2
          if (animateOpposite) {
            const container = image.closest('[class*="_b-2-con"]');
            if (container) {
              const h2 = container.querySelector("h2") as HTMLElement;
              if (h2) {
                const oppositeDirection =
                  direction === "right" ? "left" : "right";
                const translateX =
                  oppositeDirection === "right" ? "100%" : "-100%";
                h2.style.transform = `translateX(${translateX})`;
                h2.style.opacity = "0";
              }
            }
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  };

  return {
    init,
    initImageSlide,
  };
};
