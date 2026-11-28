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
  featuredInCatalog?: boolean;
}

export const YANBAL_PRODUCTS: Product[] = [
  // ==========================================
  // LOS 9 PERFUMES DE LA IMAGEN DE CATÁLOGO (3x3)
  // ==========================================
  {
    id: "osadia-mujer",
    name: "Osadía Eau de Parfum Mujer",
    subtitle: "Frutal Provocativo • Maracuyá & Granada",
    category: "perfumes-mujer",
    price: 109.00,
    originalPrice: 155.00,
    tag: "Encanto Latino",
    description: "Chispeantes notas de maracuyá, granada y destellos de flor de jacarandá. Irradia encanto latino, vitalidad y magnetismo.",
    rating: 4.9,
    imageEmoji: "💖",
    badge: "Catálogo Oficial",
    featuredInCatalog: true
  },
  {
    id: "xiss-eau-de-toilette",
    name: "Xiss / Xiss Active Colonia",
    subtitle: "Frescura Juvenil y Dinámica en Dúo",
    category: "perfumes-mujer",
    price: 55.00,
    originalPrice: 78.00,
    tag: "Juvenil",
    description: "Aroma fresco y vibrante con notas florales frutales, ideal para chicas jóvenes, la universidad o salidas casuales de diario.",
    rating: 4.8,
    imageEmoji: "🎀",
    badge: "Catálogo Oficial",
    featuredInCatalog: true
  },
  {
    id: "dulce-vanidad",
    name: "Dulce Vanidad Eau de Parfum",
    subtitle: "Vainilla Sensual y Flores Blancas",
    category: "perfumes-mujer",
    price: 105.00,
    originalPrice: 150.00,
    tag: "Dulce & Coqueta",
    description: "Dulce, moderna y coqueta. Deliciosas notas de néctar de durazno, vainilla de Madagascar y acordes florales en elegante frasco morado.",
    rating: 4.8,
    imageEmoji: "🔮",
    badge: "Catálogo Oficial",
    featuredInCatalog: true
  },
  {
    id: "solo-elixir",
    name: "Solo Elixir Parfum Hombre",
    subtitle: "Elegancia Pura, Cuero Fino y Ciruela",
    category: "perfumes-hombre",
    price: 129.00,
    originalPrice: 180.00,
    tag: "Alta Concentración",
    description: "Notas de cuero fino, humo de tabaco dorado y ciruela pasa. Para el hombre seguro, distinguido y magnético.",
    rating: 4.9,
    imageEmoji: "⚜️",
    badge: "Catálogo Oficial",
    featuredInCatalog: true
  },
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
    badge: "Catálogo Oficial",
    featuredInCatalog: true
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
    imageEmoji: "⚡",
    badge: "Catálogo Oficial",
    featuredInCatalog: true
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
    imageEmoji: "🖤",
    badge: "Catálogo Oficial",
    featuredInCatalog: true
  },
  {
    id: "dendur-parfum",
    name: "Dendur Eau de Parfum Hombre",
    subtitle: "Espíritu Libre, Jengibre y Ámbar",
    category: "perfumes-hombre",
    price: 109.00,
    originalPrice: 155.00,
    tag: "Aventurero",
    description: "Especias orientales con jengibre cálido, pimienta negra y hojas de tabaco. Para hombres apasionados por los desafíos.",
    rating: 4.8,
    imageEmoji: "🔥",
    badge: "Catálogo Oficial",
    featuredInCatalog: true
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
    imageEmoji: "♟️",
    badge: "Catálogo Oficial",
    featuredInCatalog: true
  },

  // ==========================================
  // OTRAS JOYAS Y FAVORITOS YANBAL
  // ==========================================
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
    name: "Temptation Eau de Parfum Clásico",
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
  },
  {
    id: "sentiva-extracto-divino",
    name: "Sentiva Extracto Divino Rostro",
    subtitle: "Tratamiento Antiedad Global con Cáliz de Uva",
    category: "cuidado",
    price: 139.00,
    originalPrice: 195.00,
    tag: "Lujo Yanbal",
    description: "La joya antiedad de Yanbal con cáliz de uva. Actúa contra los 10 signos del envejecimiento con efecto tensor y nutrición profunda.",
    rating: 5.0,
    imageEmoji: "🏺",
    badge: "Línea Divina"
  }
];

export const CATEGORIES = [
  { id: "all", label: "Catálogo Completo" },
  { id: "perfumes-mujer", label: "Perfumes Mujer" },
  { id: "perfumes-hombre", label: "Perfumes Hombre" },
  { id: "cuidado", label: "Total Block & Desodorantes" },
  { id: "bienestar", label: "Eau Vitale & Bienestar" },
  { id: "labiales", label: "Labiales Ya!" },
];
