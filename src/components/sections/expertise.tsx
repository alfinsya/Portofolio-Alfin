import type { Language } from "@/lib/language";
import { translator } from "@/data/translations";
import {
  ChartNoAxesCombined,
  Database,
  Workflow,
  Terminal,
  Code2,
  Cloud,
  CircuitBoard,
} from "lucide-react";
import { getExpertise } from "@/data/localized-content";
import { TiltSurface } from "@/components/motion/surfaces";
import { SectionHeading } from "./section-heading";
import { MobileRailControls } from "@/components/mobile-rail-controls";

const icons = {
  code: Code2,
  workflow: Workflow,
  chart: ChartNoAxesCombined,
  database: Database,
  terminal: Terminal,
  cloud: Cloud,
  circuit: CircuitBoard,
};

export function Expertise({ language = "en" }: { language?: Language }) {
  const t = translator(language);
  const expertise = getExpertise(language);
  return (
    <section id="expertise" className="expertise-section section-shell">
      <SectionHeading
        number="03"
        label={t("EXPERTISE & TOOLKIT")}
        lines={[
          t("Tools I use to build,"),
          <span className="muted-heading" key="better">
            {t("explore, and improve.")}
          </span>,
        ]}
        note={t("CODE. DATA. SYSTEMS.")}
      />
      <p className="toolkit-hint">
        {t("Choose a field to explore its tools and approach.")}
      </p>
      <MobileRailControls targetId="expertise-rail" label="EXPERTISE & TOOLKIT" hint="Swipe to explore toolkits" />
      <div id="expertise-rail" className="expertise-bento" role="region" aria-label={t("EXPERTISE & TOOLKIT")} tabIndex={0}>
        {expertise.map((category, index) => {
          const Icon = icons[category.icon];
          return (
            <div
              className={`expertise-card expertise-card-${index}`}
              key={category.number}
            >
              <TiltSurface>
                <details className="skill-detail">
                  <summary>
                    <span className="skill-card-icon">
                      <Icon size={30} strokeWidth={1} />
                    </span>
                    <span className="expertise-index mono">
                      /{category.number}
                    </span>
                    <h3>{category.title}</h3>
                    <span className="toolkit-disclosure">
                      <span className="toolkit-count mono">
                        {category.skills.length} {t("tools")}
                      </span>
                      <span className="toolkit-action">
                        <span className="toolkit-open-label">
                          {t("View toolkit")}
                        </span>
                        <span className="toolkit-close-label">
                          {t("Hide toolkit")}
                        </span>
                        <span className="skill-toggle" aria-hidden="true">
                          +
                        </span>
                      </span>
                    </span>
                  </summary>
                  <div className="skill-content">
                    <p>{category.description}</p>
                    <ul className="skill-list">
                      {category.skills.map((skill) => (
                        <li key={skill}>
                          <span aria-hidden="true">↗</span>
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              </TiltSurface>
            </div>
          );
        })}
      </div>
    </section>
  );
}
