<script setup lang="ts">
import { useScrollAnimation } from "~/composables/useScrollAnimation";
import { useBlockAnimation } from "~/composables/useBlockAnimation";
import { useSvgPathAnimation } from "~/composables/useSvgPathAnimation";
import { useB4Animation } from "~/composables/useB4Animation";
import { useMouse } from "@vueuse/core";
import { ref, watch, onMounted } from "vue";
import { useMenuInteraction } from "~/composables/useMenuInteraction";
// import { useScrollHeight } from "~/composables/useScrollHeight";

definePageMeta({
  title: "Услуги",
  description: "Наши услуги по разработке",
});

const imgContainer = ref<HTMLElement | null>(null);
const mouseX = ref(0);

const handleMouseMove = (e: MouseEvent) => {
  if (!imgContainer.value) return;

  const image = imgContainer.value.querySelector(".b5-img") as HTMLElement;
  if (!image) return;

  const rect = image.getBoundingClientRect();
  const relativeX = e.clientX - rect.left;
  mouseX.value = relativeX;
};

const clipPercentage = computed(() => {
  if (!imgContainer.value) return 0;

  const image = imgContainer.value.querySelector(".b5-img") as HTMLElement;
  if (!image) return 0;

  const rect = image.getBoundingClientRect();
  const percentage = (mouseX.value / rect.width) * 100;

  return Math.max(0, Math.min(100, percentage));
});

onMounted(() => {
  if (imgContainer.value) {
    imgContainer.value.addEventListener("mousemove", handleMouseMove);
    imgContainer.value.addEventListener("mouseleave", () => (mouseX.value = 0));
  }
});

// Добавляем отладочный вотчер
watch(clipPercentage, (newClip) => {
  console.log("Clip %:", newClip);
});

// Инициализируем анимации
useScrollAnimation();
useBlockAnimation();
useSvgPathAnimation(); // Автоматически инициализируется в onMounted
// Инициализируем анимацию высоты
// useScrollHeight();
// Инициализируем анимацию для блока b4
useB4Animation();

const items = [
  "Билборды",
  "Цифровые экраны",
  "Реклама на транспорте",
  "Остановочные павильоны",
];
// ВАЖНО: svg-файлы должны лежать в public/assets/svg/services-sale/
const images = [
  "/assets/svg/services-sale/1.svg",
  "/assets/svg/services-sale/2.svg",
  "/assets/svg/services-sale/3.svg",
  "/assets/svg/services-sale/4.svg",
];
const selectedIndex = ref(0);

const info = [
  {
    title: "от 3×6 до 50×21",
    price: "от 9 000 ₽/мес",
    note: "*цена зависит от расположения и срока",
  },
  {
    title: "на экранах FullHD",
    price: "от 15 000 ₽/мес",
    note: "",
  },
  {
    title: "Любой маршрут",
    price:
      "Автобусы: <br/>от 1 500 ₽/ед. в неделю <br/><br/>Такси: <br/>от 500 ₽/авто в месяц",
    note: "",
  },
  {
    title: "Остановочные павильоны",
    price: "от 7 000 ₽/месяц",
    note: "",
  },
];

const { openModal } = useMenuInteraction();

function handleOrderClick() {
  const btn = document.querySelector(".modal-btn") as HTMLElement | null;
  if (btn) btn.click();

  setTimeout(() => {
    const modal = document.querySelector(".modal");
    if (modal) {
      // Check if the form button is disabled
      const formBtn = modal.querySelector(".btn-form") as HTMLElement | null;

      // 1. Открыть 'Детальное описание проекта'
      const h2s = modal.querySelectorAll("h2");
      for (const h2 of h2s) {
        if (h2.textContent?.includes("Детальное описание проекта")) {
          (h2 as HTMLElement).click();
          break;
        }
      }

      // 2. Открыть select
      const selectInput = modal.querySelector(
        "input.select"
      ) as HTMLElement | null;
      if (selectInput) selectInput.click();

      // 3. Клик по нужному пункту work-form
      setTimeout(() => {
        const workForm = modal.querySelector(".work-form");
        if (workForm) {
          const workTitles = [
            "Билборд",
            "Цифровые экраны",
            "Реклама на транспорте",
            "Остановки в вашем стиле",
          ];
          const idx = selectedIndex.value;
          const h2s = workForm.querySelectorAll("h2");
          for (const h2 of h2s) {
            if (h2.textContent?.includes(workTitles[idx])) {
              (h2 as HTMLElement).click();
              break;
            }
          }
        }
      }, 300);
    }
  }, 500);
}

