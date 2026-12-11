 "use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("framework-lab-theme");
    const isDark = savedTheme === "dark";

    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    setDark(isDark);
  }, []);

  function toggleTheme() {
    const nextDark = !dark;
    const nextTheme = nextDark ? "dark" : "light";

    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("framework-lab-theme", nextTheme);
    setDark(nextDark);
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={dark ? "Aktifkan tema terang" : "Aktifkan tema gelap"}
      title="Ganti tema"
    >
      <i className={`ti ${dark ? "ti-sun" : "ti-moon"}`} aria-hidden="true" />
      <span>{dark ? "Light mode" : "Dark mode"}</span>
    </button>
  );
}
