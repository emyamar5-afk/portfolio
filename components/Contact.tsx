
import React, { useState } from 'react';
import Section from './Section';
// Fix: Replaced SiTwitter with SiX as the icon is now under the new branding.
import { SiGithub, SiLinkedin, SiX } from 'react-icons/si';

const socialLinks = [
    { name: 'GitHub', icon: <SiGithub />, url: '#' },
    { name: 'LinkedIn', icon: <SiLinkedin />, url: '#' },
    // Fix: Updated name from 'Twitter' to 'X' and icon from SiTwitter to SiX.
    { name: 'X', icon: <SiX />, url: '#' },
];

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission logic here
        alert('Form submitted! (This is a demo)');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <Section
            id="contact"
            title="Let's Connect"
            subtitle="Have a project in mind, a question, or just want to say hi? Feel free to reach out. I'm always open to new opportunities and collaborations."
        >
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12 bg-light-card dark:bg-dark-card p-8 rounded-2xl shadow-xl border border-white/10">
                <div className="w-full md:w-1/2">
                    <h3 className="text-2xl font-bold mb-6">Send me a message</h3>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="sr-only">Name</label>
                            <input type="text" name="name" id="name" placeholder="Your Name" required value={formData.name} onChange={handleChange}
                                className="w-full px-4 py-3 bg-light-bg dark:bg-dark-bg rounded-lg border-2 border-transparent focus:border-neon-cyan focus:outline-none focus:ring-2 focus:ring-neon-cyan/50 transition-all duration-300" />
                        </div>
                        <div>
                            <label htmlFor="email" className="sr-only">Email</label>
                            <input type="email" name="email" id="email" placeholder="Your Email" required value={formData.email} onChange={handleChange}
                                className="w-full px-4 py-3 bg-light-bg dark:bg-dark-bg rounded-lg border-2 border-transparent focus:border-neon-cyan focus:outline-none focus:ring-2 focus:ring-neon-cyan/50 transition-all duration-300" />
                        </div>
                        <div>
                            <label htmlFor="message" className="sr-only">Message</label>
                            <textarea name="message" id="message" rows={4} placeholder="Your Message" required value={formData.message} onChange={handleChange}
                                className="w-full px-4 py-3 bg-light-bg dark:bg-dark-bg rounded-lg border-2 border-transparent focus:border-neon-cyan focus:outline-none focus:ring-2 focus:ring-neon-cyan/50 transition-all duration-300"></textarea>
                        </div>
                        <button type="submit"
                            className="w-full px-8 py-3 text-lg font-semibold rounded-lg bg-light-text text-light-bg dark:bg-dark-text dark:text-dark-bg
                            hover:bg-opacity-90 dark:hover:bg-opacity-90 transform transition-all duration-300 shadow-lg hover:shadow-neon-coral/50 dark:hover:shadow-neon-cyan/50">
                            Send Message
                        </button>
                    </form>
                </div>
                <div className="w-full md:w-1/2">
                     <h3 className="text-2xl font-bold mb-6">Find me on</h3>
                     <div className="space-y-4">
                        {socialLinks.map(link => (
                            <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer"
                                className="flex items-center p-4 bg-light-bg dark:bg-dark-bg rounded-lg group hover:bg-light-text/5 dark:hover:bg-dark-text/5 transition-all duration-300">
                                <div className="text-2xl text-neon-coral dark:text-neon-cyan mr-4 group-hover:scale-110 transition-transform">{link.icon}</div>
                                <div>
                                    <p className="font-semibold text-lg">{link.name}</p>
                                    <p className="text-sm text-light-subtle dark:text-dark-subtle">Connect with me</p>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default Contact;