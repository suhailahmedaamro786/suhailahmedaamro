"use client";

import { useEffect, type ReactNode } from "react";

export default function ScrollMotion({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    // The page content is rendered inside the shared layout's main landmark.
    const targets = document.querySelectorAll<HTMLElement>(
      "#main-content > main section, #main-content > main article, footer .container-custom > div"
    );

    if (!("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("motion-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("motion-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -32px 0px" }
    );

    targets.forEach((target) => {
      target.classList.add("motion-reveal");
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, []);

  return <>{children}</>;
}
