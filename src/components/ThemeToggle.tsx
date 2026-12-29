import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { useClickSound } from "@/hooks/use-click-sound";

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(true);
  const { playToggleSound } = useClickSound();

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "light") {
      document.documentElement.classList.add("light");
      setIsDark(false);
    }
  }, []);

  const toggle = () => {
    playToggleSound();
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.add("light");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <button
      onClick={toggle}
      className="w-9 h-9 rounded-xl bg-secondary border border-vcard-card-border flex items-center justify-center text-vcard-text-light hover:text-vcard-gold transition-colors"
      aria-label="Toggle theme"
    >
      {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
};

export default ThemeToggle;
