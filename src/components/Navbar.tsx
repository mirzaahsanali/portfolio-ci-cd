import { useEffect, useRef, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import { navSections } from "@/data/portfolio-data";
import { useClickSound } from "@/hooks/use-click-sound";

const Navbar = () => {
  const { playTabSound } = useClickSound();
  const [activeId, setActiveId] = useState(navSections[0].id);
  const navRef = useRef<HTMLElement | null>(null);
  const activeRef = useRef<HTMLAnchorElement | null>(null);

  // Highlight the section that is currently in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );

    navSections.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  // Keep the active link visible when the menu scrolls sideways on mobile
  useEffect(() => {
    const nav = navRef.current;
    const link = activeRef.current;
    if (nav && link) {
      nav.scrollTo({
        left: link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2,
        behavior: "smooth",
      });
    }
  }, [activeId]);

  return (
    <nav
      ref={navRef}
      className="sticky top-4 z-40 bg-vcard-card border border-vcard-card-border rounded-vcard p-1 mb-6 overflow-x-auto flex items-center gap-1"
    >
      <ul className="flex gap-1 flex-1">
        {navSections.map(({ id, label }) => (
          <li key={id} className="flex-1 min-w-fit">
            <a
              ref={activeId === id ? activeRef : null}
              href={`#${id}`}
              onClick={playTabSound}
              className={`block w-full px-4 py-2.5 rounded-xl text-sm text-center font-medium transition-colors whitespace-nowrap ${
                activeId === id
                  ? "text-vcard-gold"
                  : "text-vcard-text-light hover:text-foreground"
              }`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      {/* Hide on small screens */}
      <div className="px-1 hidden lg:block">
        <ThemeToggle />
      </div>
    </nav>
  );
};

export default Navbar;
