"use client";

import { animate, useMotionValue } from "motion/react";
import { useEffect } from "react";

export function useWheelScroll(menuOpen: boolean) {
  const position = useMotionValue(0);

  useEffect(() => {
    if (menuOpen) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scroll: ScrollToOptions = { behavior: "instant" };
    const unsubscribe = position.on("change", (y) => {
      scroll.top = y;
      window.scrollTo(scroll);
    });
    const stop = () => position.stop();
    let destination = 0;
    let lastFineInput = -Infinity;

    function onWheel(event: WheelEvent) {
      const mode = event.deltaMode;
      const delta = event.deltaY;
      if (
        reduced.matches ||
        !event.cancelable ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey ||
        event.deltaX ||
        !delta ||
        mode === WheelEvent.DOM_DELTA_PAGE
      ) {
        stop();
        return;
      }

      if (
        mode === WheelEvent.DOM_DELTA_PIXEL &&
        (Math.abs(delta) < 48 || !Number.isInteger(delta) || event.timeStamp - lastFineInput < 180)
      ) {
        lastFineInput = event.timeStamp;
        stop();
        return;
      }

      const step = mode === WheelEvent.DOM_DELTA_LINE ? delta * 32 : delta;
      const y = window.scrollY;
      const continuing = position.isAnimating() && (destination - y) * step > 0;
      const limit = document.documentElement.scrollHeight - window.innerHeight;
      destination = Math.max(0, Math.min(limit, (continuing ? destination : y) + step));
      if (destination === y) {
        stop();
        return;
      }
      event.preventDefault();
      if (!continuing) position.jump(y);
      animate(position, destination, {
        type: "spring",
        stiffness: 400,
        damping: 40,
        restDelta: 0.5,
        restSpeed: 6,
      });
    }

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("pointerdown", stop, true);
    window.addEventListener("keydown", stop, true);
    reduced.addEventListener("change", stop);
    return () => {
      stop();
      unsubscribe();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointerdown", stop, true);
      window.removeEventListener("keydown", stop, true);
      reduced.removeEventListener("change", stop);
    };
  }, [menuOpen, position]);
}
