"use client";
import { useLanguage } from "@/components/language-provider";
import Image from "next/image";
import type { Project } from "@/data/portfolio";
import { useInView } from "@/hooks/use-in-view";
import { ProcessDemo } from "./process-demo";
import { WebDemo } from "./web-demo";
import { MonaDemo } from "./mona-demo";
import { WorkflowDemo } from "./workflow-demo";
import { SentimentDemo } from "./sentiment-demo";
import { useState } from "react";

export function ProjectVisual({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const { t, language } = useLanguage();
  const [imageIndex, setImageIndex] = useState(0);
  const images =
    project.screenshots ?? (project.screenshot ? [project.screenshot] : []);
  const { ref, visible } = useInView<HTMLDivElement>();
  return (
    <div
      className={`project-visual visual-${project.kind}`}
      ref={ref}
      data-visible={visible}
    >
      {project.screenshot ? (
        <>
          <Image
            src={images[imageIndex] ?? project.screenshot}
            alt={project.screenshotAlt}
            fill
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            sizes="(max-width:760px) 100vw,70vw"
            className="project-screenshot"
          />
          {images.length > 1 && (
            <div className="project-image-controls">
              <button type="button" aria-label={language === "id" ? "Gambar sebelumnya" : "Previous image"} disabled={imageIndex === 0} onClick={() => setImageIndex((index) => index - 1)}>‹</button>
              <span aria-live="polite">{imageIndex + 1} / {images.length}</span>
              <button type="button" aria-label={language === "id" ? "Gambar berikutnya" : "Next image"} disabled={imageIndex === images.length - 1} onClick={() => setImageIndex((index) => index + 1)}>›</button>
            </div>
          )}
        </>
      ) : (
        <>
          <div className="visual-eyebrow mono">
            <span>
              <i />
              {t("ILLUSTRATIVE DEMO")}
            </span>
            <span>
              {t("STUDY")} / {project.number}
            </span>
          </div>
          <div className="visual-demo">
            {project.kind === "web" ? (
              <WebDemo />
            ) : project.kind === "mona" ? (
              <MonaDemo />
            ) : project.kind === "ai" ? (
              <WorkflowDemo visible={visible} />
            ) : project.kind === "sentiment" ? (
              <SentimentDemo />
            ) : (
              <ProcessDemo project={project} />
            )}
          </div>
          <div className="visual-disclaimer mono">
            <span>{t("CONCEPT PREVIEW · NOT PROJECT RESULTS")}</span>
            <span>↗</span>
          </div>
        </>
      )}
    </div>
  );
}
