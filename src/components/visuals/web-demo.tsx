"use client";
import { useLanguage } from "@/components/language-provider";
import { useState, type CSSProperties } from "react";
import { ArrowUpRight, ChartNoAxesCombined, Layers3 } from "lucide-react";
import { activitySamples } from "@/data/demos";

const plot = activitySamples.map((sample, index) => [
  38 + index * 68,
  160 - sample.value * 1.5,
]);
const line = plot
  .map(([x, y], index) => `${index ? "L" : "M"}${x} ${y}`)
  .join(" ");

export function WebDemo() {
  const { t } = useLanguage();
  const [view, setView] = useState("activity");
  const [active, setActive] = useState(3);
  return (
    <div className="dashboard-demo">
      <div className="dashboard-top">
        <span className="demo-brand">
          <ChartNoAxesCombined size={16} />
          {t("PRODUCT EXPLORER")}
        </span>
        <span className="demo-window-dots" aria-hidden="true">
          •••
        </span>
      </div>
      <div className="dashboard-body">
        <div className="dashboard-rail" aria-hidden="true">
          <Layers3 size={17} />
          <span />
          <span />
          <span />
        </div>
        <div className="dashboard-content">
          <div className="dashboard-title">
            <div>
              <span className="mono">{t("BEHAVIOR, CONNECTED")}</span>
              <h4>{t("Product activity")}</h4>
            </div>
            <ArrowUpRight size={21} strokeWidth={1} />
          </div>
          <div
            className="demo-tab-group"
            role="group"
            aria-label={t("Web analytics preview")}
          >
            <button
              aria-pressed={view === "activity"}
              onClick={() => setView("activity")}
            >
              {t("Activity")}
            </button>
            <button
              aria-pressed={view === "journey"}
              onClick={() => setView("journey")}
            >
              {t("User journey")}
            </button>
          </div>
          <div className="activity-plot">
            {view === "activity" ? (
              <>
                <svg viewBox="0 0 484 190" fill="none" aria-hidden="true">
                  {[35, 85, 135, 185].map((y) => (
                    <path
                      key={y}
                      d={`M12 ${y}H474`}
                      className="demo-grid-line"
                    />
                  ))}
                  <path d={`${line}L446 185H38Z`} className="chart-area" />
                  <path
                    d={line}
                    className="chart-line"
                    pathLength="1"
                    data-chart-line
                  />
                  <path
                    d={`M${plot[active][0]} 14V185`}
                    className="chart-crosshair"
                  />
                  {plot.map(([x, y], i) => (
                    <circle
                      key={x}
                      cx={x}
                      cy={y}
                      r={i === active ? 5 : 2.5}
                      className={
                        i === active ? "chart-dot is-active" : "chart-dot"
                      }
                    />
                  ))}
                  <g
                    className="chart-tooltip"
                    transform={`translate(${Math.min(394, Math.max(12, plot[active][0] - 36))} ${Math.max(3, plot[active][1] - 36)})`}
                  >
                    <rect width="78" height="24" rx="2" />
                    <text x="9" y="16">
                      {t(activitySamples[active].day)} /{" "}
                      {activitySamples[active].value}
                    </text>
                  </g>
                </svg>
                <div
                  className="chart-day-controls"
                  role="group"
                  aria-label={t("Explore illustrative activity samples")}
                >
                  {activitySamples.map((sample, i) => (
                    <button
                      key={t(sample.day)}
                      style={{ "--day-index": i } as CSSProperties}
                      aria-pressed={active === i}
                      onPointerEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => setActive(i)}
                    >
                      {t(sample.day)}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <svg viewBox="0 0 484 220" fill="none" aria-hidden="true">
                <path
                  d="M55 110C150 110 140 45 242 45S347 110 430 110M55 110C150 110 140 175 242 175S347 110 430 110M55 110H430"
                  className="journey-flow"
                />
                {[
                  [55, 110],
                  [242, 45],
                  [242, 110],
                  [242, 175],
                  [430, 110],
                ].map(([x, y]) => (
                  <g key={`${x}-${y}`}>
                    <circle cx={x} cy={y} r="12" className="journey-node" />
                    <circle
                      cx={x}
                      cy={y}
                      r="3"
                      className="chart-dot is-active"
                    />
                  </g>
                ))}
                <text x="30" y="210">
                  {t("ENTRY")}
                </text>
                <text x="207" y="210">
                  {t("EXPLORE")}
                </text>
                <text x="405" y="210">
                  {t("RETURN")}
                </text>
              </svg>
            )}
          </div>
          <div className="demo-readout mono" aria-live="polite">
            {view === "activity" ? (
              <>
                <span>
                  {t(activitySamples[active].day).toUpperCase()} /{" "}
                  {t("SAMPLE ACTIVITY")}
                </span>
                <strong>
                  {activitySamples[active].value}
                  <small> {t("EXAMPLE EVENTS")}</small>
                </strong>
              </>
            ) : (
              <>
                <span>{t("ENTRY → EXPLORE → RETURN")}</span>
                <span>{t("CONCEPTUAL JOURNEY")}</span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
