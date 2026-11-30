"use client";

import { useEffect, useRef } from "react";

type PortalRevealProps = { children: React.ReactNode };

export default function PortalReveal({ children }: PortalRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = Array.from(track.querySelectorAll<HTMLElement>(".portal-card"));
    if (reduceMotion || window.innerWidth <= 720) {
      cards.forEach((card) => card.classList.add("is-visible"));
      return;
    }

    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const maxShift = Math.max(0, track.scrollWidth - wrapper.clientWidth);
        const rect = wrapper.getBoundingClientRect();
        const travel = Math.max(1, wrapper.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, -rect.top / travel));
        track.style.transform = `translate3d(${-maxShift * progress}px,0,0)`;
        cards.forEach((card, index) => {
          if (progress > index * 0.12 || rect.top < window.innerHeight * 0.85) {
            card.classList.add("is-visible");
            card.style.setProperty("--portal-reveal-delay", `${index * 110}ms`);
          }
        });
      });
    };
    const setHeight = () => {
      wrapper.style.height = `${window.innerHeight + Math.max(0, track.scrollWidth - track.clientWidth)}px`;
      update();
    };
    setHeight();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", setHeight);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", setHeight);
    };
  }, []);

  return <div className="portal-scroll-wrapper" ref={wrapperRef}>
    <div className="portal-scroll-sticky">
      <div className="portal-grid portal-grid--horizontal" ref={trackRef}>{children}</div>
    </div>
  </div>;
}
