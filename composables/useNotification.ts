import { ref } from "vue";

interface NotificationState {
  message: string;
  type: "success" | "error" | "info";
  show: boolean;
}

const notification = ref<NotificationState>({
  message: "",
  type: "info",
  show: false,
});

export function useNotification() {
  const showNotification = (
    message: string,
    type: "success" | "error" | "info" = "info"
  ) => {
    notification.value = {
      message,
      type,
      show: true,
    };
  };

  const hideNotification = () => {
    notification.value.show = false;
  };

  return {
    notification,
    showNotification,
    hideNotification,
  };
}
