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
