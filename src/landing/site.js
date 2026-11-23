import { useEffect, useState } from "react";

export const APP_URL = "https://v2.cruisethech.chat/";
export const SUPPORT_EMAIL = "support@cruisechat.com";

/* Light/dark theme shared by every page; the choice is remembered across pages. */
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("cc-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch {
      /* storage unavailable */
    }
    return window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  });
  useEffect(() => {
    try {
      localStorage.setItem("cc-theme", theme);
    } catch {
      /* storage unavailable */
    }
    document.documentElement.style.colorScheme = theme;
    document.body.style.background = theme === "dark" ? "#0A0E17" : "#F5F6F7";
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}
