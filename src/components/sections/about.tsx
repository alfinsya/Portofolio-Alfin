import type { Language } from "@/lib/language";
import { translator } from "@/data/translations";
import { ArrowUpRight } from "lucide-react";
import { getProfile } from "@/data/localized-content";
import { Portrait } from "@/components/portrait";
import { SectionHeading } from "./section-heading";

export function About({ language = "en" }: { language?: Language }) {
  const t = translator(language);
  const profile = getProfile(language);
  return (
    <section id="about" className="about-section section-shell">
      <div className="about-editorial">
        <div className="about-image-column">
          <div className="about-image" data-reveal>
            <Portrait language={language} />
          </div>
          <div className="about-image-note mono">
            <span>{t("A HUMAN PERSPECTIVE")}</span>
            <ArrowUpRight size={16} />
          </div>
        </div>
        <div className="about-content">
          <SectionHeading
            number="02"
            label={t("ABOUT ME")}
            lines={[
              t("Curious by nature."),
              <span className="muted-heading" key="clarity">
                {t("Practical by design.")}
              </span>,
            ]}
          />
          <p className="about-lead" data-word-reveal>
            {profile.aboutLead.split(" ").map((word, index) => (
              <span data-word key={index}>
                {word}{" "}
              </span>
            ))}
          </p>
          <div className="about-description" data-reveal>
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="about-interests mono" data-reveal>
            {profile.focus.map((focus) => (
              <li key={focus}>{focus.toUpperCase()}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
