import { properties, type Property } from "../data";

export type PropGPTResponse = {
  answer: string;
  matches: Property[];
  criteria: string[];
};

type SearchCriteria = {
  bedrooms?: number;
  maxPriceCrores?: number;
  minPriceCrores?: number;
  area?: string;
  kind?: string;
};

function parseCriteria(prompt: string): SearchCriteria {
  const normalized = prompt.toLowerCase();
  const criteria: SearchCriteria = {};

  const bedroomMatch = normalized.match(/(\d+)\s*(?:\+\s*)?[- ]?(?:bed(?:room)?s?|bhk)/);
  if (bedroomMatch) criteria.bedrooms = Number(bedroomMatch[1]);

  const budgetMatch = normalized.match(/(?:under|below|upto|up to|less than|max(?:imum)?(?: budget)?|within)\s*(?:₹\s*)?(\d+(?:\.\d+)?)\s*(cr|crore|crores|lakh|lakhs|l)?\b/);
  if (budgetMatch) {
    const amount = Number(budgetMatch[1]);
    criteria.maxPriceCrores = /lakh|\bl\b/.test(budgetMatch[2]) ? amount / 100 : amount;
  }

  const minimumMatch = normalized.match(/(?:above|over|more than|from)\s*(?:₹\s*)?(\d+(?:\.\d+)?)\s*(cr|crore|crores|lakh|lakhs|l)?\b/);
  if (minimumMatch) {
    const amount = Number(minimumMatch[1]);
    criteria.minPriceCrores = /lakh|\bl\b/.test(minimumMatch[2]) ? amount / 100 : amount;
  }

  const areas = [...new Set(properties.map((property) => property.area))];
  criteria.area = areas.find((area) => normalized.includes(area.toLowerCase()));

  const kinds = [...new Set(properties.map((property) => property.kind))];
  criteria.kind = kinds.find((kind) => normalized.includes(kind.toLowerCase()));

  return criteria;
}

function priceInCrores(property: Property): number {
  const amount = Number(property.price.replace(/[^\d.]/g, ""));
  return /lakh/i.test(property.price) ? amount / 100 : amount;
}

export function getPropGPTResponse(prompt: string): PropGPTResponse {
  const criteria = parseCriteria(prompt);
  const normalized = prompt.toLowerCase();
  const criteriaLabels: string[] = [];

  if (criteria.bedrooms) criteriaLabels.push(`${criteria.bedrooms}+ bedrooms`);
  if (criteria.maxPriceCrores !== undefined) criteriaLabels.push(`up to ₹${criteria.maxPriceCrores} Cr`);
  if (criteria.minPriceCrores !== undefined) criteriaLabels.push(`from ₹${criteria.minPriceCrores} Cr`);
  if (criteria.area) criteriaLabels.push(criteria.area);
  if (criteria.kind) criteriaLabels.push(criteria.kind);

  const hasStructuredCriteria = criteriaLabels.length > 0;
  const matches = properties.filter((property) => {
    const price = priceInCrores(property);
    const text = [
      property.name,
      property.area,
      property.kind,
      property.place,
      property.line,
      property.story,
      ...property.features,
      ...property.keywords,
    ].join(" ").toLowerCase();

    return (
      (!criteria.bedrooms || property.beds >= criteria.bedrooms) &&
      (criteria.maxPriceCrores === undefined || price <= criteria.maxPriceCrores) &&
      (criteria.minPriceCrores === undefined || price >= criteria.minPriceCrores) &&
      (!criteria.area || property.area === criteria.area) &&
      (!criteria.kind || property.kind === criteria.kind) &&
      (hasStructuredCriteria || normalized.split(/\s+/).some((word) => word.length > 2 && text.includes(word)))
    );
  });

  let answer: string;
  if (matches.length) {
    answer = hasStructuredCriteria
      ? `I found ${matches.length} ${matches.length === 1 ? "home" : "homes"} matching ${criteriaLabels.join(", ")}. These are the closest matches in the current Happy Housing collection.`
      : `Here ${matches.length === 1 ? "is a home" : "are some homes"} related to “${prompt.trim()}” in the current collection.`;
  } else if (hasStructuredCriteria) {
    answer = `I couldn't find a home matching ${criteriaLabels.join(", ")} in the current collection. Try increasing the budget or relaxing one of the filters.`;
  } else {
    answer = "I can help explore the current collection. Try including a neighbourhood, bedroom count, property style or budget so I can narrow the homes down.";
  }

  return { answer, matches: matches.slice(0, 4), criteria: criteriaLabels };
}
