
import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-light-card dark:bg-dark-card py-6">
            <div className="container mx-auto px-6 text-center text-light-subtle dark:text-dark-subtle">
                <p>&copy; {new Date().getFullYear()} Mohamed. All rights reserved.</p>
                <p className="text-sm mt-1">Crafted with passion and React.</p>
            </div>
        </footer>
    );
};

export default Footer;
