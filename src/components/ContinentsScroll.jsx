import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Editable from './Editable';

const fallbackContinents = [
    {
        name: 'ASIA',
        desc: 'Descubre tradiciones milenarias, paisajes exuberantes y megaciudades vibrantes.',
        image: 'https://images.unsplash.com/photo-1535139262971-c51845709a48?auto=format&fit=crop&q=80&w=2000',
        btnText: 'Explorar Asia'
    },
    {
        name: 'ÁFRICA',
        desc: 'Vive la naturaleza salvaje, desiertos inmensos y culturas ricas en una tierra de belleza indómita.',
        image: 'https://images.unsplash.com/photo-1547471080-7cb2cb6a5a36?auto=format&fit=crop&q=80&w=2000',
        btnText: 'Explorar África'
    },
    {
        name: 'AUSTRALIA',
        desc: 'Sumérgete en aguas cristalinas, explora el outback y disfruta de la vida costera relajada.',
        image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&q=80&w=2000',
        btnText: 'Explorar Australia'
    },
    {
        name: 'OCEANÍA',
        desc: 'Escápate a paraísos insulares remotos, playas de arena blanca y arrecifes de coral vibrantes.',
        image: 'https://images.unsplash.com/photo-1542259009477-d625272157b7?auto=format&fit=crop&q=80&w=2000',
        btnText: 'Explorar Oceanía'
    },
    {
        name: 'AMÉRICA',
        desc: 'Recorre cañones inmensos, selvas densas y picos montañosos en dos continentes vastos.',
        image: 'https://images.unsplash.com/photo-1444723121867-7a241cacace9?auto=format&fit=crop&q=80&w=2000',
        btnText: 'Explorar América'
    }
];

const ContinentsScroll = () => {
    const targetRef = useRef(null);
    const carouselRef = useRef(null);
    const [scrollRange, setScrollRange] = useState(0);

    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    useEffect(() => {
        const updateScrollRange = () => {
            if (carouselRef.current) {
                const scrollWidth = carouselRef.current.scrollWidth;
                const viewportWidth = window.innerWidth;
                setScrollRange(scrollWidth - viewportWidth);
            }
        };

        updateScrollRange();
        window.addEventListener('resize', updateScrollRange);
        return () => window.removeEventListener('resize', updateScrollRange);
    }, []);

    const x = useTransform(scrollYProgress, [0, 1], [0, -scrollRange]);

    return (
        <section id="destinations" ref={targetRef} className="relative bg-[#050505]" style={{ height: '400vh' }}>
            <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
                <motion.div ref={carouselRef} style={{ x }} className="flex gap-6 md:gap-10 px-6 md:px-16 lg:px-24 w-max">
                    {fallbackContinents.map((continent, idx) => (
                        <div
                        key={idx}
                        role="button"
                        tabIndex={0}
                        onClick={() => document.getElementById('paquetes')?.scrollIntoView({ behavior: 'smooth' })}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') document.getElementById('paquetes')?.scrollIntoView({ behavior: 'smooth' }); }}
                        className="w-[85vw] md:w-[60vw] lg:w-[45vw] h-[75vh] md:h-[80vh] flex-shrink-0 relative rounded-[2.5rem] md:rounded-[3rem] overflow-hidden group shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10 cursor-pointer hover:border-white/20 active:scale-[0.99] transition-transform"
                    >
                            <Editable
                                type="image"
                                contentKey={`continent_${idx+1}_image`}
                                src={continent.image}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                                alt={continent.name}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none"></div>

                            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 pointer-events-none">
                                <Editable 
                                    as="h2" 
                                    contentKey={`continent_${idx+1}_name`} 
                                    defaultText={continent.name} 
                                    className="text-white text-[clamp(4.5rem,10vw,8rem)] font-black uppercase tracking-tighter mb-4 leading-[0.85] pointer-events-auto" 
                                />

                                <div className="bg-black/20 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 max-w-xl pointer-events-auto">
                                    <Editable 
                                        as="p" 
                                        contentKey={`continent_${idx+1}_desc`} 
                                        defaultText={continent.desc} 
                                        className="text-white/95 text-base md:text-lg font-medium mb-6 leading-relaxed" 
                                    />
                                    <button
                                        type="button"
                                        onClick={(e) => { e.stopPropagation(); document.getElementById('paquetes')?.scrollIntoView({ behavior: 'smooth' }); }}
                                        className="bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full px-8 py-3.5 font-bold text-sm md:text-base flex items-center justify-center gap-3 transition-all duration-300 hover:bg-white/20 shadow-xl group/btn w-max active:scale-[0.98]"
                                    >
                                        <Editable 
                                            as="span" 
                                            contentKey={`continent_${idx+1}_btn`} 
                                            defaultText={continent.btnText} 
                                        />
                                        <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover/btn:translate-x-1" strokeWidth={2.5} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default ContinentsScroll;
