"use client";
import { useLanguage } from "@/components/language-provider";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/** A secondary preview indicator; the native cursor remains available. */
export function PreviewCursor() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const cursor = ref.current;
        if (!cursor) return;
        const x = gsap.quickTo(cursor, "x", {
          duration: 0.25,
          ease: "power3.out",
        });
        const y = gsap.quickTo(cursor, "y", {
          duration: 0.25,
          ease: "power3.out",
        });
        const move = (event: PointerEvent) => {
          x(event.clientX + 16);
          y(event.clientY + 16);
          const target =
            event.target instanceof Element
              ? event.target.closest("[data-cursor='view']")
              : null;
          cursor.dataset.visible = target ? "true" : "false";
        };
        const hide = () => {
          cursor.dataset.visible = "false";
        };
        window.addEventListener("pointermove", move, { passive: true });
        document.addEventListener("pointerleave", hide);
        return () => {
          window.removeEventListener("pointermove", move);
          document.removeEventListener("pointerleave", hide);
          x.tween.kill();
          y.tween.kill();
          hide();
        };
      },
    );
    return () => media.revert();
  }, []);
  return (
    <div className="preview-cursor mono" ref={ref} aria-hidden="true">
      {t("VIEW")}
      <br />↗
    </div>
  );
}
