import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Home, BarChart2, LineChart, Settings, Menu, X } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        { path: '/', label: 'Home', icon: <Home size={18} /> },
        { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
        { path: '/insights', label: 'Insights', icon: <BarChart2 size={18} /> },
        { path: '/prediction', label: 'Prediction', icon: <LineChart size={18} /> },
        { path: '/admin', label: 'Admin', icon: <Settings size={18} /> },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="navbar" style={{ position: 'sticky', top: '1rem', zIndex: 1000 }}>
            <div className="container">
                <div className="glass px-6 py-3 flex justify-between items-center" style={{ borderRadius: '50px' }}>
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 text-decoration-none">
                        <div style={{ background: 'var(--primary)', padding: '8px', borderRadius: '50%', display: 'flex' }}>
                            <img src="https://upload.wikimedia.org/wikipedia/en/c/cf/Aadhaar_Logo.svg" alt="Aadhaar" style={{ height: '20px', filter: 'brightness(0) invert(1)' }} />
                        </div>
                        <span style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--primary-dark)' }}>
                            Aadhaar<span style={{ color: 'var(--secondary)' }}>Intel</span>
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-2" style={{ display: 'none' }}>
                        {/* This class 'hidden' needs standard CSS or media query support. 
                           Adding inline style to force flex on desktop logic needed later or verify CSS. 
                           Actually, I'll rely on a simple media query in style prop or external CSS.
                           Let's stick to external class usage assuming layout handles it or specific styles here.
                        */}
                    </div>
                    {/* Re-implementing correctly with inline styles for safety given previous CSS context */}
                    <style>
                        {`
                        .nav-menu { display: flex; gap: 0.5rem; }
                        .mobile-toggle { display: none; }
                        @media (max-width: 768px) {
                            .nav-menu { display: none; }
                            .mobile-toggle { display: block; }
                        }
                        `}
                    </style>

                    <div className="nav-menu items-center">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`btn ${isActive(item.path) ? 'btn-primary' : 'btn-ghost'}`}
                                style={{
                                    background: isActive(item.path) ? 'var(--primary)' : 'transparent',
                                    color: isActive(item.path) ? 'white' : 'var(--text-muted)',
                                    padding: '0.6rem 1.2rem',
                                    fontSize: '0.9rem',
                                    boxShadow: isActive(item.path) ? '0 4px 12px rgba(37,99,235,0.3)' : 'none'
                                }}
                            >
                                {item.icon}
                                <span>{item.label}</span>
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Toggle */}
                    <button className="mobile-toggle btn" onClick={() => setIsOpen(!isOpen)} style={{ background: 'transparent', padding: '0.5rem' }}>
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>

                {/* Mobile Menu Dropdown */}
                {isOpen && (
                    <div className="glass mt-2 p-4 flex flex-col gap-2 md:hidden animate-fade">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setIsOpen(false)}
                                className="btn justify-start"
                                style={{
                                    background: isActive(item.path) ? 'var(--primary)' : 'transparent',
                                    color: isActive(item.path) ? 'white' : 'var(--text-main)',
                                }}
                            >
                                {item.icon}
                                {item.label}
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
