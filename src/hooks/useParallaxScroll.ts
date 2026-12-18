import { useEffect } from "react";

export function useParallaxScroll(pathname: string) {
  useEffect(() => {
    let animationFrame = 0;
    const currentOffsets = new WeakMap<HTMLElement, number>();
    let progress = 0;

    const frame = () => {
      const viewportHeight = window.innerHeight;
      let shouldContinue = false;

      document
        .querySelectorAll<HTMLElement>("[data-speed]")
        .forEach((element) => {
          const parent = element.parentElement;
          if (!parent) return;

          const bounds = parent.getBoundingClientRect();
          if (bounds.bottom < -200 || bounds.top > viewportHeight + 200) return;

          const speed = Number.parseFloat(element.dataset.speed ?? "0");
          const target =
            (bounds.top + bounds.height / 2 - viewportHeight / 2) * -speed;
          const previous = currentOffsets.get(element) ?? target;
          const next = previous + (target - previous) * 0.09;

          if (Math.abs(target - next) > 0.1) shouldContinue = true;
          currentOffsets.set(element, next);
          element.style.transform = `translate3d(0, ${next.toFixed(2)}px, 0)`;
        });

      const root = document.documentElement;
      const targetProgress =
        root.scrollTop / Math.max(1, root.scrollHeight - viewportHeight);
      progress += (targetProgress - progress) * 0.15;
      if (Math.abs(targetProgress - progress) > 0.0005) shouldContinue = true;

      const progressBar = document.getElementById("bar");
      if (progressBar) progressBar.style.transform = `scaleX(${progress})`;

      animationFrame = shouldContinue ? requestAnimationFrame(frame) : 0;
    };

    const wake = () => {
      if (!animationFrame) animationFrame = requestAnimationFrame(frame);
    };

    const initialFrame = window.setTimeout(wake, 60);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);

    return () => {
      window.clearTimeout(initialFrame);
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [pathname]);
}
