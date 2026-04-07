import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const SocialProof = () => {
    return (
        <section id="reviews" className="py-24 bg-gray-50 border-t border-gray-100 overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4 tracking-tight"
                >
                    Viajes inolvidables reserva
                    <Star className="inline w-8 h-8 text-yellow-400 fill-yellow-400 mx-0.5 -mt-1.5" strokeWidth={1.5} />
                    dos con nosotros
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-gray-500 mb-12"
                >
                    Nada habla más claro que las voces de quienes han vivido el viaje.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="flex justify-center -space-x-4 mb-12 hover-card-3d cursor-pointer inline-flex p-4"
                >
                    {[
                        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
                        'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
                        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200',
                        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200'
                    ].map((src, i) => (
                        <img key={i} className={`w-16 h-16 rounded-full border-4 border-gray-50 shadow-md object-cover transition-transform hover:-translate-y-2 relative z-${(i + 1) * 10}`} src={src} alt="Avatar de usuario" />
                    ))}
                    <div className="w-16 h-16 rounded-full border-4 border-gray-50 shadow-md bg-black text-white flex items-center justify-center text-sm font-semibold relative z-50 transition-transform hover:-translate-y-2">
                        +2k
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="flex gap-4 overflow-hidden px-4 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700 mt-8 justify-center overflow-x-auto"
            >
                {[
                    'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&q=80&w=500',
                    'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=500',
                    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=500',
                    'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c543a9e1-f226-4ced-80b0-feb8445a75b9_1600w.jpg',
                    'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?auto=format&fit=crop&q=80&w=500'
                ].map((src, i) => (
                    <div key={i} className="flex-shrink-0 w-64 h-40 rounded-2xl bg-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
                        <img src={src} className="w-full h-full object-cover" alt="Recuerdo de viaje" />
                    </div>
                ))}
            </motion.div>
        </section>
    );
};

export default SocialProof;
