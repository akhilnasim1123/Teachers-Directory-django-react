import React, { useState } from 'react';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50">
            <Sidebar isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

            <div className={`md:pl-64 flex flex-col min-h-screen transition-all duration-300`}>
                <header className="md:hidden sticky top-0 z-20 bg-white border-b border-gray-200 px-4 h-16 flex items-center justify-between">
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                        EduDir
                    </span>
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="p-2 -mr-2 text-gray-500 hover:text-gray-700"
                    >
                        <span className="sr-only">Open sidebar</span>
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </header>

                <main className="flex-grow p-4 sm:p-6 lg:p-8">
                    {children}
                </main>

                <footer className="border-t border-gray-200 bg-white md:bg-transparent">
                    <div className="max-w-7xl mx-auto py-6 px-4 md:px-8">
                        <p className="text-center md:text-left text-sm text-gray-500">
                            &copy; 2025 EduDir. All rights reserved.
                        </p>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default Layout;
