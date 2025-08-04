<script setup>
import { ref } from "vue";
import Switch from "./Switch.vue";
import { useNotification } from "~/composables/useNotification";

const formData = ref({
  name: "",
  phone: "",
});

const loading = ref(false);
const success = ref(false);
const error = ref("");
const isPolicyChecked = ref(false);

const validatePhone = (phone) => {
  return /^[\d\s\+\-\(\)]{10,}$/.test(phone);
};

const handleSubmit = async (e) => {
  e.preventDefault();
  error.value = "";

  if (!validatePhone(formData.value.phone)) {
    error.value = "Пожалуйста, введите корректный номер телефона";
    return;
  }

  loading.value = true;

  try {
    const response = await fetch("/api/send-mail", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: formData.value.name,
        phone: formData.value.phone,
        message: "Запрос из мини-формы в футере",
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Произошла ошибка при отправке формы");
    }

    success.value = true;
    showNotification(
      "Ваша заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.",
      "success"
    );
    formData.value = {
      name: "",
      phone: "",
    };
    isPolicyChecked.value = false;

    setTimeout(() => {
      success.value = false;
    }, 5000);
  } catch (err) {
    error.value =
      err instanceof Error
        ? err.message
        : "Произошла ошибка при отправке формы";
  } finally {
    loading.value = false;
  }
};

const togglePolicy = () => {
  isPolicyChecked.value = !isPolicyChecked.value;
};

const { showNotification } = useNotification();
</script>

<template>
  <footer class="footer">
    <div class="footer__container">
      <div class="foot-main">
        <div class="foot-title">
          <div class="logo">
            <nuxt-link to="/" aria-label="Перейти на главную страницу">
              <img src="/assets/svg/logo.svg" alt="Логотип ASFER" />
            </nuxt-link>
          </div>
          <ul>
            <li><nuxt-link to="/">главная</nuxt-link></li>
            <li><nuxt-link to="/services">услуги</nuxt-link></li>
            <li><nuxt-link to="/portfolio">портфолио</nuxt-link></li>
            <li><nuxt-link to="/about">о компании</nuxt-link></li>
          </ul>
        </div>
        <div class="foot-main-link">
          <div class="ul-con">
            <ul>
              <li><nuxt-link to="#">Для партнеров</nuxt-link></li>
              <li><nuxt-link to="#">Условия сотрудничества</nuxt-link></li>
              <li>
                <nuxt-link to="#">Аренда рекламных поверхностей</nuxt-link>
              </li>
              <li><nuxt-link to="#">Оптовые заказы</nuxt-link></li>
            </ul>
            <ul>
              <li><nuxt-link to="#">Блог / Полезное</nuxt-link></li>
              <li><nuxt-link to="#">Статьи о наружной рекламе</nuxt-link></li>
              <li>
                <nuxt-link to="#">Советы по дизайну и размещению</nuxt-link>
              </li>
              <li><nuxt-link to="#">Новости отрасли</nuxt-link></li>
            </ul>
            <ul>
              <li><nuxt-link to="#">Цены</nuxt-link></li>
              <li><nuxt-link to="#">Расценки</nuxt-link></li>
              <li>
                <nuxt-link to="#">Калькулятор</nuxt-link>
              </li>
              <li><nuxt-link to="#">Акции и спецпредложения</nuxt-link></li>
            </ul>
            <ul>
              <li><nuxt-link to="#">FAQ</nuxt-link></li>
              <li><nuxt-link to="#">Как заказать рекламу?</nuxt-link></li>
              <li>
                <nuxt-link to="#">Сроки производства и монтажа</nuxt-link>
              </li>
              <li><nuxt-link to="#">Требование к макетам?</nuxt-link></li>
              <li><nuxt-link to="#">Гарантии и оплата</nuxt-link></li>
            </ul>
            <ul>
              <li><nuxt-link to="#">Дополнительно</nuxt-link></li>
              <li><nuxt-link to="#">Политика конфиденциальности</nuxt-link></li>
              <li>
                <nuxt-link to="#">Пользовательское соглашение</nuxt-link>
              </li>
              <li>
                <nuxt-link to="#">Карта сайта</nuxt-link>
              </li>
            </ul>
          </div>
          <div class="ul-con">
            <ul>
              <li><nuxt-link to="#">О нас </nuxt-link></li>
              <li><nuxt-link to="#">История</nuxt-link></li>
              <li>
                <nuxt-link to="#">Опыт и команда</nuxt-link>
              </li>
            </ul>
            <ul>
              <li><nuxt-link to="#">Отзывы клиентов</nuxt-link></li>
            </ul>
            <ul>
              <li><nuxt-link to="#">Контакты</nuxt-link></li>
              <li><nuxt-link to="#">Реквизиты компании</nuxt-link></li>
            </ul>
            <ul>
              <li>
                <nuxt-link to="#">Наше оборудование и технологии </nuxt-link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div class="foot-mail">
        <form class="mini-form" @submit.prevent="handleSubmit">
          <input
            v-model="formData.name"
            class="input name-form"
            type="text"
            placeholder="имя"
            :disabled="loading"
          />
          <PhoneMask
            v-model="formData.phone"
            placeholder="телефон"
            inputClass="input tel-form"
            :disabled="loading"
          />
          <div v-if="error" class="error-message">
            {{ error }}
          </div>
          <div v-if="success" class="success-message">
            Спасибо! Ваше сообщение успешно отправлено.
          </div>
          <input
            class="btn btn-form btn-mini-form"
            type="submit"
            :value="loading ? 'Отправка...' : 'Отправить'"
            :disabled="!isPolicyChecked || loading"
            :style="{
              opacity: isPolicyChecked && !loading ? 1 : 0.5,
              pointerEvents: isPolicyChecked && !loading ? 'auto' : 'none',
            }"
          />
          <label
            for="check-pol"
            style="display: flex; align-items: center; gap: 8px"
          >
            <input
              type="checkbox"
              style="display: none"
              v-model="isPolicyChecked"
            />
            <Switch id="check-pol" v-model="isPolicyChecked" />
            <h2 class="foot-chek" @click="togglePolicy" style="cursor: pointer">
              Согласен с политикой конфиденциальности
            </h2>
          </label>
        </form>
        <span
          >ООО"АСФЕР" 2025<br />
          <span>Все права защищены</span>
        </span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