const b7Appeared = ref([false, false, false]);
const b7Ref = ref<HTMLElement | null>(null);

function triggerB7Animation() {
  b7Appeared.value.forEach((_, i) => {
    setTimeout(() => {
      b7Appeared.value[i] = true;
    }, 200 + i * 250);
  });
}

onMounted(() => {
  if (b7Ref.value) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          triggerB7Animation();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(b7Ref.value);
  }
});
</script>

<template>
  <div class="services-page">
    <div class="content">
      <div class="block b-1">
        <ServicesAnimation />
        <h1 class="act-f">
          Ваш бренд<br />
          – на лучших площадках города!
        </h1>
      </div>
      <div
        id="anchor_service-block-2"
        data="Наши инструменты"
        class="block b-2 act-f"
      >
        <svg
          class="city-bot"
          width="1812"
          height="224"
          viewBox="0 0 1812 224"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0.883179 0.357666C0.883179 0.357666 1491.8 41.7331 1811.91 223.934V0.357666H0.883179Z"
            fill="#072237"
          />
        </svg>
        <h2 class="mov-up delay-1">
          Наши инструменты <br />
          &nbsp; &nbsp; &nbsp; &nbsp; для вашего роста
        </h2>
      </div>
      <div class="b3-con">
        <svg
          class="b3-line"
          width="auto"
          height="100%"
          viewBox="0 0 1687 3983"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1456.62 8.94897C1599.13 134.91 1700.15 412.024 964.231 512.793C44.334 638.754 -81.627 810.519 55.785 1100.61C193.197 1390.7 17.615 1520.48 819.185 1543.38C1620.76 1566.29 1758.17 1676.98 1643.66 2054.86C1529.15 2432.74 1720 2612.14 1086.38 2585.43C452.753 2558.71 -203.771 2833.53 120.674 3348.83C445.119 3864.12 987.134 3638.92 1353.57 3688.54C1653.27 3729.12 1513.88 3963.36 1395.55 3974.81"
            stroke="white"
            stroke-opacity="0.6"
            stroke-width="16"
            stroke-linecap="round"
          />
        </svg>

        <div class="b3 b3-1">
          <div class="b3-img">
            <div class="b3-img-mask">
              <img
                class="b3-img_1-1"
                src="/assets/img/service/1-1.png"
                alt=""
              />
            </div>
            <img class="b3-img_1" src="/assets/img/service/1.png" alt="" />
            <div class="b3-text">
              <h1 class="act-f">Билборды - гиганты</h1>
              <h2>
                Рекламные щиты от <span>3×6 до 50×21 м </span> на самых
                проходных локациях – ваш бренд невозможно пропустить!
              </h2>
              <button class="btn">ЗАКАЗАТЬ</button>
            </div>
          </div>
        </div>
        <div class="b3 b3-2">
          <div class="b3-img">
            <div class="b3-img-mask">
              <img
                class="b3-img_2-2"
                src="/assets/img/service/2-2.png"
                alt=""
              />
            </div>
            <img class="b3-img_2" src="/assets/img/service/2.png" alt="" />
            <div class="b3-text">
              <h1 class="act-f">Цифровые экраны</h1>
              <h2>
                Динамичные медиафасады в центре города – современные технологии
                для яркого представления бренда
              </h2>
              <button class="btn">ЗАКАЗАТЬ</button>
            </div>
          </div>
        </div>
        <div class="b3 b3-3">
          <div class="b3-img">
            <div class="b3-img-mask">
              <img
                class="b3-img_3-3"
                src="/assets/img/service/3-3.png"
                alt=""
              />
            </div>
            <img class="b3-img_3" src="/assets/img/service/3.png" alt="" />
            <div class="b3-text">
              <h1 class="act-f">Реклама на транспорте</h1>
              <h2>
                Автобусы и такси с вашей графикой становятся мобильными
                рекламными агентами по всему городу.
              </h2>
              <button class="btn">ЗАКАЗАТЬ</button>
            </div>
          </div>
        </div>
        <div class="b3 b3-4">
          <div class="b3-img">
            <div class="b3-img-mask">
              <img
                class="b3-img_4-4"
                src="/assets/img/service/4-4.png"
                alt=""
              />
            </div>
            <img class="b3-img_4" src="/assets/img/service/4.png" alt="" />
            <div class="b3-text">
              <h1 class="act-f">Остановки в вашем стиле</h1>
              <h2>
                Реклама там, где люди ждут – максимальный контакт с аудиторией.
              </h2>
              <button class="btn">ЗАКАЗАТЬ</button>
            </div>
          </div>
        </div>
      </div>

      <div class="b4" id="anchor_service-block-4" data="Почему это работает ?">
        <img class="neon-light" src="/assets/svg/24.svg" alt="" />
        <div class="b4-text">
          <h1 class="act-f">Почему это работает ?</h1>
          <div class="b4-text-item">
            <svg
              width="110"
              height="110"
              viewBox="0 0 110 110"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g filter="url(#filter0_di_479_90)">
                <path
                  d="M54.6267 46.968H35.1631C32.9539 46.968 31.1631 48.7589 31.1631 50.968V74.5032C31.1631 76.7123 32.9539 78.5032 35.1631 78.5032H81.3955C83.6046 78.5032 85.3955 76.7123 85.3955 74.5032V50.968C85.3955 48.7589 83.6046 46.968 81.3955 46.968H76.9114M31.1631 53.8362H28.6045C26.3954 53.8362 24.6045 55.627 24.6045 57.8362V68.0659C24.6045 70.2751 26.3954 72.0659 28.6045 72.0659H31.1631M56.902 31.4968L71.0084 31.4968L66.9126 45.8171L77.775 45.8171C71.4197 54.2084 58.5321 72.9236 58.9763 72.0351C59.4206 71.1466 61.8763 59.5716 63.0486 53.8951H53.7935L56.902 31.4968Z"
                  stroke="white"
                  stroke-width="2"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <filter
                  id="filter0_di_479_90"
                  x="0.604492"
                  y="7.49683"
                  width="108.791"
                  height="95.0063"
                  filterUnits="userSpaceOnUse"
                  color-interpolation-filters="sRGB"
                >
                  <feFlood flood-opacity="0" result="BackgroundImageFix" />
                  <feColorMatrix
                    in="SourceAlpha"
                    type="matrix"
                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                    result="hardAlpha"
                  />
                  <feOffset />
                  <feGaussianBlur stdDeviation="11.5" />
                  <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 1 0 0 0 0 0.794872 0 0 0 0 0.230769 0 0 0 1 0"
                  />
                  <feBlend
                    mode="normal"
                    in2="BackgroundImageFix"
                    result="effect1_dropShadow_479_90"
                  />
                  <feBlend
                    mode="normal"
                    in="SourceGraphic"
                    in2="effect1_dropShadow_479_90"
                    result="shape"
                  />
                  <feColorMatrix
                    in="SourceAlpha"
                    type="matrix"
                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                    result="hardAlpha"
                  />
                  <feOffset />
                  <feGaussianBlur stdDeviation="0.5" />
                  <feComposite
                    in2="hardAlpha"
                    operator="arithmetic"
                    k2="-1"
                    k3="1"
                  />
                  <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 1 0 0 0 0 0.733333 0 0 0 0 0 0 0 0 1 0"
                  />
                  <feBlend
                    mode="normal"
                    in2="shape"
                    result="effect2_innerShadow_479_90"
                  />
                </filter>
              </defs>
            </svg>

            <h2>24 / 7 видимость без отключек</h2>
          </div>
          <div class="b4-text-item">
            <svg
              width="110"
              height="111"
              viewBox="0 0 110 111"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g filter="url(#filter0_di_479_91)">
                <path
                  d="M68.3119 72.2283H81.0146C82.1898 72.2283 83.1425 71.2756 83.1425 70.1005V63.0795C83.1425 58.1028 79.108 54.0683 74.1313 54.0683C70.4429 54.0683 67.2721 56.2843 65.8776 59.4575M43.9608 59.7327C42.4927 56.7473 39.4211 54.6928 35.8696 54.6928C30.8928 54.6928 26.8584 58.7272 26.8584 63.704V70.7249C26.8584 71.9001 27.8111 72.8527 28.9862 72.8527H41.6551M68.2309 67.2188V74.356C68.2309 75.4809 67.319 76.3928 66.1941 76.3928H43.8067C42.6819 76.3928 41.77 75.4809 41.77 74.356V67.2188C41.77 59.9118 47.6934 53.9883 55.0004 53.9883C62.3074 53.9883 68.2309 59.9118 68.2309 67.2188ZM62.3253 41.6332C62.3253 45.6786 59.0458 48.9581 55.0004 48.9581C50.955 48.9581 47.6756 45.6786 47.6756 41.6332C47.6756 37.5878 50.955 34.3083 55.0004 34.3083C59.0458 34.3083 62.3253 37.5878 62.3253 41.6332ZM78.8738 44.7473C78.8738 47.3667 76.7504 49.49 74.1311 49.49C71.5117 49.49 69.3883 47.3667 69.3883 44.7473C69.3883 42.128 71.5117 40.0046 74.1311 40.0046C76.7504 40.0046 78.8738 42.128 78.8738 44.7473ZM40.612 45.3718C40.612 47.9911 38.4886 50.1145 35.8693 50.1145C33.25 50.1145 31.1266 47.9911 31.1266 45.3718C31.1266 42.7524 33.25 40.629 35.8693 40.629C38.4886 40.629 40.612 42.7524 40.612 45.3718Z"
                  stroke="white"
                  stroke-width="2"
                />
              </g>
              <defs>
                <filter
                  id="filter0_di_479_91"
                  x="2.8584"
                  y="10.3083"
                  width="104.284"
                  height="90.0845"
                  filterUnits="userSpaceOnUse"
                  color-interpolation-filters="sRGB"
                >
                  <feFlood flood-opacity="0" result="BackgroundImageFix" />
                  <feColorMatrix
                    in="SourceAlpha"
                    type="matrix"
                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                    result="hardAlpha"
                  />
                  <feOffset />
                  <feGaussianBlur stdDeviation="11.5" />
                  <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 1 0 0 0 0 0.794872 0 0 0 0 0.230769 0 0 0 1 0"
                  />
                  <feBlend
                    mode="normal"
                    in2="BackgroundImageFix"
                    result="effect1_dropShadow_479_91"
                  />
                  <feBlend
                    mode="normal"
                    in="SourceGraphic"
                    in2="effect1_dropShadow_479_91"
                    result="shape"
                  />
                  <feColorMatrix
                    in="SourceAlpha"
                    type="matrix"
                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                    result="hardAlpha"
                  />
                  <feOffset />
                  <feGaussianBlur stdDeviation="0.5" />
                  <feComposite
                    in2="hardAlpha"
                    operator="arithmetic"
                    k2="-1"
                    k3="1"
                  />
                  <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 1 0 0 0 0 0.796078 0 0 0 0 0.231373 0 0 0 1 0"
                  />
                  <feBlend
                    mode="normal"
                    in2="shape"
                    result="effect2_innerShadow_479_91"
                  />
                </filter>
              </defs>
            </svg>

            <h2>Охват тысяч потенциальных клиентов ежедневно</h2>
          </div>
          <div class="b4-text-item">
            <svg
              width="110"
              height="110"
              viewBox="0 0 110 110"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g filter="url(#filter0_di_479_93)">
                <path
                  d="M52.412 68.7788C52.1125 56.0771 49.1991 52.9888 49.1991 52.9888C53.6461 54.4663 56.4149 54.416 60.8007 52.9888C60.8007 52.9888 57.8872 56.0771 57.5878 68.7788M47.4839 69.1146V65.9318C47.4839 65.5747 47.292 65.2469 46.99 65.0565C42.7675 62.3938 39.9624 57.6883 39.9624 52.3275C39.9624 44.0225 46.6949 37.29 54.9999 37.29C63.3048 37.29 70.0374 44.0225 70.0374 52.3275C70.0374 57.6883 67.2322 62.3939 63.0097 65.0565C62.7077 65.2469 62.5159 65.5747 62.5159 65.9318V69.1146M39.6908 74.1878L34.1986 68.5951C33.8809 68.2716 33.8062 67.7811 34.0131 67.3777L36.137 63.2372C36.2814 62.9556 36.2914 62.6239 36.1642 62.3341L35.1976 60.1323C35.0706 59.843 34.8202 59.6261 34.5158 59.5415L30.294 58.3687C29.8386 58.2422 29.5234 57.8276 29.5234 57.355V47.3003C29.5234 46.8277 29.8386 46.4131 30.294 46.2866L34.5158 45.1137C34.8202 45.0292 35.0706 44.8123 35.1976 44.5229L36.1642 42.3212C36.2914 42.0314 36.2814 41.6997 36.137 41.4181L34.0131 37.2776C33.8062 36.8742 33.8809 36.3837 34.1986 36.0602L39.6908 30.4675C40.0267 30.1255 40.5512 30.0538 40.9666 30.293L44.8316 32.5193C45.1187 32.6846 45.4668 32.7051 45.7712 32.5746L48.4497 31.4267C48.7617 31.293 48.99 31.017 49.0629 30.6854L49.9314 26.7321C50.0374 26.2496 50.465 25.9058 50.959 25.9058H58.8736C59.3417 25.9058 59.7535 26.215 59.884 26.6645L61.0662 30.7359C61.154 31.0383 61.3727 31.2856 61.6623 31.4096L64.3921 32.5791C64.6907 32.7071 65.0316 32.6899 65.3158 32.5326L68.9583 30.5171C69.3602 30.2948 69.8599 30.3588 70.1927 30.6753L75.8118 36.0192C76.1697 36.3596 76.2427 36.903 75.9873 37.3257L73.5541 41.3529C73.3628 41.6694 73.3518 42.0631 73.5251 42.3899L74.852 44.8925C74.9943 45.1609 75.2457 45.3547 75.5416 45.424L79.3742 46.3219C79.8269 46.4279 80.1564 46.8186 80.1845 47.2827L80.4761 52.3969L80.1845 57.3726C80.1564 57.8367 79.8269 58.2273 79.3742 58.3334L75.5416 59.2312C75.2457 59.3005 74.9943 59.4943 74.852 59.7628L73.5251 62.2654C73.3518 62.5921 73.3628 62.9858 73.5541 63.3024L75.9873 67.3296C76.2427 67.7523 76.1697 68.2957 75.8118 68.636L70.1927 73.98M60.2042 74.7944V80.0945C60.2042 82.3036 58.4133 84.0945 56.2042 84.0945H53.7953C51.5862 84.0945 49.7953 82.3036 49.7953 80.0945V74.7944M45.266 74.7944H64.7338C65.286 74.7944 65.7338 74.3467 65.7338 73.7944V70.6274C65.7338 70.0752 65.286 69.6274 64.7338 69.6274H45.266C44.7137 69.6274 44.266 70.0752 44.266 70.6274V73.7944C44.266 74.3467 44.7137 74.7944 45.266 74.7944Z"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                />
              </g>
              <defs>
                <filter
                  id="filter0_di_479_93"
                  x="5.52344"
                  y="1.90576"
                  width="98.9541"
                  height="106.189"
                  filterUnits="userSpaceOnUse"
                  color-interpolation-filters="sRGB"
                >
                  <feFlood flood-opacity="0" result="BackgroundImageFix" />
                  <feColorMatrix
                    in="SourceAlpha"
                    type="matrix"
                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                    result="hardAlpha"
                  />
                  <feOffset />
                  <feGaussianBlur stdDeviation="11.5" />
                  <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 1 0 0 0 0 0.794872 0 0 0 0 0.230769 0 0 0 1 0"
                  />
                  <feBlend
                    mode="normal"
                    in2="BackgroundImageFix"
                    result="effect1_dropShadow_479_93"
                  />
                  <feBlend
                    mode="normal"
                    in="SourceGraphic"
                    in2="effect1_dropShadow_479_93"
                    result="shape"
                  />
                  <feColorMatrix
                    in="SourceAlpha"
                    type="matrix"
                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                    result="hardAlpha"
                  />
                  <feOffset />
                  <feGaussianBlur stdDeviation="0.5" />
                  <feComposite
                    in2="hardAlpha"
                    operator="arithmetic"
                    k2="-1"
                    k3="1"
                  />
                  <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 1 0 0 0 0 0.796078 0 0 0 0 0.231373 0 0 0 1 0"
                  />
                  <feBlend
                    mode="normal"
                    in2="shape"
                    result="effect2_innerShadow_479_93"
                  />
                </filter>
              </defs>
            </svg>

            <h2>Возможность креативных и нестандартных решений</h2>
          </div>
        </div>
      </div>
      <div class="b5" id="anchor_service-block-5" data="Всё только начинается">
        <div class="b5-text">
          <h1>Всё только начинается. И ваша рекламная кампания – тоже!</h1>
          <h2>Давайте создадим рекламу, которая будет работать на вас!</h2>
        </div>
        <div class="img-con" ref="imgContainer">
          <img
            src="/assets/img/service/b5-2.png"
            alt=""
            class="b5-img bottom-image"
          />
          <img
            src="/assets/img/service/b5-1.png"
            alt=""
            class="b5-img top-image"
            :style="{
              clipPath: `inset(0 ${100 - clipPercentage}% 0 0)`,
            }"
          />
        </div>
      </div>
      <div class="b6" id="anchor_service-block-6" data="Стоимость">
        <div class="b6-text">
          <h1 class="act-f">Стоимость ключевых форматов:</h1>
          <ul>
            <div :style="{ top: `${selectedIndex * 70}px` }"></div>
            <li
              v-for="(item, idx) in items"
              :key="item"
              :class="{ active: selectedIndex === idx }"
              @click="selectedIndex = idx"
            >
              {{ item }}
            </li>
          </ul>
        </div>
        <div class="b6-display">
          <div class="b6-display-info">
            <img
              v-if="selectedIndex === 0"
              src="/assets/svg/services-sale/vector.svg"
              alt=""
            />
            <h1>
              {{ info[selectedIndex].title }}<br />
              <h2 v-html="info[selectedIndex].price"></h2>
              <span v-if="info[selectedIndex].note">{{
                info[selectedIndex].note
              }}</span>
            </h1>
            <button class="btn" @click="handleOrderClick">заказать</button>
          </div>
          <div class="b6-display-img">
            <transition name="fade" mode="out-in">
              <img
                :src="images[selectedIndex]"
                :key="images[selectedIndex]"
                alt=""
              />
            </transition>
          </div>
        </div>
      </div>
      <div class="b7" ref="b7Ref">
        <h1 class="act-f">Почему выгодно?</h1>
        <div class="b7-price">
          <div :class="{ 'b7-appear': b7Appeared[0] }">
            <img src="/public/assets/svg/services-sale/7.svg" alt="" />
            <h2>Фиксированные цены без скрытых платежей</h2>
          </div>
          <div :class="{ 'b7-appear': b7Appeared[1] }">
            <img src="/public/assets/svg/services-sale/8.svg" alt="" />
            <h2>Бесплатный подбор оптимальных площадок</h2>
          </div>
          <div :class="{ 'b7-appear': b7Appeared[2] }">
            <img src="/public/assets/svg/services-sale/9.svg" alt="" />
            <h2>Скидки при долгосрочном размещении</h2>
          </div>
        </div>
        <div class="b7-price-2">
          <h1 class="act-f">
            Всё только начинается <br />
            – ваша реклама может стартовать уже завтра!
          </h1>
          <div>
            <button class="btn" @click="handleOrderClick">
              Рассчитать мой проект
            </button>
            <span>
              *Цены указаны ориентировочно. Актуальные тарифы уточняйте у
              менеджеров.
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@import "~/assets/css/variables.scss";

