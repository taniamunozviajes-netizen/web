import React from 'react';
import { MapPin, Navigation, Calendar, Users, Sparkles } from 'lucide-react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

const Hero = () => {
    // 3D Parallax logic
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const rotateX = useTransform(mouseY, [-300, 300], [5, -5]);
    const rotateY = useTransform(mouseX, [-300, 300], [-5, 5]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left - rect.width / 2);
        mouseY.set(e.clientY - rect.top - rect.height / 2);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    const textVariants = {
        hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: {
                delay: i * 0.04 + 0.2, // Small delay based on index
                duration: 0.8,
                ease: [0.65, 0, 0.35, 1],
            },
        }),
    };

    return (
        <motion.header
            id="hero"
            className="min-h-screen flex flex-col overflow-hidden parallax-wrapper w-full z-10 pt-32 pb-20 relative items-center justify-center hero-container perspective-1000"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* Background Elements */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-50/50 via-gray-50 to-white pointer-events-none"></div>

            {/* Text Layer */}
            <motion.div
                className="relative z-10 text-center mb-[-4%] transform-style-3d"
                style={{ rotateX, rotateY }}
            >
                <motion.h2
                    className="text-2xl font-medium text-gray-500 tracking-wide mb-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 1 }}
                >
                    Tu próxima
                </motion.h2>

                <h1 className="text-[clamp(3.5rem,10vw,10rem)] leading-[0.85] select-none lg:bg-clip-text lg:text-transparent font-semibold tracking-tighter flex justify-center text-gray-900">
                    {Array.from("Aventura").map((char, i) => (
                        <motion.span
                            key={i}
                            className="inline-block lg:bg-clip-text lg:text-gray-900"
                            custom={i}
                            variants={textVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            {char}
                        </motion.span>
                    ))}
                </h1>

                <motion.p
                    className="text-3xl md:text-4xl text-gray-400 font-serif-italic absolute right-10 bottom-4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2, duration: 1 }}
                >
                    empieza aquí
                </motion.p>
            </motion.div>

            {/* 3D Plane Image */}
            <motion.div
                className="relative z-20 w-full max-w-5xl mx-auto -mt-10 md:-mt-20 pointer-events-none perspective-1000 transform-style-3d hidden sm:block"
                style={{ rotateX, rotateY }}
                animate={{
                    y: [0, -15, 0],
                    rotateX: [0, 3, 0],
                    rotateY: [0, -3, 0],
                }}
                transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
            >
                <img
                    src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/bde92228-ebb4-4af7-acaa-01f672a8f6e2_800w.png"
                    alt="Airplane"
                    className="w-full h-auto object-contain drop-shadow-2xl opacity-90 scale-110"
                />
            </motion.div>

            {/* Mobile Plane Image (No 3D/Parallax for better performance/layout) */}
            <div className="relative z-20 w-full max-w-5xl mx-auto -mt-4 sm:hidden pointer-events-none">
                <img
                    src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/bde92228-ebb4-4af7-acaa-01f672a8f6e2_800w.png"
                    alt="Airplane"
                    className="w-full h-auto object-contain drop-shadow-2xl opacity-90 scale-110"
                />
            </div>

            {/* Search Component */}
            <motion.div
                className="relative z-30 w-full max-w-4xl px-4 mt-8 md:-mt-12 transform-style-3d"
                style={{ rotateX, rotateY }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
            >
                <div className="text-center mb-8">
                    <h3 className="text-xl md:text-3xl font-medium text-gray-800 mb-6 tracking-tight">
                        Experiencias de viaje seleccionadas para todo tipo de explorador
                    </h3>
                    <div className="inline-flex items-center p-1 bg-gray-200/50 rounded-full backdrop-blur-sm mb-8 btn-3d shadow-sm">
                        <button className="px-6 py-2 rounded-full bg-black text-white text-sm font-medium shadow-md transition-colors hover:bg-gray-800"
                            onClick={() => document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' })}>
                            Planifica tu viaje
                        </button>
                        <button className="hover:text-gray-900 transition-colors text-sm font-medium text-gray-600 rounded-full pt-2 pr-6 pb-2 pl-6"
                            onClick={() => document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' })}>
                            Explorar destinos
                        </button>
                    </div>
                </div>

                {/* Booking Widget */}
                <div className="glass-dark rounded-3xl p-2 shadow-2xl border border-white/10 hover-card-3d bg-black/80">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-2 p-2">
                        <div className="md:col-span-3 bg-white/10 rounded-2xl px-4 py-3 border border-white/5 hover:bg-white/15 transition-all group cursor-pointer hover:shadow-inner">
                            <label className="block text-xs text-gray-400 mb-1 group-hover:text-white transition-colors font-medium">Desde</label>
                            <div className="flex items-center gap-2 text-white">
                                <MapPin className="w-4 h-4 text-gray-400" strokeWidth={1.5} />
                                <span className="text-lg font-medium">New York</span>
                            </div>
                        </div>

                        <div className="md:col-span-3 bg-white/10 rounded-2xl px-4 py-3 border border-white/5 hover:bg-white/15 transition-all group cursor-pointer hover:shadow-inner">
                            <label className="block text-xs text-gray-400 mb-1 group-hover:text-white transition-colors font-medium">Hacia</label>
                            <div className="flex items-center gap-2 text-white">
                                <Navigation className="w-4 h-4 text-gray-400" strokeWidth={1.5} />
                                <span className="text-lg font-medium text-gray-400 group-hover:text-gray-300">Buscar</span>
                            </div>
                        </div>

                        <div className="md:col-span-3 bg-white/10 rounded-2xl px-4 py-3 border border-white/5 hover:bg-white/15 transition-all group cursor-pointer hover:shadow-inner">
                            <label className="block text-xs text-gray-400 mb-1 group-hover:text-white transition-colors font-medium">Fecha</label>
                            <div className="flex items-center gap-2 text-white">
                                <Calendar className="w-4 h-4 text-gray-400" strokeWidth={1.5} />
                                <span className="text-lg font-medium">Añadir fechas</span>
                            </div>
                        </div>

                        <div className="md:col-span-3 bg-white/10 rounded-2xl px-4 py-3 border border-white/5 hover:bg-white/15 transition-all group cursor-pointer flex justify-between items-center hover:shadow-inner">
                            <div>
                                <label className="block text-xs text-gray-400 mb-1 group-hover:text-white transition-colors font-medium">Viajeros</label>
                                <div className="flex items-center gap-2 text-white">
                                    <Users className="w-4 h-4 text-gray-400" strokeWidth={1.5} />
                                    <span className="text-lg font-medium">2</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <button className="w-full mt-2 bg-white text-black h-14 rounded-2xl font-semibold text-lg hover:bg-gray-100 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:-translate-y-1"
                        onClick={() => alert("¡Validación de viaje próximamente!")}>
                        <Sparkles className="w-5 h-5" strokeWidth={1.5} />
                        Validar viaje
                    </button>
                </div>
            </motion.div>
        </motion.header>
    );
};

export default Hero;
