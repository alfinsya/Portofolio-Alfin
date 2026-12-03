"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "./language-provider";
import { useAutoRail } from "@/hooks/use-auto-rail";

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
  const railId = useId();
  const scopeId = `${railId}-group`;
  useAutoRail(railId, scopeId);
  const [position, setPosition] = useState({ index: 0, visible: 1, total: 0, end: true });
  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    const update = () => {
      const card = element.firstElementChild as HTMLElement | null;
      if (!card) return;
      const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
      const step = card.getBoundingClientRect().width + gap;
      const visible = Math.max(1, Math.round((element.clientWidth + gap) / step));
      const total = element.children.length;
      const index = Math.max(0, Math.min(total - visible, Math.round(element.scrollLeft / step)));
      const end =
        element.scrollLeft + element.clientWidth >= element.scrollWidth - 2;
      setPosition((previous) =>
        previous.index === index && previous.visible === visible && previous.total === total && previous.end === end
          ? previous
          : { index, visible, total, end },
      );
    };
    const observer = new ResizeObserver(() => {
      const card = element.firstElementChild as HTMLElement | null;
      if (card) {
        const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
        const step = card.getBoundingClientRect().width + gap;
        element.scrollTo({ left: Math.round(element.scrollLeft / step) * step, behavior: "instant" });
      }
      update();
    });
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
    const step = card.getBoundingClientRect().width + gap;
    element.scrollTo({
      left: (Math.round(element.scrollLeft / step) + direction) * step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <div id={scopeId} className="project-rail-group">
      <div className="project-rail-toolbar">
        <p className="mono">{t("Swipe or scroll sideways")} <span aria-hidden="true"> / {position.total ? position.index + 1 : 0}–{Math.min(position.index + position.visible, position.total)} / {position.total}</span></p>
        <div className="project-rail-buttons">
          <button
            type="button"
            onClick={() => move(-1)}
            disabled={position.index === 0}
            aria-label={`${t("Previous projects")} — ${t(label)}`}
          >
            <ArrowLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            disabled={position.end}
            aria-label={`${t("Next projects")} — ${t(label)}`}
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
      <div
        ref={rail}
        id={railId}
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
