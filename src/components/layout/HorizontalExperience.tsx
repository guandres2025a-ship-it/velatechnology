"use client";

import { useEffect, useRef, type ReactNode } from "react";

type HorizontalExperienceProps = {
  navigation: ReactNode;
  footer: ReactNode;
  children: ReactNode;
};

export default function HorizontalExperience({
  navigation,
  footer,
  children,
}: HorizontalExperienceProps) {
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.shiftKey || event.deltaX !== 0) return;
      if ((event.target as HTMLElement | null)?.closest("[data-native-scroll]")) return;

      event.preventDefault();
      const unit = event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? viewport.clientWidth : 1;
      viewport.scrollBy({ left: event.deltaY * unit, behavior: "auto" });
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if ((event.target as HTMLElement | null)?.closest("a,button,input,textarea,select,[contenteditable='true']")) return;

      const page = viewport.clientWidth;
      const directions: Record<string, number> = {
        ArrowRight: 1,
        ArrowDown: 1,
        PageDown: 1,
        " ": 1,
        ArrowLeft: -1,
        ArrowUp: -1,
        PageUp: -1,
      };

      if (event.key === "Home") {
        event.preventDefault();
        viewport.scrollTo({ left: 0, behavior: "smooth" });
      } else if (event.key === "End") {
        event.preventDefault();
        viewport.scrollTo({ left: viewport.scrollWidth, behavior: "smooth" });
      } else if (directions[event.key]) {
        event.preventDefault();
        viewport.scrollBy({ left: page * directions[event.key], behavior: "smooth" });
      }
    };

    viewport.addEventListener("wheel", handleWheel, { passive: false });
    viewport.addEventListener("keydown", handleKeyDown);
    return () => {
      viewport.removeEventListener("wheel", handleWheel);
      viewport.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="horizontal-experience">
      <div className="horizontal-navigation">{navigation}</div>
      <div
        ref={viewportRef}
        className="horizontal-viewport"
        role="region"
        aria-label="Recorrido horizontal por VELA"
        tabIndex={0}
      >
        <div className="horizontal-track">
          {children}
          {footer}
        </div>
      </div>
    </div>
  );
}
