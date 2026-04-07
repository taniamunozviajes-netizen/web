import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useSpring } from 'framer-motion';
import { ArrowRight, Bookmark, Star, MapPin } from 'lucide-react';
import { useTravel } from '../context/TravelContext';

// Local Premium Assets
import v_perito_moreno from '../assets/destinations/perito_moreno.png';
import v_ushuaia from '../assets/destinations/ushuaia.png';
import v_varadero from '../assets/destinations/varadero.png';
import v_buenos_aires from '../assets/destinations/buenos_aires.png';
import v_machu_picchu from '../assets/destinations/machu_picchu.png';

const SCROLL_BLUR_MS = 60;

const continentsData = [
    {
        name: 'CARIBE',
        desc: 'Playas de ensueño, aguas turquesa, ritmo de reggae y sol todo el año. El paraíso tropical te espera para desconectar del mundo.',
        color: 'bg-cyan-600',
        bg: 'https://images.unsplash.com/photo-1542259009477-d625272157b7?auto=format&fit=crop&q=80&w=2000',
        cards: [
            { title: 'Varadero', location: 'Cuba', rating: '4.9', img: v_varadero },
            { title: 'Punta Cana', location: 'Rep. Dominicana', rating: '4.8', img: 'https://images.unsplash.com/photo-1580541631950-7282082b53ce?auto=format&fit=crop&q=80&w=800' },
            { title: 'Playa del Carmen', location: 'México', rating: '4.9', img: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&q=80&w=800' }
        ]
    },
    {
        name: 'EUROPA',
        desc: 'Historia, arte, gastronomía y paisajes que inspiran. De capitales icónicas a pueblos con encanto detenidos en el tiempo.',
        color: 'bg-emerald-600',
        bg: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=2000',
        cards: [
            { title: 'París', location: 'Francia', rating: '4.9', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800' },
            { title: 'Barcelona', location: 'España', rating: '4.8', img: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&q=80&w=800' },
            { title: 'Roma', location: 'Italia', rating: '4.9', img: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&q=80&w=800' }
        ]
    },
    {
        name: 'ARGENTINA',
        desc: 'De la Patagonia al tango, de glaciares a viñedos. Un país de contrastes, naturaleza indómita y experiencias que tocan el alma.',
        color: 'bg-orange-700',
        bg: 'https://images.unsplash.com/photo-1589909202802-8f4abbce7482?auto=format&fit=crop&q=80&w=2000',
        cards: [
            { title: 'Buenos Aires', location: 'Argentina', rating: '4.9', img: v_buenos_aires },
            { title: 'Glaciar Perito Moreno', location: 'Santa Cruz', rating: '5.0', img: v_perito_moreno },
            { title: 'Ushuaia', location: 'Tierra del Fuego', rating: '4.9', img: v_ushuaia }
        ]
    },
    {
        name: 'AMÉRICA',
        desc: 'Recorre cañones inmensos, selvas densas y picos montañosos. La diversidad de un continente que late con fuerza.',
        color: 'bg-red-700',
        bg: 'https://images.unsplash.com/photo-1444723121867-7a241cacace9?auto=format&fit=crop&q=80&w=2000',
        cards: [
            { title: 'Machu Picchu', location: 'Perú', rating: '4.9', img: v_machu_picchu },
            { title: 'Gran Cañón', location: 'EE. UU.', rating: '4.9', img: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&q=80&w=800' },
            { title: 'Río de Janeiro', location: 'Brasil', rating: '4.8', img: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80&w=800' }
        ]
    }
];

const InteractiveLanding = () => {
    const containerRef = useRef(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isScrolling, setIsScrolling] = useState(false);
    const [savedCard, setSavedCard] = useState(null);
    const scrollBlurTimeoutRef = useRef(null);
    const { openPackageModal } = useTravel();

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        // Debounced blur effect for performance
        if (scrollBlurTimeoutRef.current) clearTimeout(scrollBlurTimeoutRef.current);
        setIsScrolling(true);
        scrollBlurTimeoutRef.current = setTimeout(() => {
            setIsScrolling(false);
            scrollBlurTimeoutRef.current = null;
        }, SCROLL_BLUR_MS);

        // Precise section calculation
        const step = 1 / continentsData.length;
        const index = Math.min(
            continentsData.length - 1,
            Math.max(0, Math.floor(latest / step))
        );
        if (index !== currentIndex) setCurrentIndex(index);
    });

    const currentData = continentsData[currentIndex];

    const cardVariants = {
        initial: { opacity: 0, y: 30, scale: 0.95 },
        animate: (i) => ({
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.6, delay: 0.2 + i * 0.1, ease: [0.23, 1, 0.32, 1] }
        }),
        exit: { opacity: 0, y: -20, scale: 0.98, transition: { duration: 0.2 } }
    };

    return (
        <section id="paquetes" ref={containerRef} className="relative w-full bg-black font-sans" style={{ height: `${continentsData.length * 100}vh` }}>
            <div className={`sticky top-0 h-screen flex items-center justify-center overflow-hidden transition-all duration-700 ${isScrolling ? 'continent-section-scroll-blur scrolling' : 'continent-section-scroll-blur'}`}>
                
                {/* Background Text Reveal (Large Vertical) */}
                <div className="absolute left-4 top-1/2 -translate-y-1/2 z-0 hidden lg:flex flex-col gap-12 select-none pointer-events-none opacity-20">
                    {continentsData.map((c, i) => (
                        <div 
                            key={c.name}
                            className={`text-[12vh] font-black tracking-tighter transition-all duration-700 ${i === currentIndex ? 'text-white opacity-40 translate-x-4 scale-110' : 'text-white/20 blur-sm'}`}
                            style={{ writingMode: 'vertical-rl' }}
                        >
                            {c.name}
                        </div>
                    ))}
                </div>

                {/* Background Image Layer */}
                <div className="absolute inset-0 z-0 scale-105">
                    <AnimatePresence mode="wait">
                        <motion.img
                            key={currentData.bg}
                            src={currentData.bg}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.05 }}
                            transition={{ duration: 1.2, ease: "circOut" }}
                            className="absolute inset-0 w-full h-full object-cover"
                            alt={currentData.name}
                        />
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
                </div>

                {/* Content Container */}
                <div className="relative z-10 w-full max-w-[1400px] px-6 lg:px-20 grid lg:grid-cols-12 gap-12 items-center h-full">
                    
                    {/* Left: Info */}
                    <div className="lg:col-span-5 flex flex-col items-start pt-20 lg:pt-0">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentData.name}
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.5, ease: "easeOut" }}
                            >
                                <span className="text-cyan-400 font-bold tracking-[0.3em] text-sm mb-4 block uppercase leading-none">
                                    Explora el Mundo
                                </span>
                                <h2 className="text-white text-7xl lg:text-[clamp(5rem,10vw,8rem)] font-black uppercase tracking-tighter leading-[0.85] mb-8">
                                    {currentData.name}
                                </h2>
                                <p className="text-white/80 text-lg lg:text-xl font-medium leading-relaxed max-w-lg mb-10 border-l-2 border-white/20 pl-6">
                                    {currentData.desc}
                                </p>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Right: Destinations Grid (No horizontal scroll, minimalist layout) */}
                    <div className="lg:col-span-7 h-full flex items-center justify-center lg:justify-end py-12 lg:py-0">
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 w-full lg:w-auto">
                            <AnimatePresence mode="popLayout">
                                {currentData.cards.map((card, i) => (
                                    <motion.div
                                        key={`${currentData.name}-${card.title}`}
                                        custom={i}
                                        variants={cardVariants}
                                        initial="initial"
                                        animate="animate"
                                        exit="exit"
                                        onClick={() => openPackageModal(card.title)}
                                        className="group relative w-full sm:w-[220px] lg:w-[260px] aspect-[3/4] rounded-3xl overflow-hidden cursor-pointer shadow-2xl glass-on-dark border border-white/10 hover:border-white/30 transition-all duration-500"
                                    >
                                        <img 
                                            src={card.img} 
                                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80 group-hover:opacity-100" 
                                            alt={card.title} 
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                                        
                                        {/* Badges */}
                                        <div className="absolute top-4 left-4 flex gap-2">
                                            <div className="bg-white/10 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 flex items-center gap-1">
                                                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                                <span className="text-[10px] font-bold text-white">{card.rating}</span>
                                            </div>
                                        </div>

                                        {/* Info */}
                                        <div className="absolute bottom-6 left-6 right-6">
                                            <h4 className="text-white font-bold text-xl mb-1 tracking-tight">{card.title}</h4>
                                            <div className="flex items-center gap-1.5 text-white/60 text-xs font-semibold uppercase tracking-wider">
                                                <MapPin className="w-3 h-3" /> {card.location}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* Bottom Big Button - LIQUID GLASS */}
                <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 w-full px-6 flex justify-center">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' })}
                        className="btn-liquid-glass px-12 py-5 rounded-2xl flex items-center justify-center gap-4 group"
                    >
                        <span className="text-lg font-bold tracking-tight">Explorar todos los destinos en {currentData.name}</span>
                        <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-2" strokeWidth={3} />
                    </motion.button>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute right-12 bottom-16 z-20 flex flex-col items-end gap-1">
                    <div className="text-white font-black text-2xl leading-none">0{currentIndex + 1}</div>
                    <div className="w-12 h-[2px] bg-white/20 relative">
                        <motion.div 
                            className="absolute inset-0 bg-cyan-400 origin-left"
                            style={{ scaleX: smoothProgress }}
                        />
                    </div>
                    <div className="text-white/40 font-bold text-sm">0{continentsData.length}</div>
                </div>

            </div>
        </section>
    );
};

export default InteractiveLanding;
