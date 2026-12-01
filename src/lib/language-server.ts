import "server-only";
import { cookies } from "next/headers";
import { isLanguage, languageCookie, type Language } from "./language";

export async function getLanguage(): Promise<Language> {
  const value = (await cookies()).get(languageCookie)?.value;
  return isLanguage(value) ? value : "en";
}
