import { useState, useEffect } from 'react';
import './Loader.css';

const Loader = ({ onLoadingComplete, onStartFade }: { onLoadingComplete: () => void, onStartFade: () => void }) => {
  const [phase, setPhase] = useState<'name' | 'portfolio' | 'expanding' | 'done'>('name');
  const [fontLoaded, setFontLoaded] = useState(false);

  // 👇 wait for fonts
  useEffect(() => {
    document.fonts.ready.then(() => {
      setFontLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (!fontLoaded) return;

    if (phase === 'name') {
      const timer = setTimeout(() => {
        setPhase('portfolio');
      }, 3000);
      return () => clearTimeout(timer);
    } else if (phase === 'portfolio') {
      const timer = setTimeout(() => {
        setPhase('expanding');
      }, 2500);
      return () => clearTimeout(timer);
    } else if (phase === 'expanding') {
      // Trigger website fade-in 1 second before expansion ends (at the 500ms mark)
      const fadeTimer = setTimeout(() => {
        onStartFade();
      }, 500);

      const doneTimer = setTimeout(() => {
        setPhase('done');
        onLoadingComplete();
      }, 1500);

      return () => {
        clearTimeout(fadeTimer);
        clearTimeout(doneTimer);
      };
    }
  }, [phase, fontLoaded, onLoadingComplete, onStartFade]);

  // 🚫 don't render text until font is loaded
  if (!fontLoaded) {
    return <div className="loader-container" />;
  }

  return (
    <div className={`loader-container ${phase}`}>
      {phase === 'name' && (
        <div className="loader-text name-fade">
          Mirza Ahsan Ali
        </div>
      )}
      {(phase === 'portfolio' || phase === 'expanding') && (
        <div className="loader-text portfolio-wrapper">
          <span className="letter-p">P</span>
          <span className="letter-o">o</span>
          <span className="letter-rest">rtfolio</span>
        </div>
      )}
    </div>
  );
};

export default Loader;