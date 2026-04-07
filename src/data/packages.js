/**
 * Paquetes turísticos - datos para modal y reservas
 */
export const packagesData = [
  {
    id: 'alpes-suizos',
    name: 'Paquete Alpes Suizos',
    destination: 'Alpes suizos, Suiza',
    shortDesc: 'Para los amantes de la adrenalina',
    price: 1899,
    currency: 'USD',
    duration: '7 días / 6 noches',
    includes: [
      'Vuelos ida y vuelta',
      'Alojamiento 4 estrellas',
      'Desayunos incluidos',
      'Guía local en español',
      'Seguro de viaje',
      'Traslados aeropuerto-hotel'
    ],
    itinerary: [
      { day: 1, title: 'Llegada a Zúrich', desc: 'Recepción y traslado al hotel. Tarde libre para explorar.' },
      { day: 2, title: 'Interlaken y Jungfrau', desc: 'Excursión a la región de Interlaken con teleférico a Jungfraujoch.' },
      { day: 3, title: 'Grindelwald', desc: 'Día en Grindelwald con opción de senderismo o deportes de aventura.' },
      { day: 4, title: 'Lago de Lucerna', desc: 'Crucero por el lago y visita a Lucerna.' },
      { day: 5, title: 'Zermatt y Matterhorn', desc: 'Visita a Zermatt con vistas al Cervino.' },
      { day: 6, title: 'Día libre', desc: 'Actividades opcionales o descanso.' },
      { day: 7, title: 'Regreso', desc: 'Traslado al aeropuerto y vuelo de regreso.' }
    ],
    dates: ['15 Mar 2026', '22 Mar 2026', '5 Abr 2026', '19 Abr 2026', '3 May 2026'],
    images: [
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1527668752968-14dc70871833?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'Vive la emoción de los Alpes suizos con paisajes de ensueño, pueblos de cuento y aventuras inolvidables.'
  },
  {
    id: 'marrakech',
    name: 'Paquete Marrakech',
    destination: 'Marrakech, Marruecos',
    shortDesc: 'Piérdete en el color',
    price: 899,
    currency: 'USD',
    duration: '5 días / 4 noches',
    includes: [
      'Vuelos ida y vuelta',
      'Hotel riad en la medina',
      'Media pensión',
      'Visita guiada a la medina y souks',
      'Excursión a los Ouarzazate (opcional)'
    ],
    itinerary: [
      { day: 1, title: 'Llegada a Marrakech', desc: 'Check-in y paseo por la plaza Jemaa el-Fna.' },
      { day: 2, title: 'Medina y souks', desc: 'Visita guiada por la medina, palacios y zocos.' },
      { day: 3, title: 'Jardines Majorelle', desc: 'Jardines y museo bereber. Tarde libre.' },
      { day: 4, title: 'Palacio de la Bahía', desc: 'Historia y arquitectura. Hammam opcional.' },
      { day: 5, title: 'Regreso', desc: 'Traslado al aeropuerto.' }
    ],
    dates: ['20 Mar 2026', '10 Abr 2026', '24 Abr 2026', '8 May 2026'],
    images: [
      'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg',
      'https://images.unsplash.com/photo-1549140602-2a56a4e1b84c?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'Sumérgete en los colores, aromas y sonidos de la ciudad imperial de Marrakech.'
  },
  {
    id: 'gran-barrera',
    name: 'Paquete Gran Barrera de Coral',
    destination: 'Gran Barrera de Coral',
    shortDesc: 'Sumérgete en el jardín de coral',
    price: 1499,
    currency: 'USD',
    duration: '6 días / 5 noches',
    includes: [
      'Vuelos y traslados',
      'Alojamiento en Cairns',
      'Snorkel y equipo',
      'Excursión en barco al arrecife',
      'Entrada al centro de interpretación'
    ],
    itinerary: [
      { day: 1, title: 'Llegada a Cairns', desc: 'Check-in y briefing del viaje.' },
      { day: 2, title: 'Snorkel en el arrecife', desc: 'Día completo de snorkel en aguas cristalinas.' },
      { day: 3, title: 'Segundo día de arrecife', desc: 'Otro punto del arrecife o buceo opcional.' },
      { day: 4, title: 'Daintree Rainforest', desc: 'Excursión a la selva tropical.' },
      { day: 5, title: 'Día libre', desc: 'Playa, compras o descanso.' },
      { day: 6, title: 'Regreso', desc: 'Traslado al aeropuerto.' }
    ],
    dates: ['25 Mar 2026', '12 Abr 2026', '1 May 2026', '15 May 2026'],
    images: [
      'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg',
      'https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'Explora el mayor arrecife de coral del mundo y su vida marina.'
  },
  {
    id: 'maasai-mara',
    name: 'Paquete Maasai Mara',
    destination: 'Maasai Mara, Kenia',
    shortDesc: 'Donde habitan las bestias salvajes',
    price: 2199,
    currency: 'USD',
    duration: '8 días / 7 noches',
    includes: [
      'Vuelos internacionales',
      'Safari en 4x4',
      'Alojamiento en lodge',
      'Pensión completa durante safari',
      'Guía experto en fauna'
    ],
    itinerary: [
      { day: 1, title: 'Nairobi', desc: 'Llegada y noche en Nairobi.' },
      { day: 2, title: 'Ruta a Maasai Mara', desc: 'Traslado al parque con paradas en el camino.' },
      { day: 3, title: 'Safari mañana y tarde', desc: 'Game drives en busca del Big Five.' },
      { day: 4, title: 'Safari completo', desc: 'Día entero en la sabana.' },
      { day: 5, title: 'Village visit', desc: 'Visita cultural a comunidad maasai. Safari tarde.' },
      { day: 6, title: 'Último safari', desc: 'Game drive matutino y salida hacia Nairobi.' },
      { day: 7, title: 'Nairobi', desc: 'Día libre o excursión opcional.' },
      { day: 8, title: 'Regreso', desc: 'Vuelo de regreso.' }
    ],
    dates: ['18 Mar 2026', '1 Abr 2026', '15 Abr 2026', '6 May 2026'],
    images: [
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1547471080-7cb2cb6a5a36?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Vive un safari inolvidable en una de las reservas más emblemáticas de África.'
  },
  {
    id: 'bali',
    name: 'Paquete Bali',
    destination: 'Bali, Indonesia',
    shortDesc: 'Donde el paraíso encuentra la cultura',
    price: 1299,
    currency: 'USD',
    duration: '8 días / 7 noches',
    includes: [
      'Vuelos ida y vuelta',
      'Hoteles 4 estrellas',
      'Desayunos',
      'Tours a templos y arrozales',
      'Traslados privados'
    ],
    itinerary: [
      { day: 1, title: 'Llegada a Bali', desc: 'Traslado al hotel en Ubud o Seminyak.' },
      { day: 2, title: 'Ubud y arrozales', desc: 'Tegalalang y templos de Ubud.' },
      { day: 3, title: 'Templos', desc: 'Tanah Lot y Ulun Danu.' },
      { day: 4, title: 'Costa', desc: 'Playa, surf o relax.' },
      { day: 5, title: 'Ceremonia y cultura', desc: 'Clase de cocina o danza balinesa.' },
      { day: 6, title: 'Día libre', desc: 'Spa, compras o excursión opcional.' },
      { day: 7, title: 'Último día', desc: 'Últimas visitas o descanso.' },
      { day: 8, title: 'Regreso', desc: 'Traslado al aeropuerto.' }
    ],
    dates: ['22 Mar 2026', '5 Abr 2026', '19 Abr 2026', '10 May 2026'],
    images: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'Descubre templos, arrozales y playas en la isla de los dioses.'
  },
  {
    id: 'serengeti',
    name: 'Paquete Serengeti',
    destination: 'Serengeti, Tanzania',
    shortDesc: 'Safari en la llanura infinita',
    price: 2499,
    currency: 'USD',
    duration: '7 días / 6 noches',
    includes: [
      'Vuelos y traslados',
      'Safari en 4x4',
      'Lodge en el parque',
      'Pensión completa',
      'Guía especializado'
    ],
    itinerary: [
      { day: 1, title: 'Arusha', desc: 'Llegada y preparación del safari.' },
      { day: 2, title: 'Serengeti', desc: 'Entrada al parque y primer game drive.' },
      { day: 3, title: 'Serengeti', desc: 'Safari completo (mañana y tarde).' },
      { day: 4, title: 'Serengeti', desc: 'Seguimiento de la migración (según temporada).' },
      { day: 5, title: 'Ngorongoro', desc: 'Cráter de Ngorongoro.' },
      { day: 6, title: 'Regreso a Arusha', desc: 'Último game drive y traslado.' },
      { day: 7, title: 'Vuelo', desc: 'Salida internacional.' }
    ],
    dates: ['20 Mar 2026', '3 Abr 2026', '17 Abr 2026', '8 May 2026'],
    images: [
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1547471080-7cb2cb6a5a36?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Vive el Serengeti con sus grandes manadas y paisajes infinitos.'
  },
  {
    id: 'sahara',
    name: 'Paquete Desierto del Sáhara',
    destination: 'Desierto del Sáhara, Marruecos',
    shortDesc: 'Noches bajo las estrellas',
    price: 799,
    currency: 'USD',
    duration: '4 días / 3 noches',
    includes: [
      'Transporte 4x4',
      'Noche en campamento en el desierto',
      'Cena y desayuno bereber',
      'Paseo en camello al atardecer'
    ],
    itinerary: [
      { day: 1, title: 'Marrakech - Ait Ben Haddou', desc: 'Ruta por el Atlas hasta Ouarzazate.' },
      { day: 2, title: 'Erg Chebbi', desc: 'Llegada al desierto y paseo en camello.' },
      { day: 3, title: 'Amanecer y regreso', desc: 'Amanecer en las dunas y vuelta a Marrakech.' },
      { day: 4, title: 'Llegada a Marrakech', desc: 'Fin del recorrido.' }
    ],
    dates: ['28 Mar 2026', '11 Abr 2026', '25 Abr 2026', '9 May 2026'],
    images: [
      'https://images.unsplash.com/photo-1542401886-65d6c61db217?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Dormir en jaima en las dunas del Sáhara con cena y estrellas.'
  },
  {
    id: 'ciudad-del-cabo',
    name: 'Paquete Ciudad del Cabo',
    destination: 'Ciudad del Cabo, Sudáfrica',
    shortDesc: 'Montaña, mar y vino',
    price: 1599,
    currency: 'USD',
    duration: '6 días / 5 noches',
    includes: [
      'Vuelos',
      'Hotel en zona céntrica',
      'Desayunos',
      'Subida a Table Mountain',
      'Tour por Cape Peninsula'
    ],
    itinerary: [
      { day: 1, title: 'Llegada', desc: 'Check-in y paseo por el Waterfront.' },
      { day: 2, title: 'Table Mountain', desc: 'Teleférico y vistas. Tarde libre.' },
      { day: 3, title: 'Cape Peninsula', desc: 'Cabo de Buena Esperanza y pingüinos.' },
      { day: 4, title: 'Ruta del vino', desc: 'Stellenbosch o Franschhoek.' },
      { day: 5, title: 'Día libre', desc: 'Robben Island opcional o playa.' },
      { day: 6, title: 'Regreso', desc: 'Traslado al aeropuerto.' }
    ],
    dates: ['21 Mar 2026', '4 Abr 2026', '18 Abr 2026', '2 May 2026'],
    images: [
      'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1527004013197-933c4bb611b2?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Combina naturaleza, historia y gastronomía en Ciudad del Cabo.'
  },
  {
    id: 'kyoto',
    name: 'Paquete Kioto',
    destination: 'Kioto, Japón',
    shortDesc: 'Tradición y templos',
    price: 1999,
    currency: 'USD',
    duration: '7 días / 6 noches',
    includes: [
      'Vuelos internacionales',
      'Hotel en Kioto',
      'Desayunos',
      'JR Pass regional (opcional)',
      'Visita a varios templos'
    ],
    itinerary: [
      { day: 1, title: 'Llegada a Kioto', desc: 'Check-in y barrio de Gion.' },
      { day: 2, title: 'Fushimi Inari', desc: 'Templos y torii. Tarde en Kioto.' },
      { day: 3, title: 'Arashiyama', desc: 'Bambú y templos del oeste.' },
      { day: 4, title: 'Kinkaku-ji y Ryoan-ji', desc: 'Pabellón Dorado y jardín de rocas.' },
      { day: 5, title: 'Nara (excursión)', desc: 'Día en Nara, templos y ciervos.' },
      { day: 6, title: 'Día libre', desc: 'Ceremonia del té o compras.' },
      { day: 7, title: 'Regreso', desc: 'Traslado al aeropuerto.' }
    ],
    dates: ['25 Mar 2026', '8 Abr 2026', '22 Abr 2026', '6 May 2026'],
    images: [
      'https://images.unsplash.com/photo-1493780474015-ba834fd0ce2f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Vive la esencia del Japón tradicional en Kioto.'
  },
  {
    id: 'machu-picchu',
    name: 'Paquete Machu Picchu',
    destination: 'Machu Picchu, Perú',
    shortDesc: 'La ciudad perdida',
    price: 1399,
    currency: 'USD',
    duration: '6 días / 5 noches',
    includes: [
      'Vuelos a Cusco',
      'Tren a Aguas Calientes',
      'Entrada y guía en Machu Picchu',
      'Alojamiento en Cusco y Aguas Calientes',
      'Desayunos'
    ],
    itinerary: [
      { day: 1, title: 'Cusco', desc: 'Llegada, aclimatación y centro histórico.' },
      { day: 2, title: 'Valle Sagrado', desc: 'Pisac y Ollantaytambo.' },
      { day: 3, title: 'Tren a Machu Picchu', desc: 'Tren y subida a la ciudadela.' },
      { day: 4, title: 'Machu Picchu', desc: 'Visita guiada completa. Tarde libre.' },
      { day: 5, title: 'Regreso a Cusco', desc: 'Tren y noche en Cusco.' },
      { day: 6, title: 'Vuelo', desc: 'Salida desde Cusco.' }
    ],
    dates: ['18 Mar 2026', '1 Abr 2026', '15 Abr 2026', '29 Abr 2026'],
    images: [
      'https://images.unsplash.com/photo-1526392060635-9d60198d3de3?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1587595431973-160d0b1e1a22?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Descubre la maravilla del mundo inca en Machu Picchu.'
  }
];

/** Mapeo de nombre de destino/card a id de paquete para abrir el modal correcto */
export const destinationToPackageId = {
  'alpes suizos': 'alpes-suizos',
  'alpes suizos, suiza': 'alpes-suizos',
  'marrakech': 'marrakech',
  'marrakech, marruecos': 'marrakech',
  'gran barrera de coral': 'gran-barrera',
  'maasai mara': 'maasai-mara',
  'maasai mara, kenia': 'maasai-mara',
  'bali': 'bali',
  'bali, indonesia': 'bali',
  'serengeti': 'serengeti',
  'desierto del sáhara': 'sahara',
  'sahara': 'sahara',
  'ciudad del cabo': 'ciudad-del-cabo',
  'ciudad del cabo, sudáfrica': 'ciudad-del-cabo',
  'kyoto': 'kyoto',
  'kioto': 'kyoto',
  'kioto, japón': 'kyoto',
  'machu picchu': 'machu-picchu',
  'río de janeiro': 'bali',
  'gran cañón': 'alpes-suizos',
  'sídney': 'gran-barrera',
  'great barrier': 'gran-barrera',
  'gold coast': 'gran-barrera',
  'islas fiyi': 'bali',
  'bora bora': 'bali',
  'auckland': 'gran-barrera',
  'chiang mai': 'bali'
};

export function getPackageById(id) {
  return packagesData.find((p) => p.id === id) || null;
}

export function getPackageByDestinationName(name) {
  const normalized = (name || '').toLowerCase().trim();
  const id = destinationToPackageId[normalized];
  if (id) return getPackageById(id);
  return packagesData[0];
}
