import { useEffect, useState } from "react";

export const APP_URL = "https://v2.cruisethech.chat/";
export const SUPPORT_EMAIL = "support@cruisethech.chat";

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Light/dark choice, remembered across visits and shared by every page. */
export function useStoredTheme() {
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("cruise-theme") === "dark";
    } catch {
      return false;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("cruise-theme", dark ? "dark" : "light");
    } catch {
      /* storage unavailable */
    }
  }, [dark]);
  return [dark, () => setDark((d) => !d)];
}

/* Adds .shown to every .reveal element as it scrolls into view. */
export function useReveal() {
  useEffect(() => {
    const blocks = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      blocks.forEach((el) => el.classList.add("shown"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("shown");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    blocks.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
