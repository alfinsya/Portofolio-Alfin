"use client";
import { useLanguage } from "@/components/language-provider";
import { useEffect, useState } from "react";
import { ArrowRight, Pause, Play, Workflow } from "lucide-react";
import { workflowStages } from "@/data/demos";

export function WorkflowDemo({ visible }: { visible: boolean }) {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing || !visible) return;
    const timer = setInterval(() => {
      if (!document.hidden)
        setActive((value) => (value + 1) % workflowStages.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [playing, visible]);
  return (
    <div className="workflow-demo">
      <div className="workflow-top">
        <span className="demo-brand">
          <Workflow size={16} />
          AI INSIGHT BUILDER
        </span>
        <button
          className="workflow-play"
          onClick={() => setPlaying((value) => !value)}
          aria-label={playing ? t("Pause workflow") : t("Play workflow")}
        >
          {playing ? <Pause size={14} /> : <Play size={14} />}
          <span>{playing ? t("Pause") : t("Play")}</span>
        </button>
      </div>
      <p className="prototype-note mono">
        {t("INTERNAL PROTOTYPE · LOCAL DEVELOPMENT")}
      </p>
      <p className="workflow-headline">
        {t("A question.")}
        <br />
        <em>{t("A way forward.")}</em>
      </p>
      <div
        className="workflow-steps"
        role="group"
        aria-label={t("Explore the analytical workflow")}
      >
        <span className="workflow-track" aria-hidden="true">
          <span
            style={{
              transform: `scaleX(${active / (workflowStages.length - 1)})`,
            }}
          />
        </span>
        {workflowStages.map((stage, i) => (
          <button
            key={t(stage.title)}
            onClick={() => {
              setActive(i);
              setPlaying(false);
            }}
            onFocus={() => setActive(i)}
            aria-pressed={active === i}
          >
            <span
              className={`workflow-step-number ${i <= active ? "is-complete" : ""}`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>{t(stage.title)}</span>
          </button>
        ))}
      </div>
      <div
        className="workflow-description"
        aria-live={playing ? "off" : "polite"}
      >
        <div>
          <span className="mono">
            {t("STEP")} {String(active + 1).padStart(2, "0")} /{" "}
            {t(workflowStages[active].title).toUpperCase()}
          </span>
          <p>{t(workflowStages[active].description)}</p>
        </div>
        <ArrowRight size={22} strokeWidth={1} />
      </div>
    </div>
  );
}
