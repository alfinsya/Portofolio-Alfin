"use client";
import { useLanguage } from "@/components/language-provider";

import { useState } from "react";
import {
  ArrowRight,
  Braces,
  CircuitBoard,
  Cloud,
  Code2,
  FileText,
  GitBranch,
  Layers3,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Project, ProjectKind } from "@/data/portfolio";

const icons: Partial<Record<ProjectKind, LucideIcon>> = {
  software: Code2,
  media: Layers3,
  portal: FileText,
  nlp: Braces,
  ml: GitBranch,
  embedded: CircuitBoard,
  cloud: Cloud,
  tasks: Code2,
};

/** A conceptual process diagram, never a recreation of private product screens. */
export function ProcessDemo({ project }: { project: Project }) {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const Icon = icons[project.kind] ?? Code2;
  return (
    <div className={`process-demo process-${project.kind}`}>
      <div className="process-window-bar mono">
        <span>
          <i />
          <i />
          <i />
        </span>
        {t("PROCESS EXPLORER")}
      </div>
      <div className="process-canvas" aria-hidden="true">
        <span className="process-bracket">[</span>
        <div className="process-core">
          <Icon size={52} strokeWidth={1} />
          <span className="mono">{project.kind.toUpperCase()}</span>
        </div>
        <span className="process-bracket">]</span>
        <div className="process-grid-lines" />
      </div>
      <div
        className="process-stages"
        role="group"
        aria-label={`${t("Explore")} ${project.shortTitle} ${t("process")}`}
      >
        {project.approach.map((step, index) => (
          <button
            key={step.title}
            onClick={() => setActive(index)}
            aria-pressed={active === index}
          >
            <span className="mono">0{index + 1}</span>
            {step.title}
            <ArrowRight size={13} />
          </button>
        ))}
      </div>
      <p className="process-readout" aria-live="polite">
        {project.approach[active].description}
      </p>
    </div>
  );
}
