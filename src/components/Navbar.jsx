import React, { useState, useEffect } from 'react';
import { Flower2, MapPin, Package, Mail, Menu, X, ArrowRight, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Editable from './Editable';

const NAV_SECTIONS = ['hero', 'destinations', 'paquetes', 'contacto'];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const y = window.scrollY;
            setScrolled(y > 60);

            const scrollPosition = y + 120;
            for (let i = NAV_SECTIONS.length - 1; i >= 0; i--) {
                const id = NAV_SECTIONS[i];
                const el = document.getElementById(id);
                if (el && el.offsetTop <= scrollPosition) {
                    setActiveSection(id);
                    break;
                }
            }
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTo = (id) => {
        setIsOpen(false);
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const navItems = [
        { id: 'hero', label: 'Inicio', icon: null },
        { id: 'destinations', label: 'Destinos', icon: <MapPin className="w-4 h-4" /> },
        { id: 'paquetes', label: 'Paquetes', icon: <Package className="w-4 h-4" /> },
        { id: 'contacto', label: 'Contacto', icon: <Mail className="w-4 h-4" /> },
    ];

    return (
        <nav
            className={`fixed left-0 right-0 z-50 flex justify-between items-center px-8 md:px-16 transition-all duration-700 ease-out font-apple ${scrolled ? 'top-4' : 'top-6'
                }`}
        >
            {/* Logo Section */}
            <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => scrollTo('hero')}
            >
                <Flower2 className="w-6 h-6 text-white" strokeWidth={2} />
                <Editable
                    as="span"
                    contentKey="navbar_logo"
                    defaultText="Travel One"
                    className="text-xl font-semibold tracking-wide text-white"
                />
            </div>

            {/* Desktop Links - Dark Glass Pill */}
            <div className="hidden md:flex items-center gap-2 rounded-full px-2 py-2 bg-black/20 backdrop-blur-md border border-white/10">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        type="button"
                        onClick={() => scrollTo(item.id)}
                        className={`relative px-5 py-2 text-sm font-medium rounded-full transition-colors duration-300 flex items-center gap-2 z-10 
                            ${activeSection === item.id ? 'bg-white text-gray-900 shadow-sm' : 'text-white/90 hover:text-white hover:bg-white/10'}
                        `}
                    >
                        {item.icon && <span className={activeSection === item.id ? "text-gray-900" : "text-white/70"}>{item.icon}</span>}
                        <Editable as="span" contentKey={`navbar_${item.id}`} defaultText={item.label} />
                    </button>
                ))}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center">
                <button
                    type="button"
                    onClick={() => scrollTo('contacto')}
                    className="hidden md:flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-gray-900 bg-white hover:bg-gray-50 rounded-full transition-all duration-300 shadow-lg"
                >
                    <Editable as="span" contentKey="navbar_login" defaultText="Iniciar sesión" />
                    <User className="w-4 h-4" strokeWidth={2} />
                </button>
                <button
                    className="md:hidden p-2 text-white bg-black/20 backdrop-blur-md border border-white/10 rounded-full transition-colors active:scale-95"
                    onClick={() => setIsOpen(true)}
                    aria-label="Abrir menú"
                >
                    <Menu className="w-6 h-6" />
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="absolute top-0 left-0 right-0 bg-black/90 backdrop-blur-xl p-6 min-h-[50vh] z-50 rounded-b-3xl"
                    >
                        <div className="flex justify-between items-center mb-8">
                            <div className="flex items-center gap-2">
                                <Flower2 className="w-6 h-6 text-white" />
                                <span className="text-xl font-bold text-white">Travel One</span>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-2 text-white/70 hover:text-white bg-white/10 rounded-full"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <div className="flex flex-col gap-4">
                            {navItems.map(item => (
                                <button
                                    key={item.id}
                                    onClick={() => scrollTo(item.id)}
                                    className={`w-full text-left px-5 py-4 rounded-2xl text-lg font-medium transition-all duration-300 flex items-center gap-4
                                        ${activeSection === item.id ? 'bg-white text-black' : 'text-white hover:bg-white/10'}
                                    `}
                                >
                                    {item.icon}
                                    <Editable as="span" contentKey={`navbar_${item.id}`} defaultText={item.label} />
                                </button>
                            ))}
                            <button
                                onClick={() => scrollTo('contacto')}
                                className="w-full bg-white text-black rounded-2xl py-4 mt-4 text-lg font-semibold flex justify-center items-center gap-2"
                            >
                                <Editable as="span" contentKey="navbar_login" defaultText="Iniciar sesión" />
                                <User className="w-5 h-5" />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
