import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Editable from './Editable';
import { useTravel } from '../context/TravelContext';

const Process = () => {
    const { openReservationForm } = useTravel();
    const scrollToContacto = () => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });

    return (
        <section className="py-32 bg-white relative z-10 overflow-hidden border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl lg:text-[4rem] leading-[1.1] tracking-tight mb-6"
                    >
                        <Editable
                            as="span"
                            contentKey="process_header_1"
                            defaultText="Viajar no debería ser complicado"
                            className="text-gray-400 font-medium block"
                        />
                        <Editable
                            as="span"
                            contentKey="process_header_2"
                            defaultText="y con nosotros no lo es."
                            className="text-gray-900 font-semibold block"
                        />
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <Editable
                            as="p"
                            contentKey="process_subhead"
                            defaultText="Desde la salida hasta el regreso, hemos hecho que el camino hacia tu viaje sea tan personal y emocionante como el propio viaje. Así es cómo:"
                            className="text-lg md:text-xl text-gray-500 max-w-3xl leading-relaxed block"
                        />
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch perspective-1000">

                    {/* Card 1 (Dark - Plan) */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="group relative rounded-[2.5rem] p-6 flex flex-col hover-card-3d glass-dark bg-[#111111] shadow-2xl shadow-black/10 border border-white/10"
                    >
                        <div className="bg-white rounded-[2rem] h-64 mb-8 flex items-center justify-center relative overflow-hidden transition-colors duration-500 group-hover:bg-gray-50">
                            <Editable
                                type="image"
                                contentKey="process_card1_img"
                                src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/bde92228-ebb4-4af7-acaa-01f672a8f6e2_800w.png"
                                className="w-[85%] object-contain drop-shadow-2xl z-10 transform transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-3 group-hover:-translate-y-2 pointer-events-auto"
                                alt="Avión"
                            />
                        </div>
                        <div className="px-2 pb-2 flex flex-col flex-grow">
                            <Editable
                                as="span"
                                contentKey="process_card1_tag"
                                defaultText="Paso: Detalles del destino"
                                className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest mb-3 block"
                            />
                            <Editable
                                as="h3"
                                contentKey="process_card1_title"
                                defaultText="Planifica tu viaje"
                                className="text-2xl font-semibold text-white mb-4 tracking-tight block"
                            />
                            <Editable
                                as="p"
                                contentKey="process_card1_desc"
                                defaultText="Elige estilo, fechas, presupuesto y lugares imprescindibles. Ya sea playa tranquila, tours gastronómicos o senderismo de montaña: diseñamos el itinerario perfecto para ti."
                                className="text-gray-400 text-[15px] leading-relaxed mb-8 flex-grow block"
                            />
                            <div className="flex justify-end w-full">
                                <button type="button" onClick={scrollToContacto} className="w-12 h-12 rounded-full flex items-center justify-center text-black btn-glass active:scale-95" aria-label="Ir a contacto">
                                    <ArrowRight className="w-5 h-5" strokeWidth={2} />
                                </button>
                            </div>
                        </div>
                    </motion.div>

                    {/* Card 2 (Light - Book) */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="group relative rounded-[2.5rem] p-6 flex flex-col hover-card-3d card-glass-3d bg-[#FAFAFA]/90 border border-white/60 shadow-sm"
                    >
                        <div className="h-64 mb-8 flex items-center justify-center relative overflow-hidden rounded-[2rem] bg-gray-100/50">
                            <div className="relative w-full h-full flex items-center justify-center">
                                <Editable
                                    type="image"
                                    contentKey="process_card2_img1"
                                    src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=400"
                                    className="w-3/5 h-3/5 object-cover rounded-2xl shadow-xl rotate-[-12deg] absolute z-10 border-[6px] border-white transform transition-transform duration-700 group-hover:rotate-[-5deg] group-hover:-translate-y-4 group-hover:scale-105 pointer-events-auto"
                                    alt="Fondo de billetes"
                                />
                                <Editable
                                    type="image"
                                    contentKey="process_card2_img2"
                                    src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=400"
                                    className="w-2/5 h-2/5 object-cover rounded-xl shadow-lg rotate-[15deg] translate-x-12 translate-y-8 border-[4px] border-white z-20 transform transition-transform duration-700 group-hover:rotate-[5deg] group-hover:-translate-y-2 group-hover:scale-105 pointer-events-auto"
                                    alt="Pasaporte"
                                />
                            </div>
                        </div>
                        <div className="px-2 pb-2 flex flex-col flex-grow">
                            <Editable
                                as="span"
                                contentKey="process_card2_tag"
                                defaultText="Paso: Reserva rápida"
                                className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-3 block"
                            />
                            <Editable
                                as="h3"
                                contentKey="process_card2_title"
                                defaultText="Reserva con facilidad"
                                className="text-2xl font-semibold text-gray-900 mb-4 tracking-tight block"
                            />
                            <Editable
                                as="p"
                                contentKey="process_card2_desc"
                                defaultText="Nos encargamos de la logística: vuelos y hoteles. Tu viaje será tan fácil como reservar una entrada de cine. Y sin cargos ocultos, nunca."
                                className="text-gray-500 text-[15px] leading-relaxed flex-grow block"
                            />
                            <div className="flex justify-end w-full mt-4">
                                <button type="button" onClick={() => openReservationForm(null)} className="w-12 h-12 rounded-full flex items-center justify-center text-white btn-glass-dark active:scale-95" aria-label="Reservar">
                                    <ArrowRight className="w-5 h-5" strokeWidth={2} />
                                </button>
                            </div>
                        </div>
                    </motion.div>

                    {/* Card 3 (Light - Pack) */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="group relative rounded-[2.5rem] p-6 flex flex-col hover-card-3d card-glass-3d bg-[#FAFAFA]/90 border border-white/60 shadow-sm"
                    >
                        <div className="h-64 mb-8 flex items-center justify-center relative overflow-hidden rounded-[2rem] bg-gray-100/50">
                            <div className="relative w-full h-full flex items-center justify-center">
                                <Editable
                                    type="image"
                                    contentKey="process_card3_img"
                                    src="https://images.unsplash.com/photo-1565026057447-bc90a3dce3eb?auto=format&fit=crop&q=80&w=500"
                                    className="w-2/3 h-4/5 object-cover rounded-3xl drop-shadow-2xl transform transition-all duration-700 group-hover:-translate-y-4 group-hover:scale-105 group-hover:rotate-2 pointer-events-auto"
                                    alt="Equipaje"
                                />
                            </div>
                        </div>
                        <div className="px-2 pb-2 flex flex-col flex-grow">
                            <Editable
                                as="span"
                                contentKey="process_card3_tag"
                                defaultText="Paso: Vuelo"
                                className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-3 block"
                            />
                            <Editable
                                as="h3"
                                contentKey="process_card3_title"
                                defaultText="Empaca y vamos"
                                className="text-2xl font-semibold text-gray-900 mb-4 tracking-tight block"
                            />
                            <Editable
                                as="p"
                                contentKey="process_card3_desc"
                                defaultText="Con tu viaje planificado y todo listo, solo queda hacer la maleta, coger el pasaporte y emocionarte: tu aventura empieza ahora."
                                className="text-gray-500 text-[15px] leading-relaxed flex-grow block"
                            />
                            <div className="flex justify-end w-full mt-4">
                                <button type="button" onClick={scrollToContacto} className="w-12 h-12 rounded-full flex items-center justify-center text-gray-800 btn-glass active:scale-95" aria-label="Ir a contacto">
                                    <ArrowRight className="w-5 h-5" strokeWidth={2} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Process;
