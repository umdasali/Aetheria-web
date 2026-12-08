"use client";
import type { ReactNode, MouseEvent } from "react";

export function Spotlight({ children, className, glow }: { children: ReactNode; className?: string; glow?: string }) {
  function onMove(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }
  return (
    <div onMouseMove={onMove} className={`spotlight relative overflow-hidden ${className ?? ""}`} style={glow ? ({ ["--glow" as string]: glow } as React.CSSProperties) : undefined}>
      {children}
    </div>
  );
}
