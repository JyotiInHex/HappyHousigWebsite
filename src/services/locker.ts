export const DOCUMENT_CATEGORIES = [
  "Identity",
  "Property papers",
  "Agreements",
  "Financial",
  "Other",
] as const;

export type DocumentCategory = (typeof DOCUMENT_CATEGORIES)[number];

export type LockerDocument = {
  id: string;
  name: string;
  category: DocumentCategory;
  mimeType: string;
  size: number;
  addedAt: string;
};

export function createDocumentRecord(
  file: File,
  category: DocumentCategory,
): LockerDocument {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    name: file.name,
    category,
    mimeType: file.type || "Unknown file type",
    size: file.size,
    addedAt: new Date().toISOString(),
  };
}
