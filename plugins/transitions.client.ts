export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook("page:transition:finish", () => {
    // Ensure all animations are stopped after transition
    const animations = document.getElementsByClassName("animation-enabled");
    for (let i = 0; i < animations.length; i++) {
      const element = animations[i];
      if (element instanceof HTMLElement) {
        element.style.animation = "none";
        element.style.transition = "none";
        element.classList.remove("animation-enabled");
      }
    }
  });
});
