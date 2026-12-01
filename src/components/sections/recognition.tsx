import type { Language } from "@/lib/language";
import { translator } from "@/data/translations";
import { Credentials } from "@/components/credentials";
import { SectionHeading } from "./section-heading";

export function Recognition({ language = "en" }: { language?: Language }) {
  const t = translator(language);
  return (
    <section id="recognition" className="recognition-section section-shell">
      <SectionHeading
        number="05"
        label={t("RECOGNITION & LEARNING")}
        lines={[
          t("Always learning."),
          <span className="muted-heading" key="craft">
            {t("Always building.")}
          </span>,
        ]}
      />
      <Credentials />
    </section>
  );
}
