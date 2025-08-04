import { onMounted, onUnmounted } from "vue";

export const useMainLineAnimation = () => {
  let pathElement: SVGPathElement | null = null;
  let totalLength: number = 0;
  let blockElements: NodeListOf<Element> | null = null;
  let stage1 = false;
  let stage2 = false;
  let stage3 = false;

  const handleScroll = () => {
    if (!pathElement) return;

    const windowHeight = window.innerHeight;
    const viewportCenter = windowHeight / 2.5;

    const img1 = document.querySelector(".img-1_b-2-con");
    const img2 = document.querySelector(".img-2_b-2-con");
    const rect1 = img1 ? img1.getBoundingClientRect() : null;
    const rect2 = img2 ? img2.getBoundingClientRect() : null;

    // Stage 1: 20% линии
    if (rect1 && rect1.top <= viewportCenter && !stage1) {
      stage1 = true;
      pathElement.style.strokeDashoffset = String(totalLength * 0.8);
    }
    if (rect1 && rect1.top > viewportCenter && stage1) {
      stage1 = false;
      pathElement.style.strokeDashoffset = String(totalLength);
      stage2 = false;
      stage3 = false;
    }

    // Stage 2: 40% линии
    if (rect2 && rect2.top <= viewportCenter && !stage2) {
      stage2 = true;
      pathElement.style.strokeDashoffset = String(totalLength * 0.6);
    }
    if (rect2 && rect2.top > viewportCenter && stage2) {
      stage2 = false;
      if (stage1)
        pathElement.style.strokeDashoffset = String(totalLength * 0.8);
      stage3 = false;
    }

    // Stage 3: вся линия
    if (rect2 && rect2.bottom < viewportCenter && !stage3) {
      stage3 = true;
      pathElement.style.strokeDashoffset = "0";
    }
    if (rect2 && rect2.bottom >= viewportCenter && stage3) {
      stage3 = false;
      if (stage2)
        pathElement.style.strokeDashoffset = String(totalLength * 0.6);
    }
  };

  const init = () => {
    pathElement = document.querySelector(".main-line path");
    if (pathElement) {
      totalLength = pathElement.getTotalLength();
      pathElement.style.strokeDasharray = `${totalLength}`;
      pathElement.style.strokeDashoffset = `${totalLength}`;
      pathElement.style.transition = "stroke-dashoffset 3s ease-in-out";
      stage1 = false;
      stage2 = false;
      stage3 = false;
    }
    window.addEventListener("scroll", handleScroll);
    handleScroll();
  };

  onMounted(() => {
    init();
  });

  onUnmounted(() => {
    window.removeEventListener("scroll", handleScroll);
  });

  return {
    init,
  };
};
