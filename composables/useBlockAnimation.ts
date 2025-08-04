import { ref, onMounted, onUnmounted } from "vue";

export function useBlockAnimation() {
  const scrollScale = ref(1.2);
  const scrollHeight = ref(100);
  let ticking = false;

  const calculateAnimation = (element: Element) => {
    const rect = element.getBoundingClientRect();
    const triggerOffset = window.innerHeight * -0.2;
    const hasEntered = rect.top <= triggerOffset;

    return {
      scale: hasEntered ? 1.0 : 1.3,
      height: hasEntered ? 55 : 100,
    };
  };

  const updateElements = () => {
    const blocks = document.querySelectorAll(".b3");

    blocks.forEach((block) => {
      const { scale, height } = calculateAnimation(block);

      const blockEl = block as HTMLElement;
      blockEl.style.scale = scale.toString();

      const mask = block.querySelector(".b3-img-mask") as HTMLElement;
      if (mask) {
        mask.style.height = `${height}%`;
      }

      const textBlock = block.querySelector(".b3-text") as HTMLElement;
      if (textBlock) {
        if (height === 55) {
          textBlock.style.scale = "1";
          textBlock.style.opacity = "1";
          // Не перезаписываем transform при наведении
          if (!textBlock.matches(":hover")) {
            textBlock.style.transform = "translateX(0)";
          }
        } else {
          textBlock.style.scale = "1.3";
          textBlock.style.opacity = "0";
          textBlock.style.transform = "translateX(50px)";
        }
      }
    });
  };

  const handleScroll = () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateElements();
        ticking = false;
      });
      ticking = true;
    }
  };

  onMounted(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initial calculation
    updateElements();
  });

  onUnmounted(() => {
    window.removeEventListener("scroll", handleScroll);
  });

  return {
    scrollScale,
    scrollHeight,
  };
}
