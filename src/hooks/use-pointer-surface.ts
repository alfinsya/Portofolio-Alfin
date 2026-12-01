"use client";

import { useEffect, useRef, type PointerEvent } from "react";

/** Writes normalized coordinates once per frame; pointer motion never rerenders React. */
export function usePointerSurface<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const frame = useRef<number>(0);
  const enabled = useRef(false);

  useEffect(() => {
    const media = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const update = () => {
      enabled.current = media.matches;
    };
    update();
    media.addEventListener("change", update);
    return () => {
      media.removeEventListener("change", update);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  function onPointerMove(event: PointerEvent<T>) {
    if (!enabled.current || event.pointerType !== "mouse" || !ref.current)
      return;
    const bounds = ref.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      ref.current?.style.setProperty("--pointer-x", x.toFixed(3));
      ref.current?.style.setProperty("--pointer-y", y.toFixed(3));
    });
  }

  function onPointerLeave() {
    cancelAnimationFrame(frame.current);
    ref.current?.style.setProperty("--pointer-x", "0");
    ref.current?.style.setProperty("--pointer-y", "0");
  }

  return { ref, onPointerMove, onPointerLeave };
}
