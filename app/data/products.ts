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
  // Productos de la Imagen Principal (Pedestal de Piedra)
  {
    id: "sentiva-extracto-divino",
    name: "Sentiva Extracto Divino Rostro",
    subtitle: "Tratamiento Antiedad Global Multiacción",
    category: "facial",
    price: 139.00,
    originalPrice: 195.00,
    tag: "Lujo Yanbal",
    description: "La joya antiedad de Yanbal con cáliz de uva. Actúa contra los 10 signos del envejecimiento: firmeza, arrugas, luminosidad, nutrición y efecto tensor.",
    rating: 5.0,
    imageEmoji: "🏺",
    badge: "Línea Divina"
  },
  {
    id: "mascarilla-purificante-detox",
    name: "Mascarilla Purificante Detox Facial",
    subtitle: "Carbón Activo y Arcilla Blanca Matificante",
    category: "facial",
    price: 46.00,
    originalPrice: 65.00,
    tag: "Control Grasa",
    description: "Limpia y desintoxica profundamente los poros en 15 minutos. Remueve impurezas, puntos negros y controla el brillo dejando la piel limpia y suave.",
    rating: 4.9,
    imageEmoji: "🖤",
    badge: "Favorito Detox"
  },
  {
    id: "exfoliante-facial-energizante",
    name: "Exfoliante Facial Energizante",
    subtitle: "Con Mentol Refrescante y Semillas Naturales",
    category: "facial",
    price: 44.00,
    originalPrice: 62.00,
    tag: "Frescura Total",
    description: "Exfoliación suave pero efectiva que renueva la textura del cutis. El mentol revitaliza la piel apagada y cansada al instante.",
    rating: 4.8,
    imageEmoji: "❄️",
    badge: "Efecto Frío"
  },
  {
    id: "microexfoliante-alisa-lineas",
    name: "Microexfoliante Alisa Líneas & Renueva",
    subtitle: "Renovador Facial con Ácido Glicólico",
    category: "facial",
    price: 52.00,
    originalPrice: 74.00,
    tag: "Efecto Peeling",
    description: "Microdermoabrasión en casa que afina la textura cutánea, desvanece manchas superficiales y alisa visiblemente las líneas finas de expresión.",
    rating: 4.9,
    imageEmoji: "✨",
    badge: "Peeling Suave"
  },
  {
    id: "mascarilla-facial-reafirmante",
    name: "Mascarilla Facial Reafirmante Hidratante",
    subtitle: "Efecto Tensor y Luminosidad Inmediata",
    category: "facial",
    price: 48.00,
    originalPrice: 68.00,
    tag: "Spa en Casa",
    description: "Tratamiento intensivo en crema rosa que nutre, aporta elasticidad y deja un brillo saludable de piel descansada.",
    rating: 4.8,
    imageEmoji: "🌸",
    badge: "Top Ventas"
  },
  {
    id: "oleo-reparador-intensivo",
    name: "Suero Óleo Reparador Intensivo",
    subtitle: "Concentrado con 9 Aceites Naturales Botánicos",
    category: "facial",
    price: 89.00,
    originalPrice: 125.00,
    tag: "Nutrición Pura",
    description: "Gotas de juventud con aceites de chía, jojoba, aguacate y rosa mosqueta. Repara la barrera cutánea sin dejar sensación grasa.",
    rating: 5.0,
    imageEmoji: "💧",
    badge: "Gotas de Juventud"
  },
  {
    id: "mascara-ultra-definicion",
    name: "Máscara de Pestañas Ultra Definición",
    subtitle: "Largo Extremo y Cero Grumos",
    category: "maquillaje",
    price: 38.00,
    originalPrice: 55.00,
    tag: "Mirada Impacto",
    description: "Separa y alarga cada pestaña desde la raíz hasta las puntas con su cepillo de precisión. Resistente al agua y de larga duración.",
    rating: 4.9,
    imageEmoji: "👁️",
    badge: "Ultra Long"
  },
  {
    id: "hydra-lip-larga-duracion-barra",
    name: "Hydra-Lip Labial Larga Duración en Barra",
    subtitle: "Color Intenso e Hidratación Continua",
    category: "maquillaje",
    price: 36.00,
    originalPrice: 50.00,
    tag: "Larga Duración",
    description: "Labial cremoso en barra de acabado mate aterciopelado. Pigmentación de alto impacto que cuida y suaviza tus labios durante el día.",
    rating: 4.8,
    imageEmoji: "💄",
    badge: "Imperdible"
  },

  // Protectores Solares y Cuidado Icónico
  {
    id: "total-block-100",
    name: "Total Block SPF 100",
    subtitle: "Protector Solar Dermatológico Multibeneficio",
    category: "bloqueadores",
    price: 69.00,
    originalPrice: 95.00,
    tag: "Nº 1 en Perú",
    description: "Máxima protección contra el 100% de los rayos dañinos (UVA, UVB, Luz Azul y radicales libres). Textura ligera y rápida absorción.",
    rating: 4.9,
    imageEmoji: "☀️",
    badge: "N° 1 en Ventas"
  },
  {
    id: "total-block-fluido-matificante",
    name: "Total Block Fluido Matificante SPF 50+",
    subtitle: "Protector Facial Toque Seco Antibrillo",
    category: "bloqueadores",
    price: 62.00,
    originalPrice: 85.00,
    tag: "Antibrillo 12H",
    description: "Especialmente formulado para el rostro. Controla el brillo hasta por 12 horas, dejando un acabado mate sedoso sin efecto blanco.",
    rating: 4.8,
    imageEmoji: "🧴",
    badge: "Toque Seco"
  },
  {
    id: "total-block-dermo",
    name: "Total Block Dermo-Protección SPF 50+",
    subtitle: "Emulsión Facial Hidratante Pieles Sensibles",
    category: "bloqueadores",
    price: 64.00,
    originalPrice: 88.00,
    tag: "Piel Sensible",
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
  }
];

export const CATEGORIES = [
  { id: "all", label: "Todos los Productos" },
  { id: "facial", label: "Cuidado Facial & Sentiva" },
  { id: "bloqueadores", label: "Total Block & Solares" },
  { id: "perfumes", label: "Perfumes & Colonias" },
  { id: "maquillaje", label: "Maquillaje & Labios" },
];
