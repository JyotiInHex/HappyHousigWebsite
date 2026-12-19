import { LOADING_CONFIG } from "@/common/common-config";
import useBreakpoint from "@/hooks/useBreakpoint";
import gsap from "gsap";
import { useLayoutEffect, useRef, useState } from "react";

export function LandingLoader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState<true | false>(false);
  const { isMobile: mobile, isTablet: tablet } = useBreakpoint();

  const breakpointKey = mobile ? "mobile" : tablet ? "tablet" : "computer";
  const animationConfig = LOADING_CONFIG[breakpointKey];

  useLayoutEffect(() => {
    let ready = false;
    let waiting = false;
    let cancelled = false;

    const ctx = gsap.context(() => {
      const count = { v: 0 };
      const setCounter = () => {
        const counter = document.querySelector("[data-counter]");
        if (!counter) return;
        counter.textContent = `${Math.round(count.v).toString().padStart(3, "0")}%`;
      };

      const img = new Image();
      img.src = LOADING_CONFIG.heroSrc;
      Promise.all([img.decode().catch(() => {}), document.fonts.ready]).then(
        () => {
          ready = true;
          if (waiting && !cancelled) tl.play();
        },
      );

      const tl = gsap.timeline({
        onComplete: () => {
          document.documentElement.style.overflow = "";
          setDone(true);
        },
      });

      gsap.set("[data-frame]", {
        filter: "grayscale(100%)",
        clipPath: animationConfig.frameStart,
      });
      gsap.set("[data-img]", {
        opacity: 0,
        scale: 1.6,
      });
      gsap.set("[data-layer]", {
        clipPath: "inset(0% 0% 0% 0%)",
        yPercent: 0,
        autoAlpha: 1,
      });
      gsap.set("[data-ui]", { autoAlpha: 0 });
      gsap.set("[data-counter]", { textContent: "000%" });

      //==============timelines=============

      tl.to("[data-frame]", {
        clipPath: animationConfig.frameWindow,
        filter: "grayscale(0%)",
        duration: 1.3,
        ease: "expo.out",
      })
        .to(
          "[data-img]",
          { opacity: 1, scale: 1.25, duration: 2, ease: "expo.out" },
          0,
        )
        .to("[data-ui]", { autoAlpha: 1, duration: 0.6 }, 0.65)
        .to(
          count,
          {
            v: 90,
            duration: 1.8,
            ease: "power2.out",
            onUpdate: setCounter,
          },
          0.55,
        )
        .call(() => {
          if (!ready) {
            waiting = true;
            tl.pause();
          }
        })
        .to(count, {
          v: 100,
          duration: 1,
          onUpdate: setCounter,
        })
        .to("[data-ui]", {
          autoAlpha: 0,
          duration: 0.5,
          ease: "power2.out",
        })
        .fromTo(
          "[data-frame]",
          { clipPath: animationConfig.frameWindow },
          {
            clipPath: animationConfig.frameFull,
            duration: 1.6,
            ease: "expo.inOut",
            immediateRender: false,
          },
        )
        .to(
          "[data-img]",
          {
            scale: 1,
            duration: 1.6,
            ease: "expo.inOut",
          },
          "<",
        )
        .to(
          "[data-layer]",
          {
            yPercent: -20,
            clipPath: "inset(0% 0% 100% 0%)",
            autoAlpha: 0,
            duration: 0.65,
            ease: "power3.inOut",
            stagger: {
              each: 0.15,
              from: "start",
            },
          },
          "+=0.4",
        )
        .to(
          root.current,
          {
            yPercent: -100,
            duration: 0.85,
            ease: "power3.inOut",
          },
          "<0.65",
        );
    }, root);

    return () => {
      cancelled = true;
      document.documentElement.style.overflow = "";
      ctx.revert();
    };
  }, [root]);

  if (done) return null;

  return (
    <div ref={root} className="fixed inset-0 z-100 overflow-hidden bg-ink">
      <div data-frame className="absolute inset-0">
        <div
          data-img
          className="pointer-events-none col-span-4 grid h-full w-full grid-cols-4"
        >
          {Array.from({ length: 4 }).map((_, idx) => (
            <span
              key={idx}
              data-layer
              className="relative h-full w-full overflow-hidden"
            >
              <img
                src={LOADING_CONFIG.heroSrc}
                alt=""
                draggable={false}
                className="absolute left-0 top-0 h-full w-[400%] max-w-none object-cover"
                style={{
                  transform: `translateX(-${idx * 25}%)`,
                }}
              />
            </span>
          ))}
        </div>
      </div>

      <div
        data-ui
        className="absolute inset-x-12.5 bottom-10 flex justify-between text-white items-end"
      >
        <span className="text-[8vw] font-sans">Loading</span>
        <span data-counter className="text-[8vw] font-label ">
          000
        </span>
      </div>
    </div>
  );
}
