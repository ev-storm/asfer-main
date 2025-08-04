<script setup>
import { ref } from "vue";
import Switch from "./Switch.vue";
const isChecked = ref(false);

const isMoreVisible = ref(false);
const isPolicyChecked = ref(false);
const selectedWorkType = ref("выбрать");
const isWorkFormVisible = ref(false); // Add ref for work form visibility

const formData = ref({
  workType: "",
  name: "",
  company: "",
  phone: "",
  email: "",
});

const loading = ref(false);
const success = ref(false);
const error = ref("");
const showTooltip = ref(false);

const showCustomTooltip = () => {
  if (!isPolicyChecked.value || loading.value) {
    showTooltip.value = true;
  }
};

const hideCustomTooltip = () => {
  showTooltip.value = false;
};

const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const validatePhone = (phone) => {
  return /^[\d\s\+\-\(\)]{10,}$/.test(phone);
};

const handleSubmit = async (e) => {
  e.preventDefault();
  error.value = "";

  // Валидация только телефона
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
        ...formData.value,
        message: `Тип работы: ${
          formData.value.workType || "Не указан"
        }\nКомпания: ${formData.value.company || "Не указана"}\nИмя: ${
          formData.value.name || "Не указано"
        }\nEmail: ${formData.value.email || "Не указан"}`,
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
      workType: "",
      name: "",
      company: "",
      phone: "",
      email: "",
    };
    selectedWorkType.value = "выбрать";
    isPolicyChecked.value = false;
    isMoreVisible.value = false;

    // Закрываем модальное окно через 2 секунды после успешной отправки
    setTimeout(() => {
      emit("close");
      success.value = false;
    }, 2000);
  } catch (err) {
    error.value =
      err instanceof Error
        ? err.message
        : "Произошла ошибка при отправке формы";
  } finally {
    loading.value = false;
  }
};

const props = defineProps({
  isVisible: {
    type: Boolean,
    required: true,
  },
});

// Функции для переключения состояний
const toggleMore = () => {
  isMoreVisible.value = !isMoreVisible.value;
};

const togglePolicy = () => {
  isPolicyChecked.value = !isPolicyChecked.value;
};

// Add function to handle work item selection
const handleWorkSelect = (text) => {
  selectedWorkType.value = text;
  formData.value.workType = text;
  isWorkFormVisible.value = false; // Hide work form after selection
};

// Add function to handle select click
const handleSelectClick = () => {
  isWorkFormVisible.value = true; // Show work form when select is clicked
};

const { showNotification } = useNotification();
</script>

<template>
  <transition name="fade-modal">
    <div
      class="modal"
      ref="modalRef"
      v-show="isVisible"
      :class="{ 'modal-open': isVisible }"
    >
      <div class="modal_title">
        <img src="/assets/svg/logo-mini.svg" alt="logo-modal" />
        <h2 class="actent-font">
          Обратная <br />
          связь
        </h2>
      </div>
      <form class="main-form" @submit="handleSubmit">
        <input
          type="text"
          class="input select"
          :class="{ 'hidden-input': !isMoreVisible }"
          :value="selectedWorkType"
          placeholder="выбрать"
          @click="handleSelectClick"
          style="cursor: pointer"
          readonly
        />

        <transition name="fade">
          <div v-show="isWorkFormVisible && isMoreVisible" class="work-form">
            <h2
              value="work-item"
              @click="handleWorkSelect('Билдборд')"
              style="cursor: pointer"
            >
              Билдборд
            </h2>
            <h2
              value="work-item"
              @click="handleWorkSelect('Цифровые экраны')"
              style="cursor: pointer"
            >
              Цифровые экраны
            </h2>
            <h2
              value="work-item"
              @click="handleWorkSelect('Реклама на транспорте')"
              style="cursor: pointer"
            >
              Реклама на транспорте
            </h2>
            <h2
              value="work-item"
              @click="handleWorkSelect('Остановки в вашем стиле')"
              style="cursor: pointer"
            >
              Остановки в вашем стиле
            </h2>
          </div>
        </transition>

        <input
          v-model="formData.name"
          class="input name-form"
          type="text"
          placeholder="имя"
          :disabled="loading"
        />
        <input
          v-model="formData.company"
          class="input co-form"
          type="text"
          placeholder="компания"
          :class="{ 'hidden-input': !isMoreVisible }"
          :disabled="loading"
        />
        <PhoneMask
          v-model="formData.phone"
          placeholder="телефон"
          inputClass="input tel-form"
          :disabled="loading"
        />
        <input
          v-model="formData.email"
          class="input mail-form"
          type="email"
          placeholder="почта"
          :class="{ 'hidden-input': !isMoreVisible }"
          :disabled="loading"
        />

        <div v-if="error" class="error-message">
          {{ error }}
        </div>

        <div v-if="success" class="success-message">
          Спасибо! Ваше сообщение успешно отправлено.
        </div>

        <label for="check-more">
          <input
            type="checkbox"
            style="display: none"
            v-model="isMoreVisible"
          />
          <Switch id="check-more" v-model="isMoreVisible" />
          <h2 @click="toggleMore" style="cursor: pointer">
            Детальное описание проекта
          </h2>
        </label>

        <div class="btn-container" style="position: relative">
          <input
            class="btn btn-form"
            type="submit"
            :value="loading ? 'Отправка...' : 'Отправить'"
            :disabled="!isPolicyChecked || loading"
            :style="{
              opacity: isPolicyChecked && !loading ? 1 : 0.5,
            }"
            @mouseenter="showCustomTooltip"
            @mouseleave="hideCustomTooltip"
          />
          <div
            v-if="showTooltip && (!isPolicyChecked || loading)"
            class="custom-tooltip"
          >
            Ознакомьтесь с политикой конфиденциальности
          </div>
        </div>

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
          <h2 @click="togglePolicy" style="cursor: pointer">
            Согласен с политикой конфиденциальности
          </h2>
        </label>
      </form>
    </div>
  </transition>
</template>

<style scoped lang="scss">
@import "~/assets/css/modal.scss";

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

/* Кастомный tooltip */
.custom-tooltip {
  position: absolute;
  bottom: 100%;
  cursor: pointer;
  left: 50%;
  transform: translateX(-50%);
  background: #001432ad;
  -webkit-backdrop-filter: blur(50px);
  backdrop-filter: blur(50px);
  border-radius: 40px;
  color: white;
  padding: 4px 10px;
  font-size: 12px;
  white-space: nowrap;
  z-index: 1000;
  margin-bottom: 8px;
  animation: fadeIn 0.3s ease;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.custom-tooltip::after {
  content: "";
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  border: 5px solid transparent;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(5px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}
</style>
