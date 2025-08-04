<script setup>
import { onMounted } from "vue";

definePageMeta({
  title: "Портфолио",
  description: "Наше Портфолио",
});

// Очистка анимаций при загрузке страницы
onMounted(() => {
  console.log("Portfolio page loading...");

  // Очищаем только специфичные анимации, не затрагивая переходы страниц
  const cleanupSpecificAnimations = () => {
    // Очищаем только анимации внутри .portfolio-grid
    const portfolioGrid = document.querySelector(".portfolio-grid");
    if (!portfolioGrid) return;

    // Очищаем анимации только внутри грида
    const animatedElements = portfolioGrid.querySelectorAll(
      '[style*="animation"]'
    );
    animatedElements.forEach((element) => {
      if (element instanceof HTMLElement) {
        // Сохраняем только необходимые сбросы, не трогая transition
        element.style.animation = "none";
      }
    });
  };

  // Выполняем очистку с небольшой задержкой после монтирования
  setTimeout(cleanupSpecificAnimations, 50);
});

// Состояние для управления расширенными карточками
const extendedCardIndex = ref(null);

// Обработчик переключения расширенного состояния
const handleCardToggle = (index) => {
  if (extendedCardIndex.value === index) {
    // Если кликнули на уже расширенную карточку, закрываем её
    extendedCardIndex.value = null;
  } else {
    // Иначе расширяем новую карточку
    extendedCardIndex.value = index;
  }
};

