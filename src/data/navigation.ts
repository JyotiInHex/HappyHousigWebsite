import type { JourneyItem } from "../types/navigation";

export const journey: JourneyItem[] = [
  {
    to: "/",
    label: "The Collection",
    short: "Collection",
    blurb: "Begin where the story begins.",
    img: "/img/river.png",
  },
  {
    to: "/portfolio",
    label: "The Portfolio",
    short: "Portfolio",
    blurb: "Wander through houses, collection by collection.",
    img: "/img/khanapara.png",
  },
  {
    to: "/journal",
    label: "The Curator's Journal",
    short: "Journal",
    blurb: "Describe your Guwahati, and we will find its house.",
    img: "/img/hill.png",
  },
  {
    to: "/experience",
    label: "The Experience",
    short: "Experience",
    blurb: "Step inside, privately, at the hour you choose.",
    img: "/img/heritage.png",
  },
  {
    to: "/studio",
    label: "The Studio",
    short: "Studio",
    blurb: "Meet the people who will walk with you.",
    img: "/img/studio.png",
  },
];
