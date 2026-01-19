import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen relative overflow-x-hidden">
            {/* Background Decor Elements */}
            <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-blue-600/10 rounded-full blur-[80px] -z-10 pointer-events-none"></div>
            <div className="fixed bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-pink-500/10 rounded-full blur-[80px] -z-10 pointer-events-none"></div>

            <Navbar />

            {/* Main content with proper top padding to prevent navbar overlap */}
            <main className="pt-navbar pb-16">
                {children}
            </main>

            <footer className="py-8 text-center text-sm text-text-muted border-t border-glass-border mt-auto glass mx-4 md:mx-8 mb-4 rounded-t-3xl">
                <p>© {new Date().getFullYear()} <span className="font-bold text-primary">UIDAI</span> - Aadhaar Demand Intelligence System</p>
                <p className="text-xs mt-2 opacity-60">System Version 1.2.0 • Powered by Agentic AI</p>
            </footer>
        </div>
    );
};

export default Layout;
