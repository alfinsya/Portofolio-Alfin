"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "./language-provider";
import { useAutoRail } from "@/hooks/use-auto-rail";

export function MobileRailControls({ targetId, label, hint }: { targetId: string; label: string; hint: string }) {
  const { t } = useLanguage();
  useAutoRail(targetId, targetId === "expertise-rail" ? "expertise" : "credential-panel");
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const rail = document.getElementById(targetId);
    if (!rail) return;
    const update = () => setEdges({
      start: rail.scrollLeft <= 2,
      end: rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2,
    });
    const observer = new ResizeObserver(update);
    observer.observe(rail);
    rail.addEventListener("scroll", update, { passive: true });
    update();
    return () => { observer.disconnect(); rail.removeEventListener("scroll", update); };
  }, [targetId]);

  function move(direction: number) {
    const rail = document.getElementById(targetId);
    const card = rail?.firstElementChild;
    if (!rail || !card) return;
    const step = card.getBoundingClientRect().width + (parseFloat(getComputedStyle(rail).columnGap) || 0);
    rail.scrollTo({ left: (Math.round(rail.scrollLeft / step) + direction) * step, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <div className="mobile-rail-toolbar">
      <p className="mono">{t(hint)}</p>
      <div className="project-rail-buttons">
        <button type="button" aria-controls={targetId} aria-label={`${t("Previous items")} — ${t(label)}`} disabled={edges.start} onClick={() => move(-1)}><ArrowLeft size={20} /></button>
        <button type="button" aria-controls={targetId} aria-label={`${t("Next items")} — ${t(label)}`} disabled={edges.end} onClick={() => move(1)}><ArrowRight size={20} /></button>
      </div>
    </div>
  );
}
