import { LOADING_CONFIG } from "@/common/common-config";
import gsap from "gsap";
import { useLayoutEffect, useRef, useState } from "react";

export function LandingLoader() {
  const [done, setDone] = useState<true | false>(false);
  const root = useRef<HTMLDivElement>(null);

  let ready = false,
    waiting = false,
    cancelled = false;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const count = { v: 0 };
      const setCounter = () => {
        gsap.set("[data-counter]", {
          textContent: String(Math.round(count.v)).padStart(3, "0"),
        });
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

      gsap.set("[data-img]", { opacity: 0 });
      gsap.set("[data-ui]", { autoAlpha: 0 });
      gsap.set("[data-frame]", {
        filter: "grayscale(100%)",
        clipPath: "inset(10% 10% 10% 10% round 20px)",
      });

      tl.to(
        "[data-frame]",
        // { clipPath: "inset(10% 10% 10% 10% round 20px)" },
        {
          clipPath: "inset(26% 34% 26% 34% round 20px)",
          filter: "grayscale(0%)",
          duration: 1.3,
          ease: "expo.out",
        },
      );

      tl.fromTo(
        "[data-img]",
        { opacity: 0, scale: 1.6 },
        { opacity: 1, scale: 1.25, duration: 2, ease: "expo.out" },
        0,
      );

      tl.to("[data-ui]", { autoAlpha: 1, duration: 0.6 }, 0.65).to(
        count,
        {
          v: 90,
          duration: 1.8,
          ease: "power2.out",
          onUpdate: setCounter,
        },
        0.55,
      );

      tl.call(
        () => {
          if (!ready) {
            waiting = true;
            tl.pause();
          }
        },
        undefined,
        ">",
      );

      tl.to(count, {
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
          { clipPath: "inset(26% 34% 26% 34% round 20px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            duration: 1.6,
            ease: "expo.inOut",
            immediateRender: false,
          },
        )
        .to("[data-img]", { scale: 1, duration: 1.6, ease: "expo.inOut" }, "<")
        .to(
          root.current,
          { autoAlpha: 0, duration: 0.8, ease: "power2.inOut" },
          "+=0.5",
        );
    }, root);

    return () => {
      cancelled = true;
      document.documentElement.style.overflow = "";
      ctx.revert();
    };
  }, [root]);

  if(done) return null

  return (
    <div ref={root} className="fixed inset-0 z-100 overflow-hidden bg-ink">
      <div data-frame className="absolute inset-0">
        <div
          data-img
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${LOADING_CONFIG.heroSrc})` }}
        />
      </div>

      {/* <div className="absolute inset-x-0 bottom-0 px-12.5 pb-28">
        <h1 className="font-display text-8xl text-[#f5f0e8]">
          <span className="block overflow-hidden">
            <span data-line-inner className="block">
              Find the place that
            </span>
          </span>
          <span className="block overflow-hidden">
            <span data-line-inner className="block">
              finds you.
            </span>
          </span>
        </h1>
      </div> */}

      <div
        data-ui
        className="absolute inset-x-12.5 bottom-10 flex justify-between text-white items-end"
      >
        <span className="text-7xl font-sans">Loading</span>
        <span data-counter className="text-[10vw] font-label leading-50">
          000
        </span>
      </div>
    </div>
  );
}
