import React from 'react';
import Section from './Section';
import { Skill } from '../types';
// Fix: Corrected icon import from SiAmazonaws to SiAmazon
import { SiReact, SiNodedotjs, SiTypescript, SiDocker, SiAmazon, SiPython, SiKubernetes, SiTerraform, SiJenkins, SiGit, SiFigma, SiTestinglibrary, SiHtml5, SiCss3, SiJavascript } from 'react-icons/si';

const skillsData: Skill[] = [
    { name: 'HTML5', level: 98, icon: <SiHtml5 className="w-12 h-12 text-orange-600"/>, description: "Crafting semantic and accessible web structures." },
    { name: 'CSS3', level: 95, icon: <SiCss3 className="w-12 h-12 text-blue-500"/>, description: "Styling modern, responsive layouts with Flexbox, Grid, and animations." },
    { name: 'JavaScript', level: 95, icon: <SiJavascript className="w-12 h-12 text-yellow-400"/>, description: "Building interactive and dynamic web experiences with ES6+." },
    { name: 'React', level: 95, icon: <SiReact className="w-12 h-12 text-blue-400"/>, description: "Building complex UIs with hooks, context, and performance optimization." },
    { name: 'TypeScript', level: 90, icon: <SiTypescript className="w-12 h-12 text-blue-600"/>, description: "Ensuring type safety and scalability in large codebases." },
    { name: 'Node.js', level: 85, icon: <SiNodedotjs className="w-12 h-12 text-green-500"/>, description: "Developing fast, scalable server-side applications and APIs." },
    { name: 'Python', level: 80, icon: <SiPython className="w-12 h-12 text-yellow-400"/>, description: "Scripting, data analysis, and backend development with Django/Flask." },
    { name: 'Docker', level: 88, icon: <SiDocker className="w-12 h-12 text-blue-500"/>, description: "Containerizing applications for consistent development and deployment." },
    // Fix: Used the corrected icon name SiAmazon
    { name: 'AWS', level: 75, icon: <SiAmazon className="w-12 h-12 text-orange-500"/>, description: "Leveraging cloud services for scalable and reliable infrastructure." },
    { name: 'Kubernetes', level: 70, icon: <SiKubernetes className="w-12 h-12 text-blue-700"/>, description: "Orchestrating containerized applications at scale." },
    { name: 'CI/CD', level: 90, icon: <SiJenkins className="w-12 h-12 text-gray-500"/>, description: "Automating build, test, and deployment pipelines with Jenkins/GitHub Actions." },
    { name: 'Testing', level: 85, icon: <SiTestinglibrary className="w-12 h-12 text-red-500"/>, description: "Writing robust unit, integration, and end-to-end tests." },
];

const otherSkills = [
    { name: 'Terraform', icon: <SiTerraform /> },
    { name: 'Git', icon: <SiGit /> },
    { name: 'Figma', icon: <SiFigma /> },
];


const SkillCard: React.FC<{ skill: Skill }> = ({ skill }) => (
    <div className="group [perspective:1000px] w-full h-48">
        <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
            {/* Front of the card */}
            <div className="absolute w-full h-full [backface-visibility:hidden] bg-light-card dark:bg-dark-card rounded-xl shadow-lg border border-white/10 flex flex-col items-center justify-center p-4">
                {skill.icon}
                <h3 className="text-xl font-semibold mt-4">{skill.name}</h3>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mt-2">
                    <div className="bg-gradient-to-r from-accent-blue to-accent-lilac h-2.5 rounded-full" style={{ width: `${skill.level}%` }}></div>
                </div>
            </div>
            {/* Back of the card */}
            <div className="absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-gradient-to-br from-accent-blue to-accent-lilac dark:from-neon-cyan dark:to-accent-pink rounded-xl shadow-lg p-4 flex items-center justify-center">
                <p className="text-center text-white font-medium">{skill.description}</p>
            </div>
        </div>
    </div>
);

const Skills: React.FC = () => {
    return (
        <Section
            id="skills"
            title="My Arsenal"
            subtitle="A collection of tools and technologies I use to bring ideas to life, from frontend finesse to backend brilliance."
        >
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-8">
                {skillsData.map((skill) => (
                    <SkillCard key={skill.name} skill={skill} />
                ))}
                 <div className="w-full h-48 bg-light-card dark:bg-dark-card rounded-xl shadow-lg border border-white/10 flex flex-col items-center justify-center p-4">
                    <h3 className="text-xl font-semibold mb-4">Also Proficient In</h3>
                    <div className="flex flex-wrap justify-center gap-4 text-3xl text-light-subtle dark:text-dark-subtle">
                        {otherSkills.map(skill => (
                            <div key={skill.name} className="flex flex-col items-center group">
                                {skill.icon}
                                <span className="text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity">{skill.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default Skills;