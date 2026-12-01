import type { Language } from "@/lib/language";
import { translator } from "@/data/translations";
import { Plus } from "lucide-react";
import { getExperiences } from "@/data/localized-content";
import { SectionHeading } from "./section-heading";

export function Experience({ language = "en" }: { language?: Language }) {
  const t = translator(language);
  const experiences = getExperiences(language);
  return (
    <section id="experience" className="experience-section section-shell">
      <div className="experience-layout">
        <SectionHeading
          number="04"
          label={t("EXPERIENCE")}
          lines={[
            t("Experience that"),
            <span className="muted-heading" key="way">
              {t("shapes how I build.")}
            </span>,
          ]}
          note={t("FROM TECHNICAL FOUNDATIONS TO DIGITAL PRODUCTS")}
        />
        <div className="experience-timeline">
          <div className="timeline-rail" aria-hidden="true">
            <span data-timeline-fill />
          </div>
          {experiences.map((entry, index) => (
            <details
              className="timeline-entry"
              key={`${entry.company}-${entry.period}`}
              data-reveal
              open={entry.current}
            >
              <summary>
                <span className="timeline-dot" />
                <span className="mono">
                  {t("CHAPTER")} {String(index + 1).padStart(2, "0")} /{" "}
                  {entry.period}
                </span>
                <strong>{entry.role}</strong>
                <span className="timeline-company">{entry.company}</span>
                <Plus size={22} />
              </summary>
              <div className="timeline-detail">
                <p>{entry.description}</p>
                {entry.current && (
                  <span className="mono">{t("CURRENT ROLE")}</span>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
