import React from 'react';
import { motion } from 'framer-motion';
import Editable from './Editable';

const fallbackReasons = [
    {
        title: "Planificadores de viajes expertos",
        desc: "Nuestros especialistas no solo reservan vuelos: diseñan viajes a tu medida, ritmo y objetivos. Tú sueñas, nosotros lo trazamos."
    },
    {
        title: "Itinerarios seleccionados a mano",
        desc: "Cada destino, hotel y experiencia se elige con un propósito: mezclando lugares icónicos con joyas ocultas para un viaje realmente inmersivo."
    },
    {
        title: "Precios transparentes y honestos",
        desc: "Ves lo que pagas, y punto. Creemos que un viaje épico debe ir de la mano de la claridad, no de la letra pequeña."
    },
    {
        title: "Soporte global 24/7",
        desc: "Sin importar la zona horaria o el terreno, nuestro equipo está disponible en todo momento para ayudarte con cualquier cosa, desde equipaje perdido hasta cambios de último momento."
    }
];

const WhyUs = () => {
    return (
        <section className="py-24 bg-gray-50 border-t border-gray-100 uppercase-first relative z-10">
            <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row gap-16 items-start">
                <div className="md:w-1/2 sticky top-28">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <Editable
                            as="span"
                            contentKey="whyus_header_tag"
                            defaultText="Vive mejor"
                            className="inline-block px-4 py-1.5 rounded-full bg-black text-white text-xs font-semibold uppercase tracking-widest mb-6 shadow-sm"
                        />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 mb-6 leading-tight">
                            <Editable 
                                as="span" 
                                contentKey="whyus_title_1" 
                                defaultText="Tu próximo viaje no será solo unas vacaciones," 
                                className="block"
                            />
                            <Editable 
                                as="span" 
                                contentKey="whyus_title_2" 
                                defaultText="¿sino el mejor hasta ahora?" 
                                className="text-gray-400 block"
                            />
                        </h2>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <Editable
                            as="p"
                            contentKey="whyus_desc"
                            defaultText="Lo hacemos posible con itinerarios seleccionados, precios transparentes y soporte de viaje las 24 horas."
                            className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8"
                        />
                    </motion.div>

                    <div className="grid grid-cols-2 gap-4 perspective-1000">
                        <motion.div
                            whileHover={{ translateY: -8, scale: 1.02 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                            className="h-56 rounded-3xl overflow-hidden relative shadow-lg group hover-card-3d border border-gray-200/80 bg-gray-100"
                        >
                            <Editable
                                type="image"
                                contentKey="whyus_img_1"
                                src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=600"
                                className="w-full h-full object-cover"
                                alt="Imagen de viaje 1"
                            />
                             <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors pointer-events-none"></div>
                        </motion.div>
                        <motion.div
                            whileHover={{ translateY: -8, scale: 1.02 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                            className="h-56 rounded-3xl overflow-hidden mt-8 relative shadow-lg group hover-card-3d border border-gray-200/80 bg-gray-100"
                        >
                            <Editable
                                type="image"
                                contentKey="whyus_img_2"
                                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=600"
                                className="w-full h-full object-cover"
                                alt="Imagen de viaje 2"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors pointer-events-none"></div>
                        </motion.div>
                    </div>
                </div>

                <div className="md:w-1/2 mt-8 md:mt-0">
                    <Editable
                        as="h3"
                        contentKey="whyus_list_header"
                        defaultText="¿Por qué viajar con nosotros?"
                        className="text-2xl font-semibold text-gray-900 mb-10 tracking-tight block"
                    />

                    <div className="space-y-12">
                        {fallbackReasons.map((item, id) => (
                            <motion.div
                                key={id}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: id * 0.1 }}
                                className="flex gap-6 group cursor-default"
                            >
                                <div className="flex-shrink-0 w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 font-mono text-lg group-hover:bg-black group-hover:text-white group-hover:border-black transition-all duration-300">
                                    {id + 1}
                                </div>
                                <div>
                                    <Editable
                                        as="h4"
                                        contentKey={`whyus_point_${id+1}_title`}
                                        defaultText={item.title}
                                        className="text-xl font-semibold text-gray-900 mb-2 block"
                                    />
                                    <Editable
                                        as="p"
                                        contentKey={`whyus_point_${id+1}_desc`}
                                        defaultText={item.desc}
                                        className="text-[15px] md:text-base text-gray-500 leading-relaxed block"
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyUs;

