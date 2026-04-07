import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Calendar, ChevronRight, MessageCircle } from 'lucide-react';

const PackageDetailModal = ({ packageData, onClose, onReservar, onWhatsApp }) => {
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [expandedSection, setExpandedSection] = useState(null);
  const [reservarLoading, setReservarLoading] = useState(false);

  useEffect(() => {
    if (!packageData) return;
    const handleEscape = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [packageData, onClose]);

  if (!packageData) return null;

  const { name, destination, shortDesc, price, currency, duration, includes, itinerary, dates, images, description } = packageData;

  const handleReservar = () => {
    setReservarLoading(true);
    setTimeout(() => {
      setReservarLoading(false);
      onReservar?.(packageData);
    }, 600);
  };

  const handleWhatsApp = () => {
    onWhatsApp?.(packageData);
  };

  const sections = [
    { id: 'itinerario', title: 'Itinerario', content: itinerary },
    { id: 'precio', title: 'Precio e incluye', content: { includes, price, currency, duration } },
    { id: 'fechas', title: 'Fechas disponibles', content: dates },
    { id: 'destino', title: 'Información del destino', content: description },
    { id: 'galeria', title: 'Galería', content: images }
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-md"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 28, stiffness: 280 }}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-hidden rounded-3xl shadow-2xl bg-white border border-gray-200/80"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header con imagen y cerrar */}
          <div className="relative h-48 md:h-56 bg-gray-200">
            <img
              src={images[galleryIndex] || images[0]}
              alt={name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 rounded-full btn-glass flex items-center justify-center text-gray-800 active:scale-95"
              aria-label="Cerrar"
            >
              <X className="w-5 h-5" strokeWidth={2} />
            </button>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <h2 className="text-2xl md:text-3xl font-bold drop-shadow-lg">{name}</h2>
              <p className="flex items-center gap-2 text-white/90 text-sm mt-1">
                <MapPin className="w-4 h-4" /> {destination}
              </p>
            </div>
          </div>

          <div className="overflow-y-auto max-h-[calc(90vh-14rem)] p-6 space-y-4">
            {shortDesc && (
              <p className="text-gray-600 text-base">{shortDesc}</p>
            )}

            {/* Precio destacado */}
            <div className="flex items-center justify-between gap-4 py-4 px-4 rounded-2xl glass border border-gray-100">
              <div>
                <span className="text-2xl font-bold text-gray-900">{currency} {price.toLocaleString()}</span>
                <span className="text-gray-500 ml-2">/ persona</span>
              </div>
              <span className="text-sm text-gray-500">{duration}</span>
            </div>

            {/* Secciones expandibles tipo "Ver más" */}
            {sections.map(({ id, title, content }) => (
              <div key={id} className="border border-gray-100 rounded-2xl overflow-hidden glass">
                <button
                  type="button"
                  onClick={() => setExpandedSection(expandedSection === id ? null : id)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left bg-white/50 hover:bg-white/80 transition-all duration-300 rounded-t-2xl"
                >
                  <span className="font-semibold text-gray-900">{title}</span>
                  <ChevronRight
                    className={`w-5 h-5 text-gray-500 transition-transform ${expandedSection === id ? 'rotate-90' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {expandedSection === id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-1 border-t border-gray-100">
                        {id === 'itinerario' && Array.isArray(content) && (
                          <ul className="space-y-3">
                            {content.map((item) => (
                              <li key={item.day} className="flex gap-3">
                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-semibold text-gray-700">
                                  {item.day}
                                </span>
                                <div>
                                  <p className="font-medium text-gray-900">{item.title}</p>
                                  <p className="text-sm text-gray-600">{item.desc}</p>
                                </div>
                              </li>
                            ))}
                          </ul>
                        )}
                        {id === 'precio' && content && typeof content === 'object' && (
                          <div>
                            <p className="text-gray-700 font-semibold mb-1">
                              {content.currency} {content.price?.toLocaleString()} / persona · {content.duration}
                            </p>
                            <p className="text-gray-600 mb-3 mt-2">
                              <strong>Incluye:</strong>
                            </p>
                            <ul className="list-disc list-inside space-y-1 text-gray-600">
                              {content.includes?.map((inc, i) => (
                                <li key={i}>{inc}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {id === 'fechas' && Array.isArray(content) && (
                          <div className="flex flex-wrap gap-2">
                            {content.map((d, i) => (
                              <span
                                key={i}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gray-100 text-gray-700 text-sm"
                              >
                                <Calendar className="w-3.5 h-3.5" /> {d}
                              </span>
                            ))}
                          </div>
                        )}
                        {id === 'destino' && typeof content === 'string' && (
                          <p className="text-gray-600 leading-relaxed">{content}</p>
                        )}
                        {id === 'galeria' && Array.isArray(content) && (
                          <div className="grid grid-cols-3 gap-2">
                            {content.map((img, i) => (
                              <button
                                key={i}
                                type="button"
                                onClick={() => setGalleryIndex(i)}
                                className={`aspect-video rounded-xl overflow-hidden border-2 ${galleryIndex === i ? 'border-gray-900' : 'border-transparent'}`}
                              >
                                <img src={img} alt={`Galería ${i + 1}`} className="w-full h-full object-cover" />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Botones Reservar y WhatsApp */}
          <div className="sticky bottom-0 p-4 bg-white border-t border-gray-100 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleReservar}
              disabled={reservarLoading}
              className="flex-1 py-3.5 px-6 rounded-xl btn-glass-dark text-white font-semibold active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
            >
              {reservarLoading ? (
                <span className="inline-flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Procesando...
                </span>
              ) : (
                'Reservar ahora'
              )}
            </button>
            <button
              type="button"
              onClick={handleWhatsApp}
              className="flex-1 py-3.5 px-6 rounded-xl btn-glass-whatsapp text-white font-semibold flex items-center justify-center gap-2 active:scale-[0.98]"
            >
              <MessageCircle className="w-5 h-5" />
              Consultar por WhatsApp
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PackageDetailModal;
