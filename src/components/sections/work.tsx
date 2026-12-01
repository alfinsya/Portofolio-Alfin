import type { Language } from "@/lib/language";
import { translator } from "@/data/translations";
import type { Project } from "@/data/portfolio";
import { WorkGallery } from "@/components/work-gallery";
import { SectionHeading } from "./section-heading";

export function Work({
  language = "en",
  projects,
}: {
  language?: Language;
  projects: Project[];
}) {
  const t = translator(language);
  return (
    <section id="work" className="work-section section-shell">
      <SectionHeading
        number="01"
        label={t("SELECTED WORK")}
        lines={[
          t("Built, explored,"),
          <span className="mint-heading" key="improved">
            {t("and improved.")}
          </span>,
        ]}
        note={`${String(projects.filter((project) => project.featured).length).padStart(2, "0")} ${t("FEATURED PROJECTS / EXPLORE THE PROCESS")}`}
      />
      <WorkGallery projects={projects} />
      <p className="work-footnote mono">
        <span>↳</span>{" "}
        {t(
          "INTERACTIVE CONCEPT STUDIES. SAMPLE VALUES ARE ILLUSTRATIVE, NOT PROJECT RESULTS.",
        )}
      </p>
    </section>
  );
}