.services-page {
  z-index: 1;
  height: fit-content;
  width: 100%;
  transform: translateX(0);
}

.content {
  position: relative;
  z-index: 2;
}

.b-1 {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 90vh;
  position: relative;
}

.b-1 h1 {
  font-size: 70px;
  font-weight: 500;
  opacity: 0;
  transform: translateY(150px);
  animation: slideIn 0.8s ease-out forwards;
  animation-delay: 0.5s;
  z-index: -1;
  text-transform: uppercase;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.city-bot {
  position: absolute;
  top: -2px;
  right: 0;
  width: 100%;
  height: auto;
}

.b-2 {
  display: flex;
  justify-content: end;
  align-items: center;
  height: 60vh;
}

.b-2 h2 {
  font-size: 100px;
  font-weight: 400;
  color: transparent;
  -webkit-text-stroke: 0.5px white;
  text-stroke: 0.5px white;
}
.b3 {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 140vh;
  margin: 5px 0;
  transition: scale 0.8s ease-out;
}
.b3-img {
  position: relative;
  width: 800px;
  height: 100vh;
  transform-style: flat;
  perspective: none;
  backface-visibility: hidden;
}
.b3-img img {
  position: absolute;
  bottom: 0;
  width: 100%;
}
.b3-img-mask {
  position: absolute;
  bottom: 0;
  width: 100%;
  height: 100%;
  border-radius: 40px;
  overflow: hidden;
  transition: height 0.8s ease-out;
}
.b3-text {
  width: 350px;
  height: 350px;
  border-radius: 40px;
  position: absolute;
  bottom: 2%;
  left: 2%;
  z-index: 1;
  overflow: hidden;
  background: linear-gradient(100deg, #0040b73d 0%, #ffaae018 100%);
  backdrop-filter: blur(50px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  scale: 1.3;
  opacity: 0;
  transform: translateX(50px);
  transition: all 0.4s ease-out;
  transition-delay: 0.7s;
  padding: 4%;
  cursor: pointer;

  &::before {
    content: "";
    position: absolute;
    top: -1px;
    left: -1px;
    right: -1px;
    bottom: -1px;
    border-radius: 40px;
    padding: 1.5px;
    background: linear-gradient(100deg, #ffffff8d 20%, #ffffff05 100%);
    -webkit-mask: linear-gradient(#fff 0 0) content-box,
      linear-gradient(#fff 0 0);
    mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }
  & h1 {
    color: #fff;
    font-weight: 500;
    font-size: 45px;
    line-height: 1;
    cursor: pointer;
  }
  & h2 {
    color: #fff;
    font-weight: 300;
    font-size: 17px;
    margin: 25px 0;
    cursor: pointer;
    & span {
      font-weight: 400;
      cursor: pointer;
    }
  }
  & button {
    width: 100%;
    &:hover {
      background: $red-hover;
      transition: $tran-cub;
    }
  }
}
.b3-text:hover {
  transform: translateX(50px) perspective(1000px) rotateX(15deg) rotateY(-10deg)
    scale(1.1);
  transition: all 0.5s ease-in-out;
}

.b3-con {
  position: relative;
}
.b3-line {
  position: absolute;
  top: 0;
  right: 0;

  path {
    stroke-dasharray: 4500;
    stroke-dashoffset: 4500;
    transition: stroke-dashoffset 1.5s ease-in-out;
  }
}

.b4 {
  display: flex;
  width: 100%;
  justify-content: center;
  align-items: center;
  height: 0vh;
  position: relative;
  box-shadow: inset 0 0 130px #0948946a;
  background: #1056ac38;
  overflow: hidden;
  .neon-light {
    animation: neonFlicker 5s infinite;
  }
}

.b4-text {
  width: 650px;
  height: 350px;
  border-radius: 40px;
  z-index: 1;
  overflow: hidden;
  background: linear-gradient(-100deg, #0b005416 0%, #eded5318 100%);
  backdrop-filter: blur(50px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.4s ease-out;
  transition-delay: 0.7s;
  padding: 20px 40px;

  &::before {
    content: "";
    position: absolute;
    top: -1px;
    left: -1px;
    right: -1px;
    bottom: -1px;
    border-radius: 40px;
    padding: 1.5px;
    background: linear-gradient(100deg, #ffffff8d 20%, #ffffff05 100%);
    -webkit-mask: linear-gradient(#fff 0 0) content-box,
      linear-gradient(#fff 0 0);
    mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }
  & h1 {
    color: #fff;
    font-weight: 400;
    font-size: 50px;
    line-height: 1;
    margin: 1% 0;
  }
  & h2 {
    color: #fff;
    font-weight: 300;
    font-size: 35px;
    line-height: 1;
    margin: 10px 0;
    & span {
      font-weight: 400;
    }
  }
}

@keyframes neonFlicker {
  0%,
  100% {
    opacity: 1;
    filter: brightness(1.2);
  }
  45% {
    opacity: 1;
    filter: brightness(1.2);
  }
  45.5% {
    opacity: 0.4;
    filter: brightness(0.8);
  }
  45.8% {
    opacity: 1;
    filter: brightness(1.3);
  }
  46% {
    opacity: 0.6;
    filter: brightness(0.9);
  }
  46.2% {
    opacity: 1;
    filter: brightness(1.2);
  }
  47% {
    opacity: 0.8;
    filter: brightness(1);
  }
  47.5% {
    opacity: 1;
    filter: brightness(1.2);
  }
  49.5% {
    opacity: 1;
    filter: brightness(1.2);
  }
  50% {
    opacity: 0.3;
    filter: brightness(0.8);
  }
  50.2% {
    opacity: 1;
    filter: brightness(1.3);
  }
}
.b4-text-item {
  display: flex;
  align-items: center;
  gap: 10px;

  & h2 {
    flex: 1; // Позволяем тексту занимать оставшееся пространство
    font-size: 20px !important; // Немного уменьшаем размер текста
    margin: 0 !important; // Сбрасываем внешние отступы
  }
}

.b4-text-item svg {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 80px; // Фиксированная минимальная ширина
  width: 80px;
  height: 80px;
}

.b5 {
  height: 100vh;
}
.img-con {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 70%;
  position: relative;
  overflow: hidden;
}

.b5-img {
  position: absolute;
  width: 1200px;
  border-radius: 40px;
  pointer-events: none;

  &.bottom-image {
    z-index: 1;
  }

  &.top-image {
    z-index: 2;
  }
}
.b5-text {
  width: 100%;
  height: 200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.b5-text h1 {
  color: #fff;
  font-weight: 400;
}
.b5-text h2 {
  color: #fff;
  font-weight: 400;
}
.b6 {
  display: flex;
  width: 100%;
  height: 800px;
  justify-content: center;
  align-items: center;
}
.b6-text {
  display: flex;
  flex-direction: column;
}
.b6-display {
  width: 800px;
  height: 400px;
  background: rgba(88, 133, 211, 0.2196078431);
  border-radius: 40px;
  margin: 0 50px;
  display: flex;
  justify-content: space-around;
  align-items: center;
}
.b6-text h1 {
  color: #fff;
  text-transform: uppercase;
  font-size: 20px;
}
.b6-text ul li {
  border-radius: 40px;
  padding: 10px 30px;
  color: #fff;
  font-size: 20px;
  margin: 20px 0;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
}

.b6-text ul li.active {
  transform: translateX(50px);
  transition: all 0.3s ease-in-out;
}
.b6-text ul {
  position: relative;
}
.b6-text ul div {
  width: 100%;
  height: 50px;
  background: #5885d338;
  border-radius: 40px;
  position: absolute;
  top: 0;
  margin: 20px 0;
  transition: top 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.b6-display-img {
  width: 300px;
}
.b6-display-img img {
  width: 100%;
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.2s ease-in-out;
  transform: translateX(0);
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateX(10px);
}
.b6-display-info {
  display: flex;
  flex-direction: column;
  width: 40%;
  align-items: center;
  justify-content: center;
}
.b6-display-info img {
  width: 60%;
}
.b6-display-info h1 {
  color: #ffffff97;
  font-size: 25px;
  font-weight: 400;
  margin: 10% 0 5% 0;
  text-align: center;
}
.b6-display-info h2 {
  font-size: 25px;
  font-weight: 500;
  text-align: center;
  color: #ffffff;
}
.b6-display-info h1 span {
  font-size: 15px;
  font-weight: 200;
  line-height: 1 !important;
}
.b6-display-info button {
  width: 100%;
}
.b7 {
  display: flex;
  flex-direction: column;
  width: 100%;
  align-items: center;
}
.b7 h1 {
  width: 1500px;
  color: #fff;
  font-size: 40px;
  font-weight: 300;
}
.b7-price {
  width: 1500px;
  display: flex;
  justify-content: space-between;
  margin: 40px 0;
}
.b7-price div {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  width: 300px;
  height: 300px;
  border-radius: 40px;
  background: #5885d338;
  opacity: 0.6;
  transform: scale(0.5) rotateY(20deg);
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform, opacity;
}
.b7-price div.b7-appear {
  opacity: 1;
  transform: scale(1) rotateY(0deg);
}
.b7-price div h2 {
  font-size: 20px;
  font-weight: 300;
  text-align: center;
  color: #fff;
}
.b7-price div {
  transition: all 0.5s ease-in-out;
}
.b7-price div:hover {
  transform: perspective(1000px) rotateX(15deg) rotateY(-10deg) scale(1.1);
  transition: all 0.5s ease-in-out;
}
.b7-price-btn:active {
  scale: 0.9;
  transition: all 0.3s ease-in-out;
}
.b7-price-2 div span {
  font-size: 15px;
  font-weight: 300;
  color: #fff;
  padding: 20px 0;
}
.b7-price div img {
  width: 60%;
}
.b7-price-2 {
  display: flex;
  max-width: 1500px;
  padding: 100px 0;
  align-items: center;
}
.b7-price-2 div {
  display: flex;
  flex-direction: column;
}
</style>
