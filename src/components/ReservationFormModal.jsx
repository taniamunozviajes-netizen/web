import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';

const ReservationFormModal = ({ packageData, onClose, onSubmit }) => {
  useEffect(() => {
    const handleEscape = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const [form, setForm] = useState({
    nombre: '',
    email: '',
    telefono: '',
    pasajeros: 1,
    fechaViaje: ''
  });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === 'pasajeros' ? Math.max(1, parseInt(value, 10) || 1) : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      onSubmit?.({ ...form, package: packageData });
      setTimeout(() => onClose(), 2000);
    }, 800);
  };

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-[101] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-green-600" strokeWidth={2.5} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">¡Solicitud enviada!</h3>
          <p className="text-gray-600">
            Te contactaremos pronto para confirmar tu reserva.
          </p>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[101] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-100">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Formulario de reserva</h2>
              {packageData && (
                <p className="text-sm text-gray-500 mt-1">{packageData.name}</p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors active:scale-95"
              aria-label="Cerrar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-1">Nombre completo</label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              required
              value={form.nombre}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl input-glass border border-gray-200 focus:ring-2 focus:ring-gray-900/20 focus:border-gray-300 outline-none transition-all duration-300"
              placeholder="Tu nombre"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl input-glass border border-gray-200 focus:ring-2 focus:ring-gray-900/20 focus:border-gray-300 outline-none transition-all duration-300"
              placeholder="tu@email.com"
            />
          </div>
          <div>
            <label htmlFor="telefono" className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
            <input
              id="telefono"
              name="telefono"
              type="tel"
              required
              value={form.telefono}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl input-glass border border-gray-200 focus:ring-2 focus:ring-gray-900/20 focus:border-gray-300 outline-none transition-all duration-300"
              placeholder="+34 600 000 000"
            />
          </div>
          <div>
            <label htmlFor="pasajeros" className="block text-sm font-medium text-gray-700 mb-1">Cantidad de pasajeros</label>
            <input
              id="pasajeros"
              name="pasajeros"
              type="number"
              min={1}
              max={20}
              value={form.pasajeros}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl input-glass border border-gray-200 focus:ring-2 focus:ring-gray-900/20 focus:border-gray-300 outline-none transition-all duration-300"
            />
          </div>
          <div>
            <label htmlFor="fechaViaje" className="block text-sm font-medium text-gray-700 mb-1">Fecha del viaje</label>
            <input
              id="fechaViaje"
              name="fechaViaje"
              type="date"
              required
              value={form.fechaViaje}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl input-glass border border-gray-200 focus:ring-2 focus:ring-gray-900/20 focus:border-gray-300 outline-none transition-all duration-300"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-xl btn-glass text-gray-700 font-medium active:scale-[0.98]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3 rounded-xl btn-glass-dark text-white font-semibold active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="inline-flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Enviando...
                </span>
              ) : (
                'Enviar solicitud'
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default ReservationFormModal;
