import React, { useState, useEffect } from 'react';
import { Flower2, MapPin, Package, Mail, Menu, X } from 'lucide-react';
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

    return (
        <nav
            className={`fixed left-0 right-0 z-50 flex justify-center px-4 transition-all duration-500 ease-out ${
                scrolled ? 'top-0 pt-2 pb-2' : 'top-8'
            }`}
        >
            <div
                className={`
                    w-full max-w-5xl flex items-center justify-between
                    transition-all duration-500 ease-out
                    rounded-full px-2 py-2
                    ${scrolled
                        ? 'nav-liquid-glass shadow-lg border border-white/20'
                        : 'glass shadow-md hover:shadow-lg hover:-translate-y-0.5 btn-3d'
                    }
                `}
            >
                <div className="flex items-center gap-2 pl-4 pr-8 cursor-pointer" onClick={() => scrollTo('hero')}>
                    <Flower2 className="w-6 h-6 text-gray-800" strokeWidth={1.5} />
                    <Editable as="span" contentKey="navbar_logo" defaultText="Trovana" className="text-lg font-semibold tracking-tight text-gray-900" />
                </div>

                <div className="hidden md:flex items-center gap-1 rounded-full px-1 py-1 bg-white/30 backdrop-blur-md border border-white/20">
                    <button
                        type="button"
                        onClick={() => scrollTo('hero')}
                        className={`px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ease-out btn-3d ${activeSection === 'hero' ? 'text-gray-900 bg-white/95 shadow-md border border-white/50' : 'text-gray-600 hover:text-gray-900 bg-transparent hover:bg-white/50'} active:scale-[0.98]`}
                    >
                        <Editable as="span" contentKey="navbar_home" defaultText="Inicio" />
                    </button>
                    <button
                        type="button"
                        onClick={() => scrollTo('destinations')}
                        className={`px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ease-out flex items-center gap-2 btn-3d ${activeSection === 'destinations' ? 'text-gray-900 bg-white/95 shadow-md border border-white/50' : 'text-gray-600 hover:text-gray-900 bg-transparent hover:bg-white/50'} active:scale-[0.98]`}
                    >
                        <MapPin className="w-4 h-4" strokeWidth={1.5} />
                        <Editable as="span" contentKey="navbar_destinations" defaultText="Destinos" />
                    </button>
                    <button
                        type="button"
                        onClick={() => scrollTo('paquetes')}
                        className={`px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ease-out flex items-center gap-2 btn-3d ${activeSection === 'paquetes' ? 'text-gray-900 bg-white/95 shadow-md border border-white/50' : 'text-gray-600 hover:text-gray-900 bg-transparent hover:bg-white/50'} active:scale-[0.98]`}
                    >
                        <Package className="w-4 h-4" strokeWidth={1.5} />
                        <Editable as="span" contentKey="navbar_packages" defaultText="Paquetes" />
                    </button>
                    <button
                        type="button"
                        onClick={() => scrollTo('contacto')}
                        className={`px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ease-out flex items-center gap-2 btn-3d ${activeSection === 'contacto' ? 'text-gray-900 bg-white/95 shadow-md border border-white/50' : 'text-gray-600 hover:text-gray-900 bg-transparent hover:bg-white/50'} active:scale-[0.98]`}
                    >
                        <Mail className="w-4 h-4" strokeWidth={1.5} />
                        <Editable as="span" contentKey="navbar_contact" defaultText="Contacto" />
                    </button>
                </div>

                <div className="flex items-center gap-3 pr-2">
                    <button
                        type="button"
                        onClick={() => scrollTo('contacto')}
                        className="hidden md:block px-6 py-2.5 text-sm font-medium text-gray-600 hover:text-gray-900 rounded-full btn-glass active:scale-[0.98]"
                    >
                        <Editable as="span" contentKey="navbar_login" defaultText="Iniciar sesión" />
                    </button>
                    <button
                        className="md:hidden p-2 text-gray-800 hover:bg-black/5 rounded-full transition-colors active:scale-95"
                        onClick={() => setIsOpen(true)}
                        aria-label="Abrir menú"
                    >
                        <Menu className="w-6 h-6" />
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-14 left-4 right-4 bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden md:hidden border border-gray-200 z-50 origin-top nav-liquid-glass"
                    >
                        <div className="p-4 flex justify-between items-center border-b border-gray-100">
                            <div className="flex items-center gap-2">
                                <Flower2 className="w-6 h-6 text-gray-900" strokeWidth={1.5} />
                                <Editable as="span" contentKey="navbar_logo" defaultText="Trovana" className="text-lg font-semibold tracking-tight text-gray-900" />
                            </div>
                            <button onClick={() => setIsOpen(false)} className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors active:scale-95" aria-label="Cerrar menú">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <div className="p-4 flex flex-col gap-2">
                            <button onClick={() => scrollTo('hero')} className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors flex items-center gap-3 ${activeSection === 'hero' ? 'bg-gray-100 text-gray-900' : 'text-gray-600'} active:bg-gray-50 active:scale-[0.99]`}>
                                <Editable as="span" contentKey="navbar_home" defaultText="Inicio" />
                            </button>
                            <button onClick={() => scrollTo('destinations')} className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors flex items-center gap-3 ${activeSection === 'destinations' ? 'bg-gray-100 text-gray-900' : 'text-gray-600'} active:bg-gray-50 active:scale-[0.99]`}>
                                <MapPin className="w-5 h-5" />
                                <Editable as="span" contentKey="navbar_destinations" defaultText="Destinos" />
                            </button>
                            <button onClick={() => scrollTo('paquetes')} className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors flex items-center gap-3 ${activeSection === 'paquetes' ? 'bg-gray-100 text-gray-900' : 'text-gray-600'} active:bg-gray-50 active:scale-[0.99]`}>
                                <Package className="w-5 h-5" />
                                <Editable as="span" contentKey="navbar_packages" defaultText="Paquetes" />
                            </button>
                            <button onClick={() => scrollTo('contacto')} className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors flex items-center gap-3 ${activeSection === 'contacto' ? 'bg-gray-100 text-gray-900' : 'text-gray-600'} active:bg-gray-50 active:scale-[0.99]`}>
                                <Mail className="w-5 h-5" />
                                <Editable as="span" contentKey="navbar_contact" defaultText="Contacto" />
                            </button>
                            <hr className="my-3 border-gray-100" />
                            <button type="button" onClick={() => scrollTo('contacto')} className="w-full bg-black text-white rounded-xl py-3.5 text-base font-semibold shadow-md mb-2 active:scale-[0.98] transition-transform">
                                <Editable as="span" contentKey="navbar_login" defaultText="Iniciar sesión" />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