@import "~/assets/css/variables.scss";
.footer {
  width: 100%;
  background: #5a81aa8f;
  color: #fff;
  padding: 24px 0;
  text-align: center;
  font-size: 1rem;
}
.footer__container {
  display: flex;
  justify-content: space-between;
  max-width: 1800px;
  margin: 0 auto;
  padding: 0 16px;
}
.foot-mail {
  width: 20%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.foot-mail span {
  font-size: 15px;
  text-align: center;
}
.foot-mail span {
  font-size: 12px;
  color: #ffffff95;
}
.foot-main {
  width: 80%;
}
.error-message {
  color: #ff4444;
  margin: 10px 0;
  font-size: 14px;
  text-align: center;
}
.success-message {
  color: #00ff95;
  margin: 10px 0;
  font-size: 14px;
  text-align: center;
}
.input:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
.foot-title {
  display: flex;
  width: 100%;
  justify-content: space-around;
}
.foot-title ul {
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  width: 80%;
  border-bottom-style: solid;
  border-bottom-width: 1px;
  border-bottom-color: #ffffff7d;
}
.foot-title ul li {
  text-transform: uppercase;
  transition: all 0.2s ease-in-out;
  font-size: 15px;
  font-family: "TTFirsNeue";
}
.foot-title ul li:hover {
  scale: 0.95;
  transition: all 0.2s ease-in-out;
}
.btn-mini-form {
  width: 100%;
  margin: 10px 0;
}
.input {
  background: transparent;
  border-width: 1px;
  width: 100%;
  border-color: #fff;
  border-style: solid;
  border-radius: 10vw;
  padding: 5px 50px;
  margin: 10px 0;
  color: #fff;
  font-size: 18px;
  font-family: "TTFirsNeue";
  font-weight: 300;
  max-height: 40px;
  opacity: 1;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.input::placeholder {
  color: #fff;
  font-size: 18px;
  font-weight: 300;
  font-family: "TTFirsNeue";
}
.foot-chek {
  font-size: 13px;
  font-weight: 400;
  padding: 10px 0;
}
.foot-main-link ul {
  display: flex;
  flex-direction: column;
  align-items: start;
}
.foot-main-link ul li {
  font-family: "Montserrat";
  font-size: 12px;
  line-height: 1.5;
  font-weight: 400;
}
.foot-main-link ul li a {
  color: #ffffff83;
  transition: all 0.3s ease-in-out;
}
.foot-main-link ul li a:hover {
  color: #ffffff;
}
.ul-con {
  display: flex;
  justify-content: start;
  margin: 30px 0 0 0;
}
.ul-con ul {
  margin: 0 30px;
}
.ul-con ul li {
  text-align: start;
}
.ul-con ul li:first-child a {
  font-family: "TT Firs Neue", sans-serif;
  font-size: 15px;
  color: #fff;
}
</style>
