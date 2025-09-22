
import React, { forwardRef } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface SectionProps {
  id: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  className?: string;
}

const Section: React.FC<SectionProps> = ({ id, title, subtitle, children, className = '' }) => {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section 
      id={id} 
      ref={ref}
      className={`container mx-auto px-6 py-20 md:py-28 min-h-screen/2 ${className}`}
    >
      <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-blue to-accent-lilac dark:from-neon-cyan dark:to-accent-pink">{title}</span>
        </h2>
        <p className="text-lg text-light-subtle dark:text-dark-subtle text-center mb-12 max-w-2xl mx-auto">
          {subtitle}
        </p>
        {children}
      </div>
    </section>
  );
};

export default Section;

