export type ContactPreferences = {
  viewingCall: boolean;
  viewingWhatsApp: boolean;
  propertyUpdates: boolean;
  updatedAt: string | null;
};

export const DEFAULT_CONTACT_PREFERENCES: ContactPreferences = {
  viewingCall: false,
  viewingWhatsApp: false,
  propertyUpdates: false,
  updatedAt: null,
};

const STORAGE_KEY = "happy-housing-contact-preferences";

export function readContactPreferences(): ContactPreferences {
  if (typeof window === "undefined") return DEFAULT_CONTACT_PREFERENCES;

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return DEFAULT_CONTACT_PREFERENCES;

    const value = JSON.parse(stored) as Partial<ContactPreferences>;
    return {
      viewingCall: value.viewingCall === true,
      viewingWhatsApp: value.viewingWhatsApp === true,
      propertyUpdates: value.propertyUpdates === true,
      updatedAt: typeof value.updatedAt === "string" ? value.updatedAt : null,
    };
  } catch {
    return DEFAULT_CONTACT_PREFERENCES;
  }
}

export function saveContactPreferences(
  preferences: Omit<ContactPreferences, "updatedAt">,
): ContactPreferences {
  const next: ContactPreferences = {
    ...preferences,
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Private browsing or browser storage restrictions may prevent persistence.
    }
  }

  return next;
}
