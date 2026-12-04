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

    let wheelAccumulator = 0;
    let wheelLocked = false;
    let wheelUnlockTimer: ReturnType<typeof setTimeout> | undefined;

    const scrollByPanel = (direction: number) => {
      const pageWidth = viewport.clientWidth;
      const currentPage = Math.round(viewport.scrollLeft / pageWidth);
      const lastPage = Math.max(0, Math.ceil(viewport.scrollWidth / pageWidth) - 1);
      const nextPage = Math.min(lastPage, Math.max(0, currentPage + direction));
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      viewport.scrollTo({
        left: nextPage * pageWidth,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    };

    const handleWheel = (event: WheelEvent) => {
      // Keep pinch-to-zoom, Shift+wheel, and native horizontal trackpad gestures.
      if (event.ctrlKey || event.shiftKey || event.deltaX !== 0 || event.deltaY === 0) return;
      if ((event.target as HTMLElement | null)?.closest("[data-native-scroll]")) return;

      event.preventDefault();
      if (wheelLocked) return;

      const unit = event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? viewport.clientHeight : 1;
      wheelAccumulator += event.deltaY * unit;

      if (Math.abs(wheelAccumulator) < 45) return;

      const direction = Math.sign(wheelAccumulator);
      wheelAccumulator = 0;
      wheelLocked = true;
      scrollByPanel(direction);

      if (wheelUnlockTimer) clearTimeout(wheelUnlockTimer);
      wheelUnlockTimer = setTimeout(() => {
        wheelLocked = false;
        wheelAccumulator = 0;
      }, 720);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if ((event.target as HTMLElement | null)?.closest("a,button,input,textarea,select,[contenteditable='true']")) return;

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
        scrollByPanel(directions[event.key]);
      }
    };

    viewport.addEventListener("wheel", handleWheel, { passive: false });
    viewport.addEventListener("keydown", handleKeyDown);
    return () => {
      viewport.removeEventListener("wheel", handleWheel);
      viewport.removeEventListener("keydown", handleKeyDown);
      if (wheelUnlockTimer) clearTimeout(wheelUnlockTimer);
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
