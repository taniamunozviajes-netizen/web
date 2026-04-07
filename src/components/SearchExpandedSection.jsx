import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Package, MapPin, Building2 } from 'lucide-react';
import { useTravel } from '../context/TravelContext';
import { searchItems, searchTypes } from '../data/searchData';

const TABS = [
  { key: 'all', label: 'Todo', icon: Search },
  { key: searchTypes.PAQUETE, label: 'Paquetes', icon: Package },
  { key: searchTypes.VIAJE, label: 'Viajes', icon: MapPin },
  { key: searchTypes.HOTEL, label: 'Hoteles', icon: Building2 }
];

const SearchExpandedSection = ({ onClose }) => {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [lugar, setLugar] = useState('');
  const [fechas, setFechas] = useState('');
  const [viajeros, setViajeros] = useState('');
  const { openPackageModal } = useTravel();

  const filtered = useMemo(() => {
    let list = searchItems;
    const searchTerm = (query || lugar || '').trim().toLowerCase();
    if (activeTab !== 'all') {
      list = list.filter((item) => item.type === activeTab);
    }
    if (searchTerm) {
      list = list.filter(
        (item) =>
          item.title.toLowerCase().includes(searchTerm) ||
          item.subtitle.toLowerCase().includes(searchTerm)
      );
    }
    return list;
  }, [query, lugar, activeTab]);

  const handleCardClick = (item) => {
    if (item.packageId) {
      openPackageModal(item.packageId);
    } else {
      openPackageModal(item.title);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setQuery(lugar || '');
  };

  return (
    <motion.section
      id="search-expanded"
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="bg-black overflow-hidden"
    >
      <div className="max-w-[90vw] mx-auto xl:max-w-6xl py-12 md:py-16 px-4">
        {/* Buscador tipo imagen: Lugar | Fechas | Viajeros + botón circular rojo - LIQUID GLASS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mb-10"
        >
          <form
            onSubmit={handleSearchSubmit}
            className="glass-search-bar rounded-[2rem] md:rounded-[2.5rem] flex flex-col md:flex-row items-stretch md:items-center overflow-hidden shadow-xl"
          >
            {/* Lugar */}
            <label className="flex-1 flex flex-col md:border-r border-gray-200/60 min-h-[72px] md:min-h-0 justify-center px-5 md:px-6 py-4 cursor-pointer hover:bg-white/30 transition-colors duration-300">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Lugar</span>
              <input
                type="text"
                value={lugar}
                onChange={(e) => setLugar(e.target.value)}
                placeholder="Explorar destinos"
                className="bg-transparent border-0 p-0 text-gray-900 font-medium placeholder:text-gray-400 focus:outline-none focus:ring-0 text-base"
              />
            </label>
            {/* Fechas */}
            <label className="flex-1 flex flex-col md:border-r border-gray-200/60 min-h-[72px] md:min-h-0 justify-center px-5 md:px-6 py-4 cursor-pointer hover:bg-white/30 transition-colors duration-300">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Fechas</span>
              <input
                type="text"
                value={fechas}
                onChange={(e) => setFechas(e.target.value)}
                placeholder="¿Cuándo?"
                className="bg-transparent border-0 p-0 text-gray-900 font-medium placeholder:text-gray-400 focus:outline-none focus:ring-0 text-base"
              />
            </label>
            {/* Viajeros */}
            <label className="flex-1 flex flex-col min-h-[72px] md:min-h-0 justify-center px-5 md:px-6 py-4 cursor-pointer hover:bg-white/30 transition-colors duration-300 md:border-r border-gray-200/60">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Viajeros</span>
              <input
                type="text"
                value={viajeros}
                onChange={(e) => setViajeros(e.target.value)}
                placeholder="¿Cuántos?"
                className="bg-transparent border-0 p-0 text-gray-900 font-medium placeholder:text-gray-400 focus:outline-none focus:ring-0 text-base"
              />
            </label>
            {/* Botón circular buscar - rojo con glass */}
            <div className="flex items-center justify-center p-2 md:p-3">
              <button
                type="submit"
                aria-label="Buscar"
                className="btn-glass-primary w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center text-white flex-shrink-0"
              >
                <Search className="w-6 h-6 md:w-7 md:h-7" strokeWidth={2.5} />
              </button>
            </div>
          </form>

          {/* Tabs con glass + 3D */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <motion.button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-white/95 text-gray-900 shadow-lg border border-white/60'
                      : 'glass-on-dark text-white border border-white/20 hover:bg-white/20'
                  }`}
                >
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                  {tab.label}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Grid 9 columnas - cards con 3D + glass border */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center text-gray-400 py-12"
              >
                No hay resultados para &quot;{query || lugar || 'tu búsqueda'}&quot;
              </motion.p>
            ) : (
              filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(i * 0.02, 0.35),
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleCardClick(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardClick(item);
                    }
                  }}
                  className="group relative aspect-[16/10] sm:aspect-[4/5] rounded-[2rem] overflow-hidden cursor-pointer search-card-3d-blur border border-white/10 bg-gray-900/50 backdrop-blur-sm shadow-2xl"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-70 group-hover:opacity-80 transition-opacity duration-300" />
                  
                  {/* Glass overlay on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-white/5 backdrop-blur-[2px]" />

                  <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <span className="inline-block px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-[10px] uppercase tracking-widest text-white/90 mb-3 border border-white/10">
                        {item.type === searchTypes.PAQUETE && 'Paquete'}
                        {item.type === searchTypes.VIAJE && 'Viaje'}
                        {item.type === searchTypes.HOTEL && 'Hotel'}
                      </span>
                      <h3 className="text-white font-semibold text-xl md:text-2xl leading-tight mb-2">
                        {item.title}
                      </h3>
                      <p className="text-white/70 text-sm md:text-base font-serif-italic mb-4 line-clamp-1">
                        {item.subtitle}
                      </p>
                      <div className="flex items-center justify-between mt-2 pt-4 border-t border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <p className="text-white font-bold text-lg">
                          <span className="text-xs font-medium text-white/60 mr-1">{item.currency}</span>
                          {item.price?.toLocaleString()}
                        </p>
                        <span className="text-xs text-white/80 font-medium underline underline-offset-4 decoration-white/30">
                          Ver detalles
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </motion.div>

        {onClose && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center mt-10"
          >
            <button
              type="button"
              onClick={onClose}
              className="btn-glass-dark px-6 py-3 rounded-full text-white/90 text-sm hover:text-white transition-all duration-300"
            >
              Cerrar buscador
            </button>
          </motion.div>
        )}
      </div>
    </motion.section>
  );
};

export default SearchExpandedSection;
