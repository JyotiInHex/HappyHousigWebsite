export const LOADING_CONFIG = {
  heroSrc: "/img/river.png",
  //   seenKey: "",

  // clip-path shapes: inset(top right bottom left)
  frameStart: "inset(50% 50% 50% 50% round 6px)", // tiny dot in center
  frameWindow: "inset(26% 34% 26% 34% round 6px)", // small window while loading
  frameFull: "inset(0% 0% 0% 0% round 0px)", // full screen

  openDuration: 1.3, // dot -> window
  countDuration: 1.8, // counter 0 -> 90
  expandDuration: 1.6, // window -> full screen
  textDuration: 1.2, // headline rise
  textStagger: 0.14, // gap between headline lines
  holdBeforeExit: 0.5, // pause before fading out
  fadeOutDuration: 0.8,

  imageZoomStart: 1.6, // image scale at the start
  imageZoomWindow: 1.25, // image scale while in window
  // (full screen always ends at scale 1)

  ease: "expo.inOut", // movement of the frame
  textEase: "power4.out", // movement of text
};
