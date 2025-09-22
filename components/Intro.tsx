
import React, { useState, useEffect } from 'react';

interface IntroProps {
  onComplete: () => void;
}

const Intro: React.FC<IntroProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [gradientStyle, setGradientStyle] = useState({});

  useEffect(() => {
    const variations = [
      { background: 'linear-gradient(45deg, #e0eafc, #cfdef3, #e0eafc)', glow: 'rgba(137, 207, 240, 0.4)' },
      { background: 'linear-gradient(90deg, #f3e7e9, #e3eeff, #f3e7e9)', glow: 'rgba(248, 200, 220, 0.4)' },
      { background: 'linear-gradient(135deg, #e6e9f0, #eef1f5, #e6e9f0)', glow: 'rgba(200, 162, 200, 0.4)' },
    ];
    const randomIndex = Math.floor(Math.random() * variations.length);
    const selectedVariation = variations[randomIndex];
    
    setGradientStyle({
        '--gradient-bg': selectedVariation.background,
        '--glow-color': selectedVariation.glow,
    } as React.CSSProperties);
    
    const timers = [
        setTimeout(() => setStep(1), 100),       // Name fade in
        setTimeout(() => setStep(2), 2500),      // Panels slide out
        setTimeout(() => onComplete(), 3200),    // Animation complete
    ];

    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="fixed inset-0 bg-light-bg dark:bg-dark-bg flex items-center justify-center z-50 overflow-hidden">
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-1000 ${
          step >= 2 ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <h1
          style={gradientStyle}
          className={`text-7xl md:text-9xl font-bold tracking-wider transition-all duration-1000 ease-in-out bg-clip-text text-transparent
            ${step >= 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
        >
          <span 
            className="animate-glow"
            style={{ 
                backgroundImage: 'var(--gradient-bg)', 
                textShadow: '0 0 20px var(--glow-color), 0 0 30px var(--glow-color)'
            }}
          >
            Mohamed
          </span>
        </h1>
      </div>

      <div
        className={`absolute top-0 left-0 h-full w-1/2 bg-light-card dark:bg-dark-card transition-transform duration-700 ease-in-out ${
          step >= 2 ? '-translate-x-full' : 'translate-x-0'
        }`}
      />
      <div
        className={`absolute top-0 right-0 h-full w-1/2 bg-light-card dark:bg-dark-card transition-transform duration-700 ease-in-out ${
          step >= 2 ? 'translate-x-full' : 'translate-x-0'
        }`}
      />
    </div>
  );
};

export default Intro;
