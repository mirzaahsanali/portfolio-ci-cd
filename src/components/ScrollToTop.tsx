import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useClickSound } from "@/hooks/use-click-sound";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const isMobile = useIsMobile();
  const { playClickSound } = useClickSound();

  useEffect(() => {
    const toggleVisibility = () => {
      const offset = isMobile ? 300 : 120;
      // Show button when page is scrolled more than the calculated offset
      if (window.pageYOffset > offset) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, [isMobile]);

  const scrollToTop = () => {
    playClickSound();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 z-50 p-3 rounded-md bg-vcard-gold text-vcard-bg shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 ${
        isVisible 
          ? "animate-scroll-in opacity-100" 
          : "animate-scroll-out opacity-0 pointer-events-none"
      }`}
      aria-label="Scroll to top"
    >
      <ArrowUp className="w-6 h-6" />
    </button>
  );
};

export default ScrollToTop;
