// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-05-15",
  devtools: { enabled: false },

  // Оптимизация производительности
  app: {
    pageTransition: {
      name: "page",
    },
    head: {
      htmlAttrs: {
        lang: "ru",
      },
    },
  },

  experimental: {
    payloadExtraction: true,
    renderJsonPayloads: true,
  },

  nitro: {
    prerender: {
      crawlLinks: true,
    },
  },

  vite: {
    css: {
      preprocessorOptions: {
        sass: {
          api: "modern",
        },
      },
    },
  },
  ssr: false,
  modules: ["@nuxt/fonts", "@vueuse/nuxt", "@nuxt/image"],
  css: ["@/assets/css/font.css", "@/assets/css/performance.scss"],

  runtimeConfig: {
    // Серверные переменные
    smtpHost: process.env.SMTP_HOST,
    smtpPort: process.env.SMTP_PORT,
    smtpUser: process.env.SMTP_USER,
    smtpPass: process.env.SMTP_PASS,
    mailTo: process.env.MAIL_TO,
  },
});
