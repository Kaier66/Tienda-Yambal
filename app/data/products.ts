export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: "perfumes-mujer" | "perfumes-hombre" | "bienestar" | "cuidado" | "labiales";
  price: number;
  originalPrice?: number;
  tag?: string;
  description: string;
  rating: number;
  imageEmoji: string;
  badge?: string;
}

export const YANBAL_PRODUCTS: Product[] = [
  // --- PERFUMES MUJER ---
  {
    id: "ccori-parfum",
    name: "Ccori Parfum",
    subtitle: "Elixir Oriental Dulce de Puro Oro",
    category: "perfumes-mujer",
    price: 135.00,
    originalPrice: 190.00,
    tag: "Joya Yanbal",
    description: "La joya de la perfumería Yanbal. Sofisticadas notas de rosa de Damasco, flor de azahar y vainilla en un frasco bañado en oro.",
    rating: 5.0,
    imageEmoji: "👑",
    badge: "Joya Yanbal"
  },
  {
    id: "temptation-eau-de-parfum",
    name: "Temptation Eau de Parfum",
    subtitle: "Aroma Seductor Oriental Floral Mujer",
    category: "perfumes-mujer",
    price: 119.00,
    originalPrice: 165.00,
    tag: "Ícono Femenino",
    description: "El ícono absoluto de seducción de Yanbal. Flores de naranja, rosas búlgaras y un toque tentador de especias y clavo.",
    rating: 5.0,
    imageEmoji: "🌹",
    badge: "Más Vendido"
  },
  {
    id: "temptation-mystic",
    name: "Temptation Mystic Eau de Parfum",
    subtitle: "Misterio y Sensualidad en Frasco Rojo Rubí",
    category: "perfumes-mujer",
    price: 125.00,
    originalPrice: 175.00,
    tag: "Edición Mística",
    description: "Una combinación misteriosa y adictiva con cereza negra, café tostado y flor de noche. Para mujeres audaces e inolvidables.",
    rating: 4.9,
    imageEmoji: "🍷",
    badge: "Edición Mística"
  },
  {
    id: "osadia-mujer",
    name: "Osadía Eau de Parfum Mujer",
    subtitle: "Aroma Frutal Provocativo y Alegre",
    category: "perfumes-mujer",
    price: 109.00,
    originalPrice: 155.00,
    tag: "Encanto Latino",
    description: "Chispeantes notas de maracuyá, granada y destellos de flor de jacarandá. Irradia encanto latino, vitalidad y magnetismo.",
    rating: 4.9,
    imageEmoji: "💖",
    badge: "Super Popular"
  },
  {
    id: "dulce-vanidad",
    name: "Dulce Vanidad Eau de Parfum",
    subtitle: "Vainilla Sensual y Flores Blancas",
    category: "perfumes-mujer",
    price: 105.00,
    originalPrice: 150.00,
    tag: "Dulce & Coqueta",
    description: "Dulce, moderna y coqueta. Notas deliciosas de néctar de durazno, vainilla de Madagascar y acordes florales en frasco morado joya.",
    rating: 4.8,
    imageEmoji: "🔮"
  },
  {
    id: "xiss-eau-de-toilette",
    name: "Xiss / Xiss Active Colonia",
    subtitle: "Frescura Juvenil y Dinámica",
    category: "perfumes-mujer",
    price: 55.00,
    originalPrice: 78.00,
    tag: "Juvenil",
    description: "Aroma fresco y vibrante con notas florales frutales, ideal para chicas jóvenes, la universidad o salidas casuales de diario.",
    rating: 4.8,
    imageEmoji: "🎀"
  },

  // --- PERFUMES HOMBRE ---
  {
    id: "ohm-eau-de-parfum",
    name: "Ohm Eau de Parfum Hombre",
    subtitle: "Herbal Fresco • El Perfume Nº1 de Hombre",
    category: "perfumes-hombre",
    price: 125.00,
    originalPrice: 175.00,
    tag: "Nº 1 Hombre",
    description: "El aroma del hombre exitoso y familiar. Notas frescas de lavanda, salvia y toronja con un fondo maderoso inconfundible.",
    rating: 5.0,
    imageEmoji: "🌊",
    badge: "Nº 1 Hombre"
  },
  {
    id: "arom-absolute",
    name: "Arom Absolute Eau de Parfum",
    subtitle: "Maderoso Especiado para el Hombre Exigente",
    category: "perfumes-hombre",
    price: 115.00,
    originalPrice: 165.00,
    tag: "Elegancia Pura",
    description: "Carácter, distinción y fuerza. Exquisita fusión de cardamomo, cedro rojo y maderas ambaradas en frasco azul profundo.",
    rating: 4.9,
    imageEmoji: "🔷",
    badge: "Top Ventas"
  },
  {
    id: "solo-elixir",
    name: "Solo Elixir Parfum Hombre",
    subtitle: "Elegancia Pura y Seducción Masculina",
    category: "perfumes-hombre",
    price: 129.00,
    originalPrice: 180.00,
    tag: "Alta Concentración",
    description: "Notas de cuero fino, humo de tabaco dorado y ciruela pasa. Para el hombre seguro, distinguido y magnético.",
    rating: 4.9,
    imageEmoji: "⚜️",
    badge: "Alta Gama"
  },
  {
    id: "temptation-black",
    name: "Temptation Black Eau de Parfum",
    subtitle: "Seducción Intensa Nocturna para Hombre",
    category: "perfumes-hombre",
    price: 119.00,
    originalPrice: 165.00,
    tag: "Seductor Nocturno",
    description: "Aroma amaderado oriental con pimienta negra, canela aromática y maderas ahumadas. Totalmente irresistible.",
    rating: 4.9,
    imageEmoji: "🖤"
  },
  {
    id: "dendur-parfum",
    name: "Dendur Eau de Parfum Hombre",
    subtitle: "Espíritu Libre y Aventurero",
    category: "perfumes-hombre",
    price: 109.00,
    originalPrice: 155.00,
    tag: "Aventurero",
    description: "Especias orientales con jengibre cálido, pimienta negra y hojas de tabaco. Para hombres apasionados por los desafíos.",
    rating: 4.8,
    imageEmoji: "🔥"
  },
  {
    id: "jaque-parfum",
    name: "Jaque Eau de Parfum Hombre",
    subtitle: "El Aroma del Estratega y Ganador",
    category: "perfumes-hombre",
    price: 112.00,
    originalPrice: 160.00,
    tag: "Estratega",
    description: "Aroma maderoso aromático con azafrán, notas de roble y cardamomo. Imponente, sofisticado y duradero.",
    rating: 4.8,
    imageEmoji: "♟️"
  },
  {
    id: "xool-active",
    name: "Xool Active Colonia Spray",
    subtitle: "Energía Cítrica Extrema para el Día a Día",
    category: "perfumes-hombre",
    price: 58.00,
    originalPrice: 82.00,
    tag: "Energía Fresca",
    description: "Explosión cítrica y refrescante con notas de bergamota marina y menta verde. Ideal para deportistas y uso diario.",
    rating: 4.7,
    imageEmoji: "⚡"
  },

  // --- BIENESTAR & COLONIAS ---
  {
    id: "eau-vitale-te-verde",
    name: "Eau Vitale Té Verde Colonia",
    subtitle: "Aromaterapia Antiestrés y Serenidad",
    category: "bienestar",
    price: 49.00,
    originalPrice: 72.00,
    tag: "Antiestrés",
    description: "Con aceites esenciales 100% naturales de té verde y limón. Alivia la tensión, renueva la mente y aporta calma.",
    rating: 4.9,
    imageEmoji: "🍵",
    badge: "Antiestrés"
  },
  {
    id: "eau-vitale-lavanda",
    name: "Eau Vitale Lavanda Colonia",
    subtitle: "Aromaterapia Relajante para el Descanso",
    category: "bienestar",
    price: 49.00,
    originalPrice: 72.00,
    tag: "Relajación",
    description: "Aroma puro de lavanda francesa que induce al descanso y desconecta la mente después de un día intenso.",
    rating: 4.9,
    imageEmoji: "🪻",
    badge: "Para Dormir"
  },
  {
    id: "eau-vitale-neroli",
    name: "Eau Vitale Neroli Colonia",
    subtitle: "Energía Positiva y Optimismo",
    category: "bienestar",
    price: 49.00,
    originalPrice: 72.00,
    tag: "Energía",
    description: "Flores de neroli y frutos cítricos que recargan tu ánimo y llenan tu día de vitalidad y buena energía.",
    rating: 4.8,
    imageEmoji: "🍊",
    badge: "Buena Vibra"
  },
  {
    id: "mix-and-chic-berry-tonic",
    name: "Mix & Chic Berry Tonic Body Splash",
    subtitle: "Rocío Corporal Frutal con Frutos Rojos",
    category: "bienestar",
    price: 38.00,
    originalPrice: 55.00,
    tag: "Frutos Rojos",
    description: "Deliciosa bruma con aroma a frambuesas, moras y arándanos. Refresca e hidrata el cuerpo con una fragancia dulce y juguetona.",
    rating: 4.8,
    imageEmoji: "🫐",
    badge: "Super Frutal"
  },

  // --- CUIDADO PERSONAL & DESODORANTES ---
  {
    id: "effective-original-rollon",
    name: "Desodorante Effective Original Roll-On",
    subtitle: "48 Horas de Máxima Protección Antitranspirante",
    category: "cuidado",
    price: 16.00,
    originalPrice: 24.00,
    tag: "Básico Familiar",
    description: "Fórmula 0% alcohol que protege contra el sudor y mal olor sin irritar. El desodorante favorito de las familias peruanas.",
    rating: 4.9,
    imageEmoji: "🧴",
    badge: "Básico Yanbal"
  },
  {
    id: "effective-aclarante-rollon",
    name: "Desodorante Effective Aclarante Roll-On",
    subtitle: "Recupera el Tono Natural de las Axilas",
    category: "cuidado",
    price: 18.00,
    originalPrice: 26.00,
    tag: "Aclarante",
    description: "Con activos aclarantes de origen natural y perlas iluminadoras. Unifica el tono de la piel en pocas semanas.",
    rating: 4.9,
    imageEmoji: "🌸",
    badge: "Efecto Aclarante"
  },
  {
    id: "effective-brisa-floral",
    name: "Desodorante Effective Brisa Floral Roll-On",
    subtitle: "Protección 48H con Aroma Floral Suave",
    category: "cuidado",
    price: 16.00,
    originalPrice: 24.00,
    tag: "Floral Suave",
    description: "Combina la máxima eficacia antitranspirante con una fragancia femenina y delicada que perdura todo el día.",
    rating: 4.8,
    imageEmoji: "🌺"
  },
  {
    id: "desodorante-gaia",
    name: "Desodorante Gaïa Antitranspirante Roll-On",
    subtitle: "Con el Aroma del Icónico Perfume Gaïa",
    category: "cuidado",
    price: 19.00,
    originalPrice: 28.00,
    tag: "Perfume Gaïa",
    description: "Protección antitranspirante 48h perfumada con las sofisticadas notas de flor de jacarandá, magnolia y orquídeas.",
    rating: 4.9,
    imageEmoji: "💐"
  },
  {
    id: "effective-aclarante-aerosol",
    name: "Desodorante Effective Aclarante en Aerosol",
    subtitle: "Secado Rápido y Piel Visiblemente Más Clara",
    category: "cuidado",
    price: 26.00,
    originalPrice: 38.00,
    tag: "Toque Seco",
    description: "Formato aerosol toque seco con extracto de uva blanca y niacinamida. Sensación invisible y protección continua 48 horas.",
    rating: 4.8,
    imageEmoji: "💨",
    badge: "Spray Seco"
  },
  {
    id: "total-block-spf-100-gold",
    name: "Total Block SPF 100 Protector Solar",
    subtitle: "Protección Dermatológica Nº1 del Perú",
    category: "cuidado",
    price: 69.00,
    originalPrice: 95.00,
    tag: "Nº 1 en Perú",
    description: "Protege contra el 100% de los rayos dañinos (UVA, UVB, Luz Azul y radicales libres). Resistente al agua y al sudor.",
    rating: 5.0,
    imageEmoji: "☀️",
    badge: "Nº 1 en Perú"
  },
  {
    id: "ccori-locion-corporal",
    name: "Loción Perfumada Corporal Ccori",
    subtitle: "Hidratación Sedosa con Aroma Ccori",
    category: "cuidado",
    price: 42.00,
    originalPrice: 60.00,
    tag: "Lujo Corporal",
    description: "Hidrata profundamente la piel dejando un tacto suave de terciopelo y la inconfundible estela dorada de Ccori.",
    rating: 4.8,
    imageEmoji: "✨"
  },

  // --- LABIALES & MAQUILLAJE ---
  {
    id: "ya-crayon-labial-mate",
    name: "Ya! Crayón Labial Larga Duración",
    subtitle: "Color Intenso: Vino Profundo, Cereza, Caramelo",
    category: "labiales",
    price: 24.00,
    originalPrice: 35.00,
    tag: "Pack Tonos",
    description: "Formato crayón retráctil súper práctico. Delinea y rellena con alta pigmentación cremosa que dura por horas sin resecar.",
    rating: 4.9,
    imageEmoji: "💄",
    badge: "Pack Especial"
  }
];

export const CATEGORIES = [
  { id: "all", label: "Todos los Productos" },
  { id: "perfumes-mujer", label: "Perfumes Mujer" },
  { id: "perfumes-hombre", label: "Perfumes Hombre" },
  { id: "bienestar", label: "Eau Vitale & Body Splash" },
  { id: "cuidado", label: "Desodorantes & Total Block" },
  { id: "labiales", label: "Labiales Ya!" },
];
