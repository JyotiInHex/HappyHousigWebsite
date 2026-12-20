import type { Property } from "../types/property";

const STORAGE_KEY = "happy-housing:saved-properties";
export const SAVED_PROPERTIES_EVENT = "happy-housing:saved-properties-change";

export function getSavedPropertySlugs(): string[] {
  if (typeof window === "undefined") return [];

  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(value)
      ? value.filter((slug): slug is string => typeof slug === "string")
      : [];
  } catch {
    return [];
  }
}

export function isPropertySaved(slug: string): boolean {
  return getSavedPropertySlugs().includes(slug);
}

export function toggleSavedProperty(slug: string): string[] {
  const current = getSavedPropertySlugs();
  const next = current.includes(slug)
    ? current.filter((item) => item !== slug)
    : [...current, slug];

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(SAVED_PROPERTIES_EVENT, { detail: next }));
  } catch {
    // Keep the current UI usable when browser storage is unavailable.
  }

  return next;
}

export function getPropertyPriceInCrores(property: Property): number {
  const match = property.price.match(/[\d.]+/);
  return match ? Number(match[0]) : 0;
}

export function getPropertyYear(property: Property): number {
  const years = property.year.match(/\d{4}/g);
  return years?.length ? Number(years[years.length - 1]) : 0;
}
