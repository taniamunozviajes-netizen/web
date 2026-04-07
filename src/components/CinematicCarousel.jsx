import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, MapPin, Bookmark, Star } from 'lucide-react';

const continents = [
    {
        name: 'Africa',
        desc: 'Experience raw nature, vast deserts, and rich cultures in a land of untamed beauty.',
        color: 'bg-[#8B4513]',
        bg: 'https://images.unsplash.com/photo-1547471080-7cb2cb6a5a36?auto=format&fit=crop&q=80&w=2000',
        cards: [
            { title: 'Serengeti', location: 'Tanzania', rating: '4.9', img: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800' },
            { title: 'Sahara', location: 'Morocco', rating: '4.8', img: 'https://images.unsplash.com/photo-1542401886-65d6c61db217?auto=format&fit=crop&q=80&w=800' },
            { title: 'Cape Town', location: 'South Africa', rating: '4.9', img: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&q=80&w=800' }
        ]
    },
    {
        name: 'Asia',
        desc: 'Discover ancient traditions, lush landscapes, and vibrant megacities in a continent of endless contrasts.',
        color: 'bg-green-600',
        bg: 'https://images.unsplash.com/photo-1535139262971-c51845709a48?auto=format&fit=crop&q=80&w=2000',
        cards: [
            { title: 'Bali', location: 'Indonesia', rating: '4.9', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800' },
            { title: 'Kyoto', location: 'Japan', rating: '4.8', img: 'https://images.unsplash.com/photo-1493780474015-ba834fd0ce2f?auto=format&fit=crop&q=80&w=800' },
            { title: 'Chiang Mai', location: 'Thailand', rating: '4.7', img: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&q=80&w=800' }
        ]
    },
    {
        name: 'Australia',
        desc: 'Dive into crystal clear waters, explore rugged outbacks, and embrace laid-back coastal living.',
        color: 'bg-blue-600',
        bg: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&q=80&w=2000',
        cards: [
            { title: 'Sydney', location: 'Australia', rating: '4.8', img: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&q=80&w=800' },
            { title: 'Great Barrier', location: 'Australia', rating: '4.9', img: 'https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&q=80&w=800' },
            { title: 'Gold Coast', location: 'Australia', rating: '4.7', img: 'https://images.unsplash.com/photo-1518545802525-24ceccfc1306?auto=format&fit=crop&q=80&w=800' }
        ]
    }
];

const CinematicCarousel = () => {
    const [currentIndex, setCurrentIndex] = useState(1);

    const prevIndex = (currentIndex - 1 + continents.length) % continents.length;
    const nextIndex = (currentIndex + 1) % continents.length;

    const currentData = continents[currentIndex];
    const prevData = continents[prevIndex];
    const nextData = continents[nextIndex];

    const handleNext = () => setCurrentIndex(nextIndex);
    const handlePrev = () => setCurrentIndex(prevIndex);

    return (
        <section className="overflow-hidden flex flex-col z-50 text-white font-sans bg-black w-full min-h-screen relative items-center py-24" id="cinematic-section">
            <AnimatePresence mode="popLayout">
                <motion.img
                    key={currentData.bg}
                    src={currentData.bg}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0 w-full h-full object-cover z-0"
                    alt="Background"
                />
            </AnimatePresence>
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] z-0"></div>

            <div className="z-10 flex-1 flex flex-col md:flex-row md:px-12 gap-8 md:gap-16 pt-8 pr-6 pb-24 pl-6 relative items-center w-full">
                <div className="md:w-1/3 flex flex-col justify-center relative h-full w-full min-h-[400px]">
                    <div className="relative h-48 md:h-64 overflow-hidden flex flex-col justify-center mb-6">
                        <motion.div
                            key={`prev-${prevData.name}`}
                            className="text-3xl md:text-4xl font-semibold text-white/30 uppercase tracking-widest absolute top-0 cursor-pointer hover:text-white/50"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            onClick={handlePrev}
                        >
                            {prevData.name}
                        </motion.div>

                        <motion.div
                            key={`active-${currentData.name}`}
                            className="text-7xl md:text-9xl font-semibold text-white uppercase tracking-tighter absolute top-1/2 -mt-[0.5em] z-10 drop-shadow-2xl"
                            initial={{ opacity: 0, scale: 0.9, y: 0 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                        >
                            {currentData.name}
                        </motion.div>

                        <motion.div
                            key={`next-${nextData.name}`}
                            className="text-3xl md:text-4xl font-semibold text-white/30 uppercase tracking-widest absolute bottom-0 cursor-pointer hover:text-white/50"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            onClick={handleNext}
                        >
                            {nextData.name}
                        </motion.div>
                    </div>

                    <motion.div
                        key={`desc-${currentData.name}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                    >
                        <p className="text-white/80 text-base md:text-lg leading-relaxed max-w-sm mb-8 font-medium">
                            {currentData.desc}
                        </p>
                        <button className={`${currentData.color} hover:brightness-110 text-white rounded-full px-8 py-4 font-semibold text-lg flex items-center gap-3 transition-all duration-300 btn-3d shadow-lg`}>
                            Explore
                            <ArrowRight className="w-5 h-5" strokeWidth={2} />
                        </button>
                    </motion.div>
                </div>

                <div className="md:w-2/3 w-full h-full flex items-center overflow-hidden relative perspective-1000 min-h-[500px]">
                    <div className="flex gap-6 w-full absolute left-0 overflow-x-auto pb-8 snap-x pl-4 scrollbar-hide">
                        {currentData.cards.map((card, i) => (
                            <motion.div
                                key={`${currentData.name}-${i}`}
                                className="flex-shrink-0 w-64 md:w-72 h-[400px] md:h-[450px] relative rounded-3xl overflow-hidden group cursor-pointer shadow-2xl hover-card-3d bg-gray-900 snap-center"
                                initial={{ opacity: 0, x: 50, scale: 0.95 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                transition={{ duration: 0.7, delay: i * 0.1 }}
                            >
                                <img src={card.img} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 group-hover:opacity-100" alt={card.title} />
                                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90"></div>

                                <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                                    <div>
                                        <h4 className="text-white font-semibold text-xl tracking-tight">{card.title}</h4>
                                        <p className="text-white/80 text-sm flex items-center gap-1 font-medium">
                                            <MapPin className="w-3 h-3" strokeWidth={2} /> {card.location}
                                        </p>
                                    </div>
                                    <button className="w-8 h-8 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white text-white hover:text-black transition-all duration-300 shadow-md btn-3d">
                                        <Bookmark className="w-4 h-4" strokeWidth={2} />
                                    </button>
                                </div>

                                <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 shadow-sm">
                                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" strokeWidth={1.5} />
                                    <span className="text-white text-sm font-semibold">{card.rating}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="absolute bottom-6 left-6 right-6 md:bottom-12 md:left-12 md:right-12 z-20 flex justify-between items-center md:pl-[33%]">
                <div className="flex gap-4">
                    <button onClick={handlePrev} className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-md btn-3d">
                        <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
                    </button>
                    <button onClick={handleNext} className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-md btn-3d">
                        <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
                    </button>
                </div>
                <div className="text-white font-mono tracking-widest flex items-center">
                    <span className="text-lg font-semibold">0{currentIndex + 1}</span>
                    <span className="text-white/50 mx-2">—</span>
                    <span className="text-white/50">0{continents.length}</span>
                </div>
            </div>
        </section>
    );
};

export default CinematicCarousel;
