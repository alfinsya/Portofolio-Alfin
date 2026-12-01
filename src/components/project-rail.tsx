"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "./language-provider";

export function ProjectRail({
  children,
  label,
  className = "",
}: {
  children: ReactNode;
  label: string;
  className?: string;
}) {
  const { t } = useLanguage();
  const rail = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    const update = () => {
      const start = element.scrollLeft <= 2;
      const end =
        element.scrollLeft + element.clientWidth >= element.scrollWidth - 2;
      setEdges((previous) =>
        previous.start === start && previous.end === end
          ? previous
          : { start, end },
      );
    };
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, []);

  function move(direction: number) {
    const element = rail.current;
    const card = element?.firstElementChild;
    if (!element || !card) return;
    const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
    element.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <div className="project-rail-group">
      <div className="project-rail-toolbar">
        <p className="mono">{t("Swipe or scroll sideways")}</p>
        <div className="project-rail-buttons">
          <button
            type="button"
            onClick={() => move(-1)}
            disabled={edges.start}
            aria-label={`${t("Previous projects")} — ${t(label)}`}
          >
            <ArrowLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            disabled={edges.end}
            aria-label={`${t("Next projects")} — ${t(label)}`}
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
      <div
        ref={rail}
        className={`project-rail ${className}`}
        role="region"
        aria-label={t(label)}
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowRight" ? 1 : -1);
          } else if (event.key === "Home" || event.key === "End") {
            event.preventDefault();
            const element = event.currentTarget;
            element.scrollTo({
              left: event.key === "Home" ? 0 : element.scrollWidth,
              behavior: "instant",
            });
          }
        }}
      >
        {children}
      </div>
    </div>
  );
}
