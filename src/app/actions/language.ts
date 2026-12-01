"use server";

import { cookies } from "next/headers";
import { isLanguage, languageCookie, type Language } from "@/lib/language";

export async function changeLanguage(language: Language) {
  if (!isLanguage(language)) throw new Error("Unsupported language");
  (await cookies()).set(languageCookie, language, {
    path: "/",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
  });
}
