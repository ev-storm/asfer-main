<template>
  <NuxtLayout>
    <NuxtPage />
    <NotificationBanner
      :show="notification.show"
      :message="notification.message"
      :type="notification.type"
      @close="hideNotification"
    />
  </NuxtLayout>
</template>

<script setup lang="ts">
const { notification, hideNotification } = useNotification();
</script>
