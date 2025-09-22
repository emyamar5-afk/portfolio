import React from 'react';
import Section from './Section';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const About: React.FC = () => {
    const { ref: imageRef, isVisible: imageIsVisible } = useScrollAnimation<HTMLDivElement>();
    const { ref: textRef, isVisible: textIsVisible } = useScrollAnimation<HTMLDivElement>();

    return (
        <Section
            id="about"
            title="About Me"
            subtitle="I'm a passionate Senior Frontend Engineer with a knack for building beautiful, functional, and user-centric web applications."
        >
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
                <div 
                    ref={imageRef}
                    className={`w-full md:w-1/3 transition-all duration-1000 ${imageIsVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
                >
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-accent-blue to-accent-lilac dark:from-neon-cyan dark:to-accent-pink rounded-lg blur-md opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                        <img 
                        src="/images/Gemini_Generated_Image_ydu7udydu7udydu7 (1).jpg"
                        alt="Mohamed " 
                        className="relative w-full rounded-lg shadow-xl"
/>
                        <div className="absolute -inset-1 bg-gradient-to-r from-accent-blue to-accent-lilac dark:from-neon-cyan dark:to-accent-pink rounded-lg blur-md opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                    </div>
                </div>
                <div 
                    ref={textRef}
                    className={`w-full md:w-2/3 text-lg text-light-subtle dark:text-dark-subtle space-y-4 transition-all duration-1000 delay-300 ${textIsVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
                >
                    <p>
                        Hello! I'm Mohamed, a creative technologist and developer based somewhere on Earth. With over a decade of experience in the industry, I specialize in turning complex problems into elegant, interactive digital experiences. My journey in web development is driven by a constant curiosity and a passion for learning new technologies.
                    </p>
                    <p>
                        I have a strong foundation in JavaScript, TypeScript, and modern frameworks like React and Next.js. I'm not just about writing code; I care deeply about the end-user experience, performance, and building scalable, maintainable systems. I thrive in collaborative environments and enjoy mentoring others.
                    </p>
                    <p>
                        When I'm not at my computer, you can find me exploring the outdoors, experimenting with new recipes, or diving into a good sci-fi novel.
                    </p>
                </div>
            </div>
        </Section>
    );
};

export default About;
