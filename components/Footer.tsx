import React from 'react';
import { BeanIcon } from './Icons.tsx';

const Footer: React.FC = () => {
    return (
        <footer className="bg-brand-gray-dark">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 text-center">
                 <div className="flex justify-center items-center mb-6 text-brand-blue">
                    <BeanIcon className="w-8 h-8"/>
                    <span className="ml-2 text-xl font-bold text-white">BeanHealth</span>
                </div>
                <div className="flex justify-center space-x-6">
                    <a href="#" className="text-gray-400 hover:text-white">Twitter</a>
                    <a href="#" className="text-gray-400 hover:text-white">LinkedIn</a>
                    <a href="#" className="text-gray-400 hover:text-white">Facebook</a>
                </div>
                <div className="mt-8 flex justify-center space-x-6 text-sm text-gray-400">
                    <a href="#" className="hover:text-white">Terms</a>
                    <a href="#" className="hover:text-white">Privacy</a>
                </div>
                <p className="mt-8 text-center text-sm text-gray-500">
                    &copy; 2025 BeanHealth. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;