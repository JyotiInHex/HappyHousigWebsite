export type Property = {
  slug: string
  name: string
  area: string
  kind: string
  img: string
  focal: string
  line: string
  story: string
  place: string
  price: string
  beds: number
  baths: number
  sqft: string
  plot: string
  year: string
  features: string[]
  keywords: string[]
  neighbourhood: { title: string; text: string; sounds: string; walk: string }
}

export const properties: Property[] = [
  {
    slug: "luit-terrace", name: "Luit Terrace", area: "Bharalumukh", kind: "Riverside residence", img: "/img/river.png", focal: "50% 60%",
    line: "The river arrives every evening, and the whole house turns to face it.",
    story: "On the ninth floor above the Brahmaputra, the living room is simply a long frame for the water. At six, the sky turns the colour of ripe persimmon and the ferries cross like slow thoughts. Muga-toned walls, a deep teak verandah, and a kitchen built for people who linger over tea.",
    place: "Bharalumukh, facing the Brahmaputra", price: "₹ 4.2 Cr", beds: 3, baths: 4, sqft: "2,850", plot: "9th floor, river-facing", year: "2022",
    features: ["Wraparound river verandah", "Teak and cane joinery by Sualkuchi artisans", "Private lift lobby", "Seismic Zone V certified structure"],
    keywords: ["river", "brahmaputra", "water", "sunset", "evening", "view", "balcony", "verandah", "ferry", "bharalumukh", "luit", "sky", "dusk", "apartment", "sunrise", "calm"],
    neighbourhood: { title: "Bharalumukh, a city turned toward water", text: "Bharalumukh sits where Guwahati remembers it is a river town. Fish markets wake before dawn, the railway hums behind, and the Kamakhya hills stand guard to the west. It is lived-in, loved and a ten-minute walk from the nearest riverbank ghat.", sounds: "Boat horns, temple bells, the morning bazaar", walk: "Ghat in 8 min · Fancy Bazaar in 12 min · Kamakhya in 15 min by car" },
  },
  {
    slug: "rongali-house", name: "Rongali House", area: "Khanapara", kind: "Contemporary villa", img: "/img/khanapara.png", focal: "50% 50%",
    line: "Bamboo, rain and a quiet that you did not know a city could keep.",
    story: "Rongali House is built around a still water court and a grove of areca and bamboo planted forty years ago. Deep eaves shelter every opening, so the monsoon becomes music rather than weather. Raw concrete, red-brown timber, and a double-height living room that breathes with the garden.",
    place: "Khanapara, near the Assam Veterinary campus", price: "₹ 9.5 Cr", beds: 5, baths: 6, sqft: "6,200", plot: "0.8 acre", year: "2021",
    features: ["Reflecting water court", "Mature bamboo and areca garden", "Monsoon-ready drainage, raised plinth", "Studio annexe with separate entrance"],
    keywords: ["villa", "garden", "quiet", "green", "khanapara", "family", "rain", "monsoon", "bamboo", "space", "privacy", "private", "pool", "morning", "peaceful", "modern", "contemporary", "children", "large"],
    neighbourhood: { title: "Khanapara, green and unhurried", text: "On the southern edge of the city, Khanapara trades traffic for tree canopy. Veterinary college lawns, cricket on the weekends, and lanes where one still knows the neighbours. The airport and the city are both thirty minutes away, and feel further.", sounds: "Koel at dawn, rain on tin, distant cricket", walk: "Airport 35 min · Zoo Road 20 min · Dispur 25 min" },
  },
  {
    slug: "ganeshguri-loft", name: "The Ganeshguri Loft", area: "G.S. Road", kind: "Contemporary apartment", img: "/img/loft.png", focal: "50% 50%",
    line: "The city at your window, the hills at the end of the street.",
    story: "A calm interior in the busiest, most alive part of Guwahati. Floor-to-ceiling glass pulls Nilachal's silhouette into the living room; inside, handwoven cane, muga silk and warm teak slow everything down. Walk to dinner, then walk home to silence.",
    place: "G.S. Road, Ganeshguri", price: "₹ 3.1 Cr", beds: 3, baths: 3, sqft: "2,400", plot: "14th floor, corner unit", year: "2023",
    features: ["Floor-to-ceiling glazing on two sides", "Muga silk and cane interior palette", "Acoustic double glazing", "Two covered parking bays"],
    keywords: ["city", "g.s. road", "gs road", "ganeshguri", "contemporary", "modern", "apartment", "walkable", "restaurants", "cafe", "convenient", "central", "work", "professional", "couple", "urban", "design", "loft", "dispur"],
    neighbourhood: { title: "Ganeshguri, where Guwahati is fluent", text: "G.S. Road is the city's main sentence: cafes, galleries, the flyover and the buzz. Ganeshguri is its comma: a pocket of mature trees and good food a few lanes from the noise. Dispur and the state secretariat are minutes away.", sounds: "Espresso machines, the evening flyover hum", walk: "Dispur 6 min · Assam State Museum 15 min · Airport 40 min" },
  },
  {
    slug: "uzanbazar-verandah", name: "The Uzanbazar Verandah", area: "Uzan Bazaar", kind: "Heritage Assam-type house", img: "/img/heritage.png", focal: "50% 55%",
    line: "A house that knows how to receive guests, and has done so for ninety years.",
    story: "Carved timber columns, a deep verandah and tin roof that sings in the rain. Restored over three years by artisans trained in Assam-type construction, light timber framing designed to move with the earth. Behind the whitewashed walls: a tulsi courtyard and a kitchen garden.",
    place: "Uzan Bazaar, a short walk from the river", price: "₹ 5.6 Cr", beds: 4, baths: 4, sqft: "3,600", plot: "0.3 acre", year: "c. 1934, restored 2023",
    features: ["Original timber frame, restored", "Tulsi courtyard and kitchen garden", "Deep teak verandah", "Quake-resilient Assam-type construction"],
    keywords: ["heritage", "old", "history", "traditional", "assamese", "assam-type", "verandah", "uzan", "uzanbazar", "culture", "character", "timber", "wood", "courtyard", "tulsi", "river", "soul", "tradition", "art", "authentic"],
    neighbourhood: { title: "Uzan Bazaar, the old city's heart", text: "Between the High Court and the riverfront, Uzan Bazaar is Guwahati at its most layered. Lanes of Assam-type homes, the Brahmaputra a minute downhill, Umananda island across the water and the evening aarti at the ghat.", sounds: "Aarti bells, ferry horns, bicycle bells", walk: "Umananda ferry 4 min · Pan Bazaar 8 min · Cotton University 10 min" },
  },
  {
    slug: "nilachal-terrace", name: "Nilachal Terrace", area: "Kamakhya Hills", kind: "Hillside residence", img: "/img/hill.png", focal: "50% 50%",
    line: "Wake above the mist and watch the city and river come into focus.",
    story: "Cut into the forested slope of the Nilachal hill, the house steps down in stone terraces. At dawn, fog fills the valley below and the Brahmaputra emerges silver. Inside, thick walls and big glass keep the day gentle; outside, a single chair has the best view in Guwahati.",
    place: "Nilachal hill, below Kamakhya", price: "₹ 7.2 Cr", beds: 4, baths: 5, sqft: "4,100", plot: "0.5 acre, terraced", year: "2020",
    features: ["Terraces facing the Brahmaputra", "Retaining walls engineered for monsoon slopes", "Spring-fed water tank", "Meditation room with hill-facing window"],
    keywords: ["hill", "hills", "mist", "fog", "morning", "dawn", "sunrise", "quiet", "kamakhya", "nilachal", "view", "river", "brahmaputra", "meditation", "calm", "peace", "peaceful", "retreat", "nature", "forest", "spiritual", "terrace", "wellness"],
    neighbourhood: { title: "Nilachal, a city above itself", text: "Pilgrims climb the hill to Kamakhya temple, and the lanes below keep a hush the plains never know. From here the whole valley opens: the river, the bridges, the other hills. A quieter Guwahati, with the city twenty minutes down the slope.", sounds: "Temple drums, wind in the canopy, monkeys at noon", walk: "Kamakhya temple 7 min · Bharalumukh 15 min · Paltan Bazaar 25 min" },
  },
  {
    slug: "sonapur-tea-bungalow", name: "The Sonapur Tea Bungalow", area: "Sonapur", kind: "Estate bungalow", img: "/img/tea.png", focal: "50% 55%",
    line: "A white verandah, a pot of first flush, and a horizon that belongs to you.",
    story: "Two acres at the foothills, ringed by tea bushes and old rain trees. The bungalow keeps the planter's proportions: wide verandahs, high ceilings and a long dining table. Mornings begin with mist. By noon the house is full of the sound of leaves.",
    place: "Sonapur, at the city's eastern edge", price: "₹ 12 Cr", beds: 6, baths: 7, sqft: "8,800", plot: "2 acres", year: "1938, restored 2019",
    features: ["Private tea garden of 1.2 acres", "Panoramic wrap-around verandah", "Staff cottage and guest wing", "Orchard and fish pond"],
    keywords: ["tea", "garden", "estate", "land", "acres", "colonial", "bungalow", "mist", "morning", "quiet", "family", "large", "space", "weekend", "retreat", "nature", "green", "farm", "privacy", "private", "sonapur", "countryside", "peaceful"],
    neighbourhood: { title: "Sonapur, the edge of the valley", text: "Where the plains meet the Karbi foothills, Sonapur keeps a village's tempo. Tea rows, orchards, and the occasional hornbill. The city's pulse arrives only as a faint hum, an hour away by road.", sounds: "Hornbills, bicycle bells, rain on tea leaves", walk: "Airport 55 min · Beltola 45 min · Foothills trails at the gate" },
  },
]

export const collections = [
  { title: "Where the River Leads", note: "Houses that keep one eye on the Brahmaputra.", slugs: ["luit-terrace", "nilachal-terrace", "uzanbazar-verandah"] },
  { title: "Green & Quiet", note: "Gardens, canopy and the sound of rain.", slugs: ["rongali-house", "sonapur-tea-bungalow", "nilachal-terrace"] },
  { title: "The City, Considered", note: "Alive on the outside. Calm within.", slugs: ["ganeshguri-loft", "uzanbazar-verandah", "luit-terrace"] },
]

export const bySlug = (s: string) => properties.find((p) => p.slug === s)
