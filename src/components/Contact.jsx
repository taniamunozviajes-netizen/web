import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageCircle } from 'lucide-react';
import { useTravel } from '../context/TravelContext';

const Contact = () => {
  const { openReservationForm, openWhatsApp } = useTravel();

  return (
    <section id="contacto" className="py-24 bg-white border-t border-gray-100 relative z-10">
      <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4 tracking-tight"
        >
          ¿Listo para tu próxima aventura?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-lg text-gray-500 mb-10"
        >
          Contáctanos y te ayudamos a planificar el viaje perfecto.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            type="button"
            onClick={() => openReservationForm(null)}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl btn-glass-dark text-white font-semibold active:scale-[0.98]"
          >
            <Mail className="w-5 h-5" />
            Solicitar reserva
          </button>
          <button
            type="button"
            onClick={() => openWhatsApp(null)}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl btn-glass text-gray-800 font-semibold active:scale-[0.98]"
          >
            <MessageCircle className="w-5 h-5" />
            Contactar por WhatsApp
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
