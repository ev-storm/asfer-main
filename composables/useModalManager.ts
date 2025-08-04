import { ref } from "vue";

const isAnyModalOpen = ref(false);

export const useModalManager = () => {
  const openModal = () => {
    isAnyModalOpen.value = true;
  };

  const closeModal = () => {
    isAnyModalOpen.value = false;
  };

  const isModalOpen = () => {
    return isAnyModalOpen.value;
  };

  return {
    isAnyModalOpen,
    openModal,
    closeModal,
    isModalOpen,
  };
};