// Пример данных для портфолио
const portfolioItems = [
  {
    title: "case 1",
    titleImage: "/assets/img/cases/svg/1.svg",
    description:
      "С точки зрения маркетинга, люди любят эффект неожиданности и скидки, поэтому надо сделать типо «лотерею» на скидку на услугу",
    image: "/assets/img/cases/1.jpg",
    modalTitle: "Case 1",
    modalDescription:
      "Полное описание проекта с детальным анализом результатов",
    modalContent: `
      <h2>О проекте</h3>
      <p>Проект был успешно запущен и показал отличные результаты в увеличении конверсии и улучшении пользовательского опыта.</p>
    `,
    size: "3 x 6",
    developmentTime: "2 дня",
    cost: "7 000 ₽",
  },
  {
    title: "case 2",
    titleImage: "/assets/img/cases/svg/2.svg",
    description:
      "С точки зрения маркетинга, люди любят эффект неожиданности и скидки, поэтому надо сделать типо «лотерею» на скидку на услугу",
    image: "/assets/img/cases/2.jpg",
    modalTitle: "Case 2",
    modalDescription: "Инновационный подход к решению бизнес-задач",
    modalContent: `
      <h3>Задача</h3>
      <p>Клиент обратился с задачей создания интерактивного веб-приложения для демонстрации продуктов компании.</p>
      
      <h3>Решение</h3>
      <p>Мы разработали современное веб-приложение с использованием 3D-графики и интерактивных элементов, что позволило создать уникальный пользовательский опыт.</p>
      
      <h3>Особенности</h3>
      <ul>
        <li>3D-визуализация</li>
        <li>Интерактивные элементы</li>
        <li>Адаптивный дизайн</li>
        <li>Высокая производительность</li>
      </ul>
    `,
    size: "4 x 8",
    developmentTime: "3 дня",
    cost: "12 000 ₽",
  },
  {
    title: "case 3",
    titleImage: "/assets/img/cases/svg/1.svg",
    description:
      "С точки зрения маркетинга, люди любят эффект неожиданности и скидки, поэтому надо сделать типо «лотерею» на скидку на услугу",
    image: "/assets/img/cases/3.png",
    modalTitle: "Case 3",
    modalDescription: "Креативный подход к веб-разработке",
    modalContent: `
      <h3>Концепция</h3>
      <p>Проект был создан с фокусом на креативность и инновационность. Мы использовали нестандартные подходы к дизайну и разработке.</p>
      
      <h3>Ключевые особенности</h3>
      <ul>
        <li>Уникальная анимация</li>
        <li>Креативный дизайн</li>
        <li>Интерактивные элементы</li>
        <li>Оптимизация производительности</li>
      </ul>
    `,
    size: "5 x 10",
    developmentTime: "5 дней",
    cost: "18 000 ₽",
  },
  {
    title: "case 4",
    titleImage: "/assets/img/cases/svg/2.svg",
    description:
      "С точки зрения маркетинга, люди любят эффект неожиданности и скидки, поэтому надо сделать типо «лотерею» на скидку на услугу",
    image: "/assets/img/cases/4.png",
    modalTitle: "Case 4",
    modalDescription: "Современное веб-решение для бизнеса",
    modalContent: `
      <h3>Бизнес-задача</h3>
      <p>Создание современного веб-сайта для компании, который должен привлекать внимание и конвертировать посетителей в клиентов.</p>
      
      <h3>Реализация</h3>
      <p>Мы создали сайт с современным дизайном, интерактивными элементами и оптимизированной структурой для максимальной конверсии.</p>
      
      <h3>Результат</h3>
      <p>Сайт успешно запущен и показывает отличные результаты по конверсии и времени пребывания пользователей на сайте.</p>
    `,
    size: "6 x 12",
    developmentTime: "7 дней",
    cost: "25 000 ₽",
  },
  {
    title: "case 1",
    titleImage: "/assets/img/cases/svg/1.svg",
    description:
      "С точки зрения маркетинга, люди любят эффект неожиданности и скидки, поэтому надо сделать типо «лотерею» на скидку на услугу",
    image: "/assets/img/cases/1.jpg",
    modalTitle: "Case 1",
    modalDescription:
      "Полное описание проекта с детальным анализом результатов",
    modalContent: `
      <h2>О проекте</h3>
      <p>Проект был успешно запущен и показал отличные результаты в увеличении конверсии и улучшении пользовательского опыта.</p>
    `,
    size: "3 x 6",
    developmentTime: "2 дня",
    cost: "7 000 ₽",
  },
  {
    title: "case 2",
    titleImage: "/assets/img/cases/svg/2.svg",
    description:
      "С точки зрения маркетинга, люди любят эффект неожиданности и скидки, поэтому надо сделать типо «лотерею» на скидку на услугу",
    image: "/assets/img/cases/2.jpg",
    modalTitle: "Case 2",
    modalDescription: "Инновационный подход к решению бизнес-задач",
    modalContent: `
      <h3>Задача</h3>
      <p>Клиент обратился с задачей создания интерактивного веб-приложения для демонстрации продуктов компании.</p>
      
      <h3>Решение</h3>
      <p>Мы разработали современное веб-приложение с использованием 3D-графики и интерактивных элементов, что позволило создать уникальный пользовательский опыт.</p>
      
      <h3>Особенности</h3>
      <ul>
        <li>3D-визуализация</li>
        <li>Интерактивные элементы</li>
        <li>Адаптивный дизайн</li>
        <li>Высокая производительность</li>
      </ul>
    `,
    size: "4 x 8",
    developmentTime: "3 дня",
    cost: "12 000 ₽",
  },
];
</script>

<template>
  <div class="container">
    <div class="block b-1">
      <div class="portfolio-grid">
        <PortfolioCard
          v-for="(item, index) in portfolioItems"
          :key="item.title"
          :description="item.description"
          :title="item.title"
          :background-image="item.image"
          :title-image="item.titleImage"
          :is-extended="extendedCardIndex === index"
          :modal-title="item.modalTitle"
          :modal-description="item.modalDescription"
          :modal-image="item.image"
          :modal-content="item.modalContent"
          :size="item.size"
          :development-time="item.developmentTime"
          :cost="item.cost"
          @toggle="handleCardToggle(index)"
        />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 100px;
  justify-items: center;
}

// Адаптивность для узких экранов
@media (max-width: 1100px) {
  .portfolio-grid {
    grid-template-columns: 1fr;
    gap: 50px;
  }
}

@media (max-width: 480px) {
  .portfolio-grid {
    gap: 0px;
  }
}
</style>
