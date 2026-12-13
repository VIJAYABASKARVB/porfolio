// Loaded after hydration on public and preview pages only.
import "./motion/motion.js";
import "./moments/moments.js";

const glass = document.querySelector('[data-fx="fluted-glass"]');
if (glass) {
  const watch = new IntersectionObserver(
    async ([view]) => {
      if (!view.isIntersecting) return;
      watch.disconnect();
      const { default: fx } = await import("./effects/fx.js");
      await fx.mountAll(glass);
      // The glass panel is a still. Draw on initial display and resize only.
      fx.get(glass)?.pause();
    },
    { rootMargin: "450px" },
  );
  watch.observe(glass);
}
