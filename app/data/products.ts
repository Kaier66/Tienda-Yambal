export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: "facial" | "perfumes" | "maquillaje" | "bloqueadores";
  price: number;
  originalPrice?: number;
  tag?: string;
  description: string;
  rating: number;
  imageEmoji: string;
  badge?: string;
}

export const YANBAL_PRODUCTS: Product[] = [
  {
    id: "total-block-100",
    name: "Total Block SPF 100",
    subtitle: "Protector Solar Dermatológico Multibeneficio",
    category: "bloqueadores",
    price: 69.00,
    originalPrice: 95.00,
    tag: "Más Vendido",
    description: "Máxima protección contra el 100% de los rayos dañinos (UVA, UVB, Luz Azul y radicales libres). Textura ligera y rápida absorción.",
    rating: 4.9,
    imageEmoji: "☀️",
    badge: "Top Ventas"
  },
  {
    id: "total-block-fluido-matificante",
    name: "Total Block Fluido Matificante SPF 50+",
    subtitle: "Protector Facial Toque Seco",
    category: "bloqueadores",
    price: 62.00,
    originalPrice: 85.00,
    tag: "Antibrillo",
    description: "Especialmente formulado para el rostro. Controla el brillo hasta por 12 horas, dejando un acabado mate sedoso sin efecto blanco.",
    rating: 4.8,
    imageEmoji: "🧴",
    badge: "Efecto Mate"
  },
  {
    id: "total-block-dermo",
    name: "Total Block Dermo-Protección SPF 50+",
    subtitle: "Emulsión Facial Hidratante Pieles Sensibles",
    category: "bloqueadores",
    price: 64.00,
    originalPrice: 88.00,
    tag: "Dermo-Cuidado",
    description: "Fórmula de alta tolerancia con activos hidratantes y calmantes. Ideal para uso diario en todo tipo de piel, incluso sensible.",
    rating: 4.9,
    imageEmoji: "🛡️"
  },
  {
    id: "suero-concentrado-lift",
    name: "Suero Antiarrugas Efecto Lift",
    subtitle: "Con Bakuchiol y Péptidos Tensores",
    category: "facial",
    price: 89.00,
    originalPrice: 130.00,
    tag: "Tratamiento Pro",
    description: "Tratamiento intensivo con alternativa natural al retinol (Bakuchiol). Reafirma, atenúa líneas de expresión y mejora la elasticidad.",
    rating: 5.0,
    imageEmoji: "✨",
    badge: "Fórmula Avanzada"
  },
  {
    id: "suero-hidrata-concentrado",
    name: "Suero Hidratante Concentrado",
    subtitle: "Ácido Hialurónico 3.5% Complex",
    category: "facial",
    price: 79.00,
    originalPrice: 115.00,
    tag: "Hidratación 24H",
    description: "Rellena visiblemente la piel y aporta una hidratación profunda y continua durante todo el día. Deja el rostro fresco y radiante.",
    rating: 4.9,
    imageEmoji: "💧"
  },
  {
    id: "perfect-balance",
    name: "Perfect Balance Crema Matificante",
    subtitle: "Hidratante con Ácido Salicílico y Niacinamida",
    category: "facial",
    price: 55.00,
    originalPrice: 75.00,
    tag: "Piel Mixta/Grasa",
    description: "Equilibra la hidratación mientras minimiza la apariencia de poros y previene impurezas sin resecar.",
    rating: 4.7,
    imageEmoji: "🌿"
  },
  {
    id: "mascarilla-facial-reafirmante",
    name: "Mascarilla Facial Reafirmante Hidratante",
    subtitle: "Doble Acción Rejuvenecedora",
    category: "facial",
    price: 48.00,
    originalPrice: 68.00,
    tag: "Spa en Casa",
    description: "Brinda un efecto tensor inmediato y nutrición profunda. Recupera la luminosidad y frescura natural de tu cutis.",
    rating: 4.8,
    imageEmoji: "🌸"
  },
  {
    id: "serum-primer-antiedad",
    name: "Serum Primer Antiedad",
    subtitle: "Preparador de Piel con Ácido Hialurónico",
    category: "maquillaje",
    price: 58.00,
    originalPrice: 82.00,
    tag: "Acabado Perfecto",
    description: "Prepara y alisa la textura de la piel antes de la base, prolongando la duración del maquillaje y difuminando poros.",
    rating: 4.9,
    imageEmoji: "💎"
  },
  {
    id: "temptation-eau-de-parfum",
    name: "Temptation Eau de Parfum",
    subtitle: "Fragancia Oriental Seductora para Mujer",
    category: "perfumes",
    price: 119.00,
    originalPrice: 165.00,
    tag: "Ícono Yanbal",
    description: "Un aroma legendario y provocativo con exóticas flores de naranja, rosa de Bulgaria y toques especiados de clavo.",
    rating: 5.0,
    imageEmoji: "👑",
    badge: "Perfume Estrella"
  },
  {
    id: "lessence-spray-vitalidad",
    name: "L'Éssence Cologne en Spray",
    subtitle: "Agua de Colonia Floral y Refrescante",
    category: "perfumes",
    price: 49.00,
    originalPrice: 70.00,
    tag: "Uso Diario",
    description: "Una explosión de vitalidad y frescura con delicadas notas florales. Ideal para rociar en todo el cuerpo tras la ducha.",
    rating: 4.8,
    imageEmoji: "🌺"
  },
  {
    id: "dulce-vanidad-parfum",
    name: "Dulce Vanidad / Ccori Cristal",
    subtitle: "Aroma Dulce Oriental y Femenino",
    category: "perfumes",
    price: 105.00,
    originalPrice: 150.00,
    tag: "Elegancia Pura",
    description: "Fascinante combinación de notas de vainilla, flores blancas y maderas preciosas para mujeres con estilo y carisma.",
    rating: 4.9,
    imageEmoji: "🔮"
  },
  {
    id: "hydra-lip-liquido-mate",
    name: "Hydra-Lip Labial Líquido Mate",
    subtitle: "Larga Duración Intransferible",
    category: "maquillaje",
    price: 36.00,
    originalPrice: 52.00,
    tag: "Sin Transferencia",
    description: "Color intenso de alta cobertura con acabado mate terciopelo que no reseca los labios. Disponible en tonos nude, rosas y rojos.",
    rating: 4.9,
    imageEmoji: "💄",
    badge: "Colección Completa"
  },
  {
    id: "base-liquida-antiedad",
    name: "Base Líquida Antiedad Elixir",
    subtitle: "Efecto Tensor y Cobertura Media-Alta",
    category: "maquillaje",
    price: 72.00,
    originalPrice: 98.00,
    tag: "Tratamiento + Color",
    description: "Combina el poder rejuvenecedor del extracto de uva con pigmentos ultraligeros que dejan un cutis luminoso y uniforme.",
    rating: 4.8,
    imageEmoji: "🎨"
  },
  {
    id: "polvos-compactos-antiedad",
    name: "Polvos Compactos Antiedad con Espejo",
    subtitle: "Acabado Mate Sedoso y Protección SPF 12",
    category: "maquillaje",
    price: 59.00,
    originalPrice: 80.00,
    tag: "Alta Definición",
    description: "Fórmula micronizada que sella la base sin acartonar, disimula líneas finas y viene en elegante polvera con espejo.",
    rating: 4.8,
    imageEmoji: "🪞"
  },
  {
    id: "rubor-compacto",
    name: "Rubor en Polvo Satín",
    subtitle: "Color Natural y Luminosidad para Mejillas",
    category: "maquillaje",
    price: 52.00,
    originalPrice: 72.00,
    tag: "Tono Rosado",
    description: "Textura ultrafina que se funde perfectamente con la piel, aportando un rubor juvenil y radiante.",
    rating: 4.7,
    imageEmoji: "🎀"
  },
  {
    id: "corrector-en-barra-full-cover",
    name: "Corrector en Barra Full Cover",
    subtitle: "Oculta Ojeras e Imperfecciones al Instante",
    category: "maquillaje",
    price: 38.00,
    originalPrice: 54.00,
    tag: "Cobertura Total",
    description: "Fórmula cremosa en barra retráctil de fácil aplicación que se difumina sin marcar arruguitas.",
    rating: 4.8,
    imageEmoji: "🪄"
  },
  {
    id: "barra-multiuso-ya",
    name: "Barra Multiuso 'Ya!' Yanbal",
    subtitle: "Color para Labios, Ojos y Mejillas",
    category: "maquillaje",
    price: 32.00,
    originalPrice: 45.00,
    tag: "Práctico & Rápido",
    description: "El producto infaltable en tu cartera. Desliza y difumina con los dedos para un look fresco en segundos.",
    rating: 4.7,
    imageEmoji: "⚡"
  }
];

export const CATEGORIES = [
  { id: "all", label: "Todos los Productos" },
  { id: "facial", label: "Cuidado Facial" },
  { id: "bloqueadores", label: "Total Block & Solares" },
  { id: "perfumes", label: "Perfumes & Colonias" },
  { id: "maquillaje", label: "Maquillaje & Labios" },
];
