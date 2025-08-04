import { onMounted, onUnmounted } from "vue";

export const useSvgPathAnimation = () => {
  let pathElement: SVGPathElement | null = null;
  let totalLength: number = 0;
  let b3Elements: NodeListOf<Element> | null = null;

  const handleScroll = () => {
    if (!pathElement || !b3Elements) return;

    const viewportHeight = window.innerHeight;
    const viewportCenter = viewportHeight / 2;

    // Get all b3 elements positions
    const b3Positions = Array.from(b3Elements).map((el) => {
      const rect = el.getBoundingClientRect();
      return {
        top: rect.top,
        bottom: rect.bottom,
        height: rect.height,
        center: rect.top + rect.height / 2,
      };
    });

    // Find which section is closest to viewport center
    let currentSectionIndex = -1;
    let minDistance = Infinity;

    b3Positions.forEach((pos, index) => {
      const distance = Math.abs(pos.center - viewportCenter);
      if (distance < minDistance) {
        minDistance = distance;
        currentSectionIndex = index;
      }
    });

    // Calculate progress based on current section
    let progress = 0;
    if (currentSectionIndex !== -1) {
      const currentSection = b3Positions[currentSectionIndex];
      const sectionProgress =
        (viewportCenter - currentSection.top) / currentSection.height;

      // Base progress for previous sections
      const baseProgress = currentSectionIndex * (1 / (b3Elements.length - 1));

      // Additional progress for current section
      const sectionContribution =
        (1 / (b3Elements.length - 1)) *
        Math.max(0, Math.min(1, sectionProgress));

      progress = baseProgress + sectionContribution;
    }

    // Apply the animation
    const drawLength = totalLength * progress;
    pathElement.style.strokeDashoffset = String(totalLength - drawLength);
  };

  const init = () => {
    pathElement = document.querySelector(".b3-line path");
    b3Elements = document.querySelectorAll(".b3");

    if (pathElement) {
      totalLength = pathElement.getTotalLength();
      pathElement.style.strokeDasharray = `${totalLength}`;
      pathElement.style.strokeDashoffset = `${totalLength}`;
    }

    window.addEventListener("scroll", handleScroll);
    // Initial call to set initial state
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
