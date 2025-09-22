
import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
);

const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
);

const Header: React.FC = () => {
    const { theme, toggleTheme } = useTheme();
    const [isScrolled, setIsScrolled] = useState(false);
    const navLinks = ['About', 'Skills', 'Projects', 'Contact'];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'py-2 bg-light-card/80 dark:bg-dark-card/80 backdrop-blur-sm shadow-lg' : 'py-4 bg-transparent'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <div 
                    onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
                    className="text-2xl font-bold cursor-pointer bg-clip-text text-transparent bg-gradient-to-r from-accent-blue to-accent-lilac dark:from-neon-cyan dark:to-accent-pink"
                >
                    M
                </div>
                <nav className="hidden md:flex items-center space-x-8">
                    {navLinks.map(link => (
                        <button key={link} onClick={() => scrollToSection(link)} className="text-light-subtle dark:text-dark-subtle hover:text-light-text dark:hover:text-dark-text transition-colors duration-300 relative group">
                            {link}
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neon-coral group-hover:w-full transition-all duration-300"></span>
                        </button>
                    ))}
                </nav>
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-full bg-light-bg dark:bg-dark-bg shadow-inner-sm transition-colors duration-300"
                    aria-label="Toggle theme"
                >
                    {theme === 'light' ? <MoonIcon /> : <SunIcon />}
                </button>
            </div>
        </header>
    );
};

export default Header;

