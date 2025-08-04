import { onMounted, onUnmounted } from "vue";

export function useScrollAnimation() {
  let observer: IntersectionObserver | null = null;

  const initScrollAnimation = () => {
    // Находим все элементы с классами mov-*
    const animatedElements = document.querySelectorAll('[class*="mov-"]');

    const options = {
      threshold: 0.1, // Срабатывание при 10% видимости элемента
      rootMargin: "50px", // Отступ для более раннего срабатывания
    };

    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        requestAnimationFrame(() => {
          if (entry.isIntersecting) {
            // Элемент появляется в области видимости
            entry.target.classList.add("visible");
          } else {
            // Элемент исчезает из области видимости
            entry.target.classList.remove("visible");
          }
        });
      });
    }, options);

    // Начинаем наблюдение за всеми элементами
    animatedElements.forEach((element) => {
      // Проверяем начальное состояние видимости
      const rect = element.getBoundingClientRect();
      const isInitiallyVisible =
        rect.top < window.innerHeight && rect.bottom > 0;

      if (isInitiallyVisible) {
        element.classList.add("visible");
      }

      observer?.observe(element);
    });
  };

  onMounted(() => {
    // Добавляем небольшую задержку для гарантии готовности DOM
    setTimeout(() => {
      initScrollAnimation();
    }, 100);
  });

  onUnmounted(() => {
    if (observer) {
      observer.disconnect();
    }
  });

  return {
    initScrollAnimation, // Экспортируем функцию для возможности ручной реинициализации
  };
}
