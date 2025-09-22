
import React, { useState, useEffect } from 'react';
import Section from './Section';
import { Testimonial } from '../types';

const testimonialsData: Testimonial[] = [
    {
        quote: "Mohamed is a rare talent. His ability to bridge the gap between complex technical requirements and beautiful user-facing design is unparalleled. A true asset to any team.",
        author: "Jane Doe",
        role: "Product Manager, Innovate Inc."
    },
    {
        quote: "Working with Mohamed was a fantastic experience. He's a proactive problem-solver with an incredible work ethic and a deep understanding of modern web development.",
        author: "John Smith",
        role: "Lead Engineer, Tech Solutions Co."
    },
    {
        quote: "His attention to detail is impeccable. Mohamed consistently delivered high-quality, performant code and was always eager to mentor junior developers.",
        author: "Emily White",
        role: "Engineering Director"
    }
];

const Testimonials: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <Section
            id="testimonials"
            title="Kind Words"
            subtitle="What my colleagues and collaborators have to say about my work and impact."
        >
            <div className="relative max-w-3xl mx-auto h-64">
                {testimonialsData.map((testimonial, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-all duration-700 ease-in-out flex flex-col items-center justify-center text-center p-8 bg-light-card dark:bg-dark-card rounded-xl shadow-lg border border-white/10 ${
                            currentIndex === index ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                        }`}
                    >
                        <p className="text-lg italic text-light-subtle dark:text-dark-subtle mb-4">"{testimonial.quote}"</p>
                        <div className="font-bold text-light-text dark:text-dark-text">{testimonial.author}</div>
                        <div className="text-sm text-neon-coral dark:text-neon-cyan">{testimonial.role}</div>
                    </div>
                ))}
            </div>
            <div className="flex justify-center mt-8 space-x-2">
                {testimonialsData.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                            currentIndex === index ? 'bg-accent-blue dark:bg-neon-cyan' : 'bg-gray-300 dark:bg-gray-600'
                        }`}
                        aria-label={`Go to testimonial ${index + 1}`}
                    />
                ))}
            </div>
        </Section>
    );
};

export default Testimonials;
