import { packagesData } from './packages';

const TYPES = { PAQUETE: 'paquete', VIAJE: 'viaje', HOTEL: 'hotel' };

/** Items para el buscador: paquetes + viajes + hoteles (normalizados para la grid) */
function buildSearchItems() {
  const items = [];

  packagesData.forEach((p) => {
    items.push({
      id: p.id,
      type: TYPES.PAQUETE,
      title: p.name,
      subtitle: p.destination,
      price: p.price,
      currency: p.currency,
      image: p.images[0],
      packageId: p.id
    });
  });

  const viajes = [
    { title: 'Ruta por Islandia', subtitle: 'Islandia', price: 2299, image: 'https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&fit=crop&q=80&w=800' },
    { title: 'Tour Grecia clásica', subtitle: 'Atenas y islas', price: 1199, image: 'https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?auto=format&fit=crop&q=80&w=800' },
    { title: 'Escapada Roma y Florencia', subtitle: 'Italia', price: 999, image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&q=80&w=800' },
    { title: 'Ruta 66 en coche', subtitle: 'Estados Unidos', price: 1899, image: 'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&q=80&w=800' },
    { title: 'Patagonia aventura', subtitle: 'Argentina y Chile', price: 2499, image: 'https://images.unsplash.com/photo-1580234811497-9d2154a0938d?auto=format&fit=crop&q=80&w=800' },
    { title: 'Vietnam completo', subtitle: 'Vietnam', price: 1399, image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=800' },
    { title: 'Egipto y Nilo', subtitle: 'Egipto', price: 1599, image: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&q=80&w=800' },
    { title: 'Noruega fiordos', subtitle: 'Noruega', price: 2199, image: 'https://images.unsplash.com/photo-1523464862212-d6631d073194?auto=format&fit=crop&q=80&w=800' },
    { title: 'Costa Rica naturaleza', subtitle: 'Costa Rica', price: 1299, image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800' },
    { title: 'India norte', subtitle: 'India', price: 1099, image: 'https://images.unsplash.com/photo-1524496121114-9a0a3b1b8b2b?auto=format&fit=crop&q=80&w=800' }
  ];
  viajes.forEach((v, i) => {
    items.push({
      id: `viaje-${i}`,
      type: TYPES.VIAJE,
      title: v.title,
      subtitle: v.subtitle,
      price: v.price,
      currency: 'USD',
      image: v.image,
      packageId: null
    });
  });

  const hoteles = [
    { title: 'Ritz Paris', subtitle: 'París, Francia', price: 450, image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=800' },
    { title: 'Marina Bay Sands', subtitle: 'Singapur', price: 380, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800' },
    { title: 'Burj Al Arab', subtitle: 'Dubái', price: 1200, image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=800' },
    { title: 'Amangiri', subtitle: 'Utah, EE.UU.', price: 2200, image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&q=80&w=800' },
    { title: 'Hotel del Coronado', subtitle: 'San Diego', price: 320, image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&q=80&w=800' },
    { title: 'Four Seasons Bali', subtitle: 'Bali, Indonesia', price: 580, image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=800' },
    { title: 'Mandarin Oriental', subtitle: 'Bangkok', price: 420, image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800' },
    { title: 'Belmond Machu Picchu', subtitle: 'Perú', price: 890, image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80&w=800' },
    { title: 'Soneva Fushi', subtitle: 'Maldivas', price: 950, image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=800' },
    { title: 'Ice Hotel', subtitle: 'Jukkasjärvi, Suecia', price: 520, image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800' },
    { title: 'Giraffe Manor', subtitle: 'Nairobi, Kenia', price: 680, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800' },
    { title: 'Cave Resort Santorini', subtitle: 'Grecia', price: 390, image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800' }
  ];
  hoteles.forEach((h, i) => {
    items.push({
      id: `hotel-${i}`,
      type: TYPES.HOTEL,
      title: h.title,
      subtitle: h.subtitle,
      price: h.price,
      currency: 'USD',
      image: h.image,
      packageId: null
    });
  });

  return items;
}

export const searchItems = buildSearchItems();
export const searchTypes = TYPES;
