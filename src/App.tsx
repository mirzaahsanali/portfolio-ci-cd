import { useState } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Loader from "@/components/Loader";
import ScrollToTop from "@/components/ScrollToTop";
import Index from "./pages/Index.tsx";

const App = () => {
  const [showLoader, setShowLoader] = useState(true);
  const [startFade, setStartFade] = useState(false);

  const handleLoadingComplete = () => {
    setShowLoader(false);
  };

  const handleStartFade = () => {
    setStartFade(true);
  };

  return (
    <TooltipProvider>
      <ScrollToTop />
      <Toaster />
      <Sonner />
      {showLoader && (
        <Loader
          onLoadingComplete={handleLoadingComplete}
          onStartFade={handleStartFade}
        />
      )}
      <div className={`website-content ${startFade ? "visible" : ""}`}>
        <Index />
      </div>
    </TooltipProvider>
  );
};

export default App;
