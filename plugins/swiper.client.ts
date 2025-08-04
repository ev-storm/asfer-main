import { Swiper, SwiperSlide } from "swiper/vue";
import { Pagination, Navigation, Autoplay, Mousewheel } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component("Swiper", Swiper);
  nuxtApp.vueApp.component("SwiperSlide", SwiperSlide);

  return {
    provide: {
      swiperModules: {
        Pagination,
        Navigation,
        Autoplay,
        Mousewheel,
      },
    },
  };
});
