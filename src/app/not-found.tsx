import { getLanguage } from "@/lib/language-server";
import { translator } from "@/data/translations";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default async function NotFound() {
  const t = translator(await getLanguage());
  return (
    <main id="main" className="not-found">
      <span className="mono">{t("404 / A MISSING CONNECTION")}</span>
      <h1>{t("Lost in the code?")}</h1>
      <p>
        {t("This page couldn\u2019t be found.")}
        <br />
        {t("There\u2019s still plenty to explore.")}
      </p>
      <Link href="/" className="text-link">
        {t("Back to the portfolio")}
        <span>
          <ArrowUpRight size={20} />
        </span>
      </Link>
    </main>
  );
}
