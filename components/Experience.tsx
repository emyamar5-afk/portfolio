
import React from 'react';
import Section from './Section';
import { ExperienceItem } from '../types';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const experienceData: ExperienceItem[] = [
    {
        date: "2021 - Present",
        title: "Senior Frontend Engineer",
        company: "Innovate Inc.",
        description: "Led the development of a new design system and spearheaded the migration to a micro-frontend architecture, improving developer velocity by 30%.",
        type: "work"
    },
    {
        date: "2018 - 2021",
        title: "Full-Stack Developer",
        company: "Tech Solutions Co.",
        description: "Developed and maintained features for a high-traffic SaaS platform, working across the stack with React, Node.js, and PostgreSQL.",
        type: "work"
    },
    {
        date: "2014 - 2018",
        title: "B.Sc. in Computer Science",
        company: "University of Technology",
        description: "Graduated with honors, focusing on human-computer interaction, distributed systems, and artificial intelligence.",
        type: "education"
    }
];

const BriefcaseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const AcademicCapIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path d="M12 14l9-5-9-5-9 5 9 5z" />
        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-5.998 12.078 12.078 0 01.665-6.479L12 14z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-5.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222 4 2.222V20" />
    </svg>
);


const TimelineItem: React.FC<{ item: ExperienceItem; index: number }> = ({ item, index }) => {
    const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
    const isLeft = index % 2 === 0;

    return (
        <div ref={ref} className="relative mb-8 flex justify-between items-center w-full">
            <div className={`hidden md:block w-5/12 ${isLeft ? 'order-1' : 'order-3'}`}></div>
            <div className="z-20 flex items-center order-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white transition-all duration-500 ${item.type === 'work' ? 'bg-accent-blue' : 'bg-accent-lilac'}`}>
                    {item.type === 'work' ? <BriefcaseIcon /> : <AcademicCapIcon />}
                </div>
            </div>
            <div className={`order-1 md:order-last w-full md:w-5/12 px-4 py-6 bg-light-card dark:bg-dark-card rounded-xl shadow-lg transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 transform-none' : (isLeft ? 'opacity-0 -translate-x-8' : 'opacity-0 translate-x-8')}`}>
                <p className="text-sm font-semibold text-neon-coral dark:text-neon-cyan mb-1">{item.date}</p>
                <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                <p className="text-md font-medium text-light-subtle dark:text-dark-subtle mb-3">{item.company}</p>
                <p className="text-sm text-light-subtle dark:text-dark-subtle leading-relaxed">{item.description}</p>
            </div>
        </div>
    );
};

const Experience: React.FC = () => {
    return (
        <Section
            id="experience"
            title="My Journey"
            subtitle="A timeline of my professional growth, key milestones, and educational background."
        >
            <div className="relative wrap overflow-hidden p-10 h-full">
                <div className="absolute border-2-2 border-dashed border-light-subtle/30 dark:border-dark-subtle/30 h-full border" style={{ left: '50%' }}></div>
                 {experienceData.map((item, index) => (
                    <TimelineItem key={index} item={item} index={index} />
                ))}
            </div>
        </Section>
    );
};

export default Experience;
