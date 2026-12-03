"use client";

import { useEffect } from "react";
import gsap from "gsap";

/** Advance visible scrollable rails only while the visitor is not interacting. */
export function useAutoRail(railId: string, scopeId: string) {
  useEffect(() => {
    const rail = document.getElementById(railId);
    const scope = document.getElementById(scopeId);
    if (!rail || !scope) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout> | undefined;
    let visible = false;
    let hovered = false;
    let held = false;
    let direction = 1;
    let animation: gsap.core.Tween | undefined;
    let originalSnap = "";

    const clear = () => { if (timer) clearTimeout(timer); timer = undefined; };
    const stopAnimation = () => {
      if (!animation) return;
      animation.kill();
      animation = undefined;
      rail.style.scrollSnapType = originalSnap;
    };
    const schedule = () => {
      clear();
      if (!visible || hovered || held || scope.matches(":focus-visible") || scope.querySelector(":focus-visible") || document.hidden || reducedMotion.matches) {
        stopAnimation();
        return;
      }
      if (animation) return;
      if (rail.scrollWidth <= rail.clientWidth + 2) return;
      timer = setTimeout(() => {
        const card = rail.firstElementChild;
        if (!card) return;
        const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
        const step = card.getBoundingClientRect().width + gap;
        if (!step) return;
        const max = rail.scrollWidth - rail.clientWidth;
        if (rail.scrollLeft >= max - 2) direction = -1;
        if (rail.scrollLeft <= 2) direction = 1;
        const target = Math.min(max, Math.max(0, (Math.round(rail.scrollLeft / step) + direction) * step));
        originalSnap = rail.style.scrollSnapType;
        rail.style.scrollSnapType = "none";
        animation = gsap.to(rail, {
          scrollLeft: target,
          duration: 1.2,
          ease: "power2.inOut",
          onComplete: () => {
            animation = undefined;
            rail.style.scrollSnapType = originalSnap;
            schedule();
          },
        });
      }, 3000);
    };
    const enter = (event: PointerEvent) => { if (event.pointerType === "mouse" || event.pointerType === "pen") { hovered = true; clear(); stopAnimation(); } };
    const leave = (event: PointerEvent) => { if (event.pointerType === "mouse" || event.pointerType === "pen") { hovered = false; schedule(); } };
    const down = () => { held = true; clear(); stopAnimation(); };
    const up = () => { held = false; schedule(); };
    const focusIn = () => schedule();
    const focusOut = () => { queueMicrotask(schedule); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }, { threshold: 0.1 });
    const resize = new ResizeObserver(schedule);
    observer.observe(rail);
    resize.observe(rail);
    scope.addEventListener("pointerenter", enter);
    scope.addEventListener("pointerleave", leave);
    scope.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    scope.addEventListener("focusin", focusIn);
    scope.addEventListener("focusout", focusOut);
    rail.addEventListener("scroll", schedule, { passive: true });
    document.addEventListener("visibilitychange", schedule);
    reducedMotion.addEventListener("change", schedule);
    return () => {
      clear(); stopAnimation(); observer.disconnect(); resize.disconnect();
      scope.removeEventListener("pointerenter", enter); scope.removeEventListener("pointerleave", leave);
      scope.removeEventListener("pointerdown", down); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up);
      scope.removeEventListener("focusin", focusIn); scope.removeEventListener("focusout", focusOut);
      rail.removeEventListener("scroll", schedule); document.removeEventListener("visibilitychange", schedule);
      reducedMotion.removeEventListener("change", schedule);
    };
  }, [railId, scopeId]);
}
