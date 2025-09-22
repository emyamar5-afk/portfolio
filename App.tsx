
import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Intro from './components/Intro';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
    const [introCompleted, setIntroCompleted] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // Simulate asset loading
        const timer = setTimeout(() => setIsLoaded(true), 500);
        return () => clearTimeout(timer);
    }, []);

    const handleIntroComplete = () => {
        setTimeout(() => {
            setIntroCompleted(true);
        }, 500); // Small delay for smoother transition
    };

    if (!isLoaded) {
        return null; // Or a simple loading spinner
    }

    return (
        <ThemeProvider>
            <div className={`font-sans bg-light-bg text-light-text dark:bg-dark-bg dark:text-dark-text transition-colors duration-500 ease-in-out`}>
                {!introCompleted ? (
                    <Intro onComplete={handleIntroComplete} />
                ) : (
                    <>
                        <Header />
                        <main className="overflow-x-hidden">
                            <Hero />
                            <About />
                            <Skills />
                            <Projects />
                            <Experience />
                            <Testimonials />
                            <Contact />
                        </main>
                        <Footer />
                    </>
                )}
            </div>
        </ThemeProvider>
    );
};

export default App;
