import React, { useEffect } from 'react';
import { MapPin, Sparkles, Play, Shield, Globe, Award, ArrowRight, HeadphonesIcon } from 'lucide-react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

const Hero = () => {
    // Parallax logic for micro-interactions
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const rotateX = useTransform(mouseY, [-500, 500], [4, -4]);
    const rotateY = useTransform(mouseX, [-500, 500], [-4, 4]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left - rect.width / 2);
        mouseY.set(e.clientY - rect.top - rect.height / 2);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    const titleVariants = {
        hidden: { opacity: 0, y: 30, filter: 'blur(15px)' },
        visible: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }
        }
    };

    return (
        <motion.header
            id="hero"
            className="min-h-screen flex flex-col w-full z-10 relative perspective-1000 font-apple pt-28 pb-12 md:pt-32 md:pb-24 overflow-x-hidden"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* Cinematic Background Image */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/20 z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-transparent z-10"></div>
                <img
                    src="https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?q=80&w=2938&auto=format&fit=crop"
                    alt="Cinematic Beach"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Main Content Layer */}
            <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-12 mt-10 md:mt-20 flex-grow">

                {/* Left: Typography & Actions */}
                <motion.div
                    className="flex-1 flex flex-col items-start text-left transform-style-3d z-30 w-full"
                    style={{ rotateX, rotateY }}
                >
                    <motion.div
                        variants={titleVariants}
                        initial="hidden"
                        animate="visible"
                        className="relative w-full"
                    >
                        <div className="flex items-center gap-2 mb-4 md:mb-6">
                            <Sparkles className="w-4 h-4 text-[#2CD8D5]" strokeWidth={2} />
                            <span className="text-[#2CD8D5] text-[10px] md:text-sm tracking-[0.2em] font-semibold">VIAJA. DESCUBRE. VIVE.</span>
                        </div>

                        <h1 className="text-[clamp(3rem,12vw,6.5rem)] leading-[0.95] font-bold tracking-tight text-white break-words w-full">
                            Tu próxima<br />aventura
                        </h1>

                        {/* Handwriting Animation */}
                        <div className="relative h-16 md:h-20 -mt-2 md:-mt-4 ml-2 md:ml-4 overflow-visible">
                            <motion.p
                                className="font-script text-[clamp(4rem,10vw,6rem)] text-[#2CD8D5] absolute left-0 top-0 whitespace-nowrap"
                                style={{ transform: "rotate(-4deg)" }}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
                            >
                                empieza aquí
                            </motion.p>
                        </div>
                    </motion.div>

                    <motion.div
                        className="text-base md:text-xl text-white/90 max-w-lg mb-8 md:mb-10 font-light leading-relaxed mt-6 md:mt-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 1, ease: "easeOut" }}
                    >
                        <p>Descubre los lugares más bellos del mundo con Travel One.</p>
                        <p>Seleccionamos las mejores experiencias para tu escapada perfecta.</p>
                    </motion.div>

                    {/* CTA Buttons */}
                    <motion.div
                        className="flex flex-col sm:flex-row items-start sm:items-center gap-6 md:gap-8 w-full"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 1 }}
                    >
                        <button className="bg-[#2CD8D5] hover:bg-[#25b5b3] text-white px-8 py-4 rounded-full flex items-center justify-center gap-3 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-cyan-500/30 w-full sm:w-auto">
                            <span className="font-semibold text-base md:text-lg tracking-wide">Explorar destinos</span>
                            <ArrowRight className="w-5 h-5" />
                        </button>

                        <button className="group flex items-center gap-4 hover:opacity-80 transition-opacity w-full sm:w-auto">
                            <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/40 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shrink-0">
                                <Play className="w-4 h-4 md:w-5 md:h-5 text-white ml-1" fill="currentColor" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-white font-semibold text-base md:text-lg">Ver video</span>
                                <span className="text-white/60 text-xs md:text-sm font-light">Inspiración en 60 seg.</span>
                            </div>
                        </button>
                    </motion.div>
                </motion.div>

                {/* Right: Floating Glass Card */}
                <motion.div
                    className="flex-1 justify-center md:justify-end w-full max-w-md hidden md:flex perspective-1000 z-30"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                >
                    <motion.div
                        className="bg-black/20 backdrop-blur-xl rounded-[2rem] p-6 w-80 relative shadow-2xl border border-white/10 transform-style-3d flex flex-col gap-6"
                        style={{ rotateX, rotateY }}
                        animate={{ y: [-5, 5, -5] }}
                        transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/20 shrink-0">
                                <img
                                    src="https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=200&auto=format&fit=crop"
                                    alt="Bora Bora"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="flex flex-col">
                                <div className="flex items-center gap-1 text-white/60 text-xs font-medium tracking-wider mb-1">
                                    <MapPin className="w-3 h-3" />
                                    <span>BORA BORA</span>
                                </div>
                                <span className="text-white font-medium text-lg leading-tight">Polinesia Francesa</span>
                            </div>
                        </div>

                        <div className="flex flex-col">
                            <span className="text-white/60 text-sm mb-1">Desde</span>
                            <span className="text-[#2CD8D5] font-bold text-2xl">USD $899</span>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Bottom Info Bar */}
            <motion.div
                className="relative md:absolute bottom-0 md:bottom-10 w-full px-6 md:px-16 mt-16 md:mt-0 z-30"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 1 }}
            >
                <div className="bg-black/40 backdrop-blur-xl rounded-[2rem] md:rounded-full px-6 md:px-10 py-8 md:py-6 border border-white/10 shadow-2xl">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-row items-start md:items-center justify-between gap-8 md:gap-4">
                        <div className="flex items-center gap-4 md:flex-1">
                            <Globe className="w-8 h-8 md:w-8 md:h-8 text-white/80 shrink-0" strokeWidth={1.5} />
                            <div className="flex flex-col">
                                <p className="text-white font-bold text-sm md:text-[15px]">Destinos únicos</p>
                                <p className="text-white/70 text-xs md:text-sm font-light leading-snug">Lugares que te<br className="hidden md:block" />robarán el aliento</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 md:flex-1">
                            <Award className="w-8 h-8 md:w-8 md:h-8 text-white/80 shrink-0" strokeWidth={1.5} />
                            <div className="flex flex-col">
                                <p className="text-white font-bold text-sm md:text-[15px]">Experiencias premium</p>
                                <p className="text-white/70 text-xs md:text-sm font-light leading-snug">Actividades seleccionadas<br className="hidden md:block" />para ti</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 md:flex-1">
                            <HeadphonesIcon className="w-8 h-8 md:w-8 md:h-8 text-white/80 shrink-0" strokeWidth={1.5} />
                            <div className="flex flex-col">
                                <p className="text-white font-bold text-sm md:text-[15px]">Asesoría personalizada</p>
                                <p className="text-white/70 text-xs md:text-sm font-light leading-snug">Te acompañamos en cada<br className="hidden md:block" />paso</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 md:flex-1">
                            <Shield className="w-8 h-8 md:w-8 md:h-8 text-white/80 shrink-0" strokeWidth={1.5} />
                            <div className="flex flex-col">
                                <p className="text-white font-bold text-sm md:text-[15px]">Viaje seguro</p>
                                <p className="text-white/70 text-xs md:text-sm font-light leading-snug">Tu tranquilidad es<br className="hidden md:block" />nuestra prioridad</p>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.header>
    );
};

export default Hero;
