"use client";

import type { ReactNode } from "react";
import { usePointerSurface } from "@/hooks/use-pointer-surface";

export function TiltSurface({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const pointer = usePointerSurface<HTMLDivElement>();
  return (
    <div className={`tilt-surface ${className}`} {...pointer}>
      {children}
    </div>
  );
}

export function Magnetic({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const pointer = usePointerSurface<HTMLSpanElement>();
  return (
    <span className={`magnetic ${className}`} {...pointer}>
      <span className="magnetic-inner">{children}</span>
    </span>
  );
}
