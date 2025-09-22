
import React, { useState, useEffect } from 'react';

const Hero: React.FC = () => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            setMousePos({ x: event.clientX, y: event.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const parallaxFactor = 20;
    const parallaxStyle = (layer: number) => ({
        transform: `translateX(${(mousePos.x / window.innerWidth - 0.5) * parallaxFactor * layer}px) translateY(${(mousePos.y / window.innerHeight - 0.5) * parallaxFactor * layer}px)`,
    });
    
    const scrollToContact = () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="hero" className="relative flex items-center justify-center min-h-screen bg-light-bg dark:bg-dark-bg overflow-hidden animate-fade-in">
            <div 
                className="absolute inset-0 bg-gradient-to-br from-accent-blue/10 via-transparent to-accent-pink/10 dark:from-neon-cyan/10 dark:via-transparent dark:to-accent-lilac/10 transition-transform duration-300 ease-out" 
                style={parallaxStyle(1)}
            ></div>
            <div 
                className="absolute inset-20 rounded-full bg-accent-mint/5 dark:bg-accent-lilac/5 blur-3xl transition-transform duration-300 ease-out" 
                style={parallaxStyle(-2)}
            ></div>
            
            <div className="text-center z-10 px-4">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-light-text to-light-subtle dark:from-dark-text dark:to-dark-subtle">
                        Mohamed
                    </span>
                </h1>
                <p className="text-xl md:text-2xl text-light-subtle dark:text-dark-subtle mb-8 animate-slide-up" style={{ animationDelay: '0.4s' }}>
                    Senior Frontend Engineer & Creative Technologist
                </p>
                <button 
                    onClick={scrollToContact}
                    className="px-8 py-3 text-lg font-semibold rounded-full bg-light-text text-light-bg dark:bg-dark-text dark:text-dark-bg
                    hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-neon-coral/50 dark:hover:shadow-neon-cyan/50 animate-slide-up"
                    style={{ animationDelay: '0.6s' }}
                >
                    Get In Touch
                </button>
            </div>
        </section>
    );
};

export default Hero;
