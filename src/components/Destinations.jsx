import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Editable from './Editable';
import { useTravel } from '../context/TravelContext';
import SearchExpandedSection from './SearchExpandedSection';

const fallbackDestinations = [
    {
        title: 'Alpes suizos, Suiza',
        subtitle: 'Para los amantes de la adrenalina',
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000'
    },
    {
        title: 'Marrakech, Marruecos',
        subtitle: 'Piérdete en el color',
        image: 'https://images.unsplash.com/photo-1548013146-72479768bbaa?auto=format&fit=crop&q=80&w=1000'
    },
    {
        title: 'Gran Barrera de Coral',
        subtitle: 'Sumérgete en el jardín de coral',
        image: 'https://images.unsplash.com/photo-1544551763-8dd44758c2dd?auto=format&fit=crop&q=80&w=1000'
    },
    {
        title: 'Maasai Mara, Kenia',
        subtitle: 'Donde habitan las bestias salvajes',
        image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1000'
    },
    {
        title: 'Bali, Indonesia',
        subtitle: 'Donde el paraíso encuentra la cultura',
        image: 'https://images.unsplash.com/photo-1537944434965-cf4679d1a598?auto=format&fit=crop&q=80&w=1000'
    }
];

const Destinations = () => {
    const containerRef = useRef(null);
    const [showSearch, setShowSearch] = useState(false);
    const { openPackageModal } = useTravel();
    const { scrollYProgress } = useScroll({
        target: containerRef,
    });

    const openSearchExpanded = () => {
        setShowSearch(true);
        requestAnimationFrame(() => {
            setTimeout(() => {
                document.getElementById('search-expanded')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        });
    };

    useEffect(() => {
        if (!showSearch) return;
        const el = document.getElementById('search-expanded');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, [showSearch]);

    return (
        <section className="py-24 bg-black relative z-10 overflow-hidden" ref={containerRef}>
            <div className="max-w-[90vw] mx-auto xl:max-w-7xl">
                <div className="text-center md:text-left mb-16 px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <Editable
                            as="h2"
                            contentKey="destinations_header"
                            defaultText="¿A dónde te llevará tu próxima aventura?"
                            className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white mb-4 block"
                        />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <Editable
                            as="p"
                            contentKey="destinations_subhead"
                            defaultText="Desde costas bañadas por el sol hasta capitales culturales vibrantes."
                            className="text-lg md:text-xl text-gray-400 font-serif-italic block"
                        />
                    </motion.div>
                </div>

                {/* Infinite Carousel Container */}
                <div className="w-[100vw] ml-[calc(50%-50vw)] overflow-hidden pb-12 pt-4 relative">
                    <motion.div
                        className="flex gap-6 w-max px-4"
                        animate={{
                            x: ["0%", "-50%"],
                        }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                repeatType: "loop",
                                duration: 35,
                                ease: "linear",
                            },
                        }}
                    >
                        {/* We use double map for seamless loop, but key mapping needs to be identical so they share the same Editable state */}
                        {[...fallbackDestinations, ...fallbackDestinations, ...fallbackDestinations].map((dest, loopIdx) => {
                            // original idx is loopIdx % 5
                            const idx = loopIdx % fallbackDestinations.length;
                            return (
                                <div
                                    key={loopIdx}
                                    role="button"
                                    tabIndex={0}
                                    onClick={() => openPackageModal(dest.title)}
                                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPackageModal(dest.title); } }}
                                    className="group relative w-[85vw] md:w-[400px] h-[500px] flex-shrink-0 rounded-3xl overflow-hidden cursor-pointer shadow-lg bg-gray-900 border border-white/10 hover:border-white/20 active:scale-[0.99] transition-transform"
                                >
                                    <Editable
                                        type="image"
                                        contentKey={`destination_${idx+1}_image`}
                                        src={dest.image}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                                        alt={dest.title}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none"></div>

                                    <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 pointer-events-none">
                                        <Editable
                                            as="h3"
                                            contentKey={`destination_${idx+1}_title`}
                                            defaultText={dest.title}
                                            className="text-2xl font-semibold text-white mb-2 tracking-tight block pointer-events-auto"
                                        />
                                        <Editable
                                            as="p"
                                            contentKey={`destination_${idx+1}_subtitle`}
                                            defaultText={dest.subtitle}
                                            className="text-md text-gray-300 font-serif-italic mb-6 opacity-80 block pointer-events-auto"
                                        />
                                        <div className="flex gap-2">
                                            <button
                                                type="button"
                                                onClick={(e) => { e.stopPropagation(); openPackageModal(dest.title); }}
                                                className="flex-1 py-3.5 rounded-xl bg-white text-gray-900 font-semibold btn-3d pointer-events-auto"
                                            >
                                                <Editable
                                                    as="span"
                                                    contentKey="destination_btn_global"
                                                    defaultText="Ver paquetes"
                                                />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={(e) => { 
                                                    e.stopPropagation(); 
                                                    openSearchExpanded();
                                                    // This is a placeholder for actual filtering logic if needed
                                                }}
                                                className="px-4 py-3.5 rounded-xl glass-on-dark text-white font-medium btn-3d pointer-events-auto border border-white/20"
                                                title="Ver todos los destinos de este lugar"
                                            >
                                                Ver destinos
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </motion.div>
                </div>

                <div className="mt-8 text-center px-4">
                    <button
                        type="button"
                        onClick={openSearchExpanded}
                        className="px-8 py-3.5 rounded-full glass-on-dark text-white font-medium btn-3d active:scale-[0.98]"
                    >
                        <Editable
                            as="span"
                            contentKey="destinations_show_more"
                            defaultText="Ver más destinos"
                        />
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {showSearch && (
                    <SearchExpandedSection
                        onClose={() => setShowSearch(false)}
                    />
                )}
            </AnimatePresence>
        </section>
    );
};

export default Destinations;
