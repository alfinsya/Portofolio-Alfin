export type Language = "en" | "id";
export const languageCookie = "portfolio-language";
export function isLanguage(value: unknown): value is Language {
  return value === "en" || value === "id";
}
