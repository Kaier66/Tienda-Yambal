import { Product, YANBAL_PRODUCTS } from "../data/products";

export interface RecommendationResult {
  reply: string;
  suggestedProducts: Product[];
  followUpChips?: string[];
}

function findById(id: string): Product | undefined {
  return YANBAL_PRODUCTS.find((p) => p.id === id);
}

export function getProductRecommendation(userQuery: string): RecommendationResult {
  const query = userQuery.toLowerCase().trim();

  // 1. Piel grasa / brillo / acné / poros
  if (
    query.includes("grasa") ||
    query.includes("brillo") ||
    query.includes("acne") ||
    query.includes("acné") ||
    query.includes("poros") ||
    query.includes("mixta") ||
    query.includes("antibrillo") ||
    query.includes("toque seco")
  ) {
    const products = [
      findById("total-block-fluido-matificante"),
      findById("perfect-balance"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "Para controlar el brillo, el exceso de sebo y los poros dilatados, necesitas texturas ligeras no comedogénicas que equilibren tu piel sin resecar:\n\n• 🧴 *Total Block Fluido Matificante SPF 50+*: Acabado toque seco antibrillo que dura hasta 12 horas en el rostro.\n• 🌿 *Perfect Balance Crema Matificante*: Hidratante diario con Ácido Salicílico y Niacinamida que reduce poros e imperfecciones.\n\n¡Ambos son el combo perfecto para mantener tu cutis fresco y mate todo el día! 🌿✨",
      suggestedProducts: products,
      followUpChips: [
        "🛡️ Diferencias Protectores Solares",
        "💄 Labiales mate intransferibles",
        "🧴 Rutina para arrugas y líneas",
      ],
    };
  }

  // 2. Líneas de expresión / arrugas / firmeza
  if (
    query.includes("arruga") ||
    query.includes("linea") ||
    query.includes("línea") ||
    query.includes("firmeza") ||
    query.includes("antiedad") ||
    query.includes("flacidez") ||
    query.includes("madura") ||
    query.includes("lift") ||
    query.includes("tensor")
  ) {
    const products = [
      findById("suero-concentrado-lift"),
      findById("base-liquida-antiedad"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "Para atenuar líneas de expresión y recuperar la firmeza y elasticidad juvenil del rostro, te recomiendo este tratamiento reafirmante:\n\n• ✨ *Suero Antiarrugas Efecto Lift*: Concentrado potente con Bakuchiol (alternativa natural al retinol) y péptidos tensores de acción visible.\n• 🎨 *Base Líquida Antiedad Elixir*: Tratamiento antiedad con extracto de uva que unifica el tono, tensa y disimula arrugas al instante.\n\n¡Notarás la piel más tersa, luminosa y elástica día a día! 🌸💫",
      suggestedProducts: products,
      followUpChips: [
        "💧 Piel seca o deshidratada",
        "☀️ Protector para piel grasa",
        "🌸 Perfume dulce o seductor",
      ],
    };
  }

  // 3. Piel seca o deshidratada
  if (
    query.includes("seca") ||
    query.includes("deshidratad") ||
    query.includes("tirante") ||
    query.includes("hidrat") ||
    query.includes("resec") ||
    query.includes("hialuron") ||
    query.includes("hialurón")
  ) {
    const products = [
      findById("suero-hidrata-concentrado"),
      findById("mascarilla-facial-reafirmante"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "Para aliviar la tirantez, reponer agua y devolverle la vitalidad a la piel seca o deshidratada:\n\n• 💧 *Suero Hidratante Concentrado*: Con Complejo de Ácido Hialurónico al 3.5% que hidrata profundamente durante 24 horas y rellena la piel.\n• 🌸 *Mascarilla Facial Reafirmante Hidratante*: Baño de nutrición y efecto revitalizante tensor en solo 15 minutos.\n\nTu cutis recuperará su luminosidad, suavidad y frescura natural al instante. 💧✨",
      suggestedProducts: products,
      followUpChips: [
        "🛡️ Diferencias Protectores Solares",
        "🧴 Rutina para arrugas y líneas",
        "💄 Labiales mate intransferibles",
      ],
    };
  }

  // 4. Protectores solares (Diferencias explícitas)
  if (
    query.includes("protector") ||
    query.includes("bloqueador") ||
    query.includes("solar") ||
    query.includes("spf") ||
    query.includes("diferencia")
  ) {
    const products = [
      findById("total-block-100"),
      findById("total-block-fluido-matificante"),
      findById("total-block-dermo"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "¡Total Block de Yanbal es la línea líder en protección solar dermatológica! Aquí te explico las diferencias clave para que elijas tu ideal:\n\n• ☀️ *Total Block SPF 100*: Máxima protección clínica contra el 100% de los rayos dañinos (UVA, UVB, Luz Azul). Ideal para todo tipo de piel, exposición intensa y prevenir manchas.\n• 🧴 *Total Block Fluido Matificante SPF 50+*: Diseñado especialmente para el rostro con acabado toque seco antibrillo hasta por 12 horas. No deja película blanca ni sensación grasa.\n• 🛡️ *Total Block Dermo-Protección SPF 50+*: Emulsión de alta tolerancia con activos hidratantes y calmantes, perfecta para pieles sensibles o reactivas.\n\n¿Cuál de estos beneficios se ajusta mejor a tu día a día? ☀️🧡",
      suggestedProducts: products,
      followUpChips: [
        "☀️ Protector para piel grasa",
        "💧 Piel seca o deshidratada",
        "🧴 Rutina para arrugas y líneas",
      ],
    };
  }

  // 5. Perfumes & fragancias (Orientales, Dulces y Florales)
  if (
    query.includes("perfume") ||
    query.includes("fragancia") ||
    query.includes("colonia") ||
    query.includes("aroma") ||
    query.includes("oler") ||
    query.includes("huele") ||
    query.includes("seductor") ||
    query.includes("dulce") ||
    query.includes("floral")
  ) {
    const products = [
      findById("temptation-eau-de-parfum"),
      findById("dulce-vanidad-parfum"),
      findById("lessence-spray-vitalidad"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "En Yanbal contamos con perfumes de alta fijación creados por reconocidos perfumistas internacionales. Según el estilo que buscas:\n\n• 👑 *Temptation Eau de Parfum*: Oriental y seductor con flores de naranja, rosas de Bulgaria y clavo. El ícono absoluto de sensualidad.\n• 🔮 *Dulce Vanidad / Ccori Cristal*: Dulce, avainillado y sofisticado con flores blancas y maderas cálidas.\n• 🌺 *L'Éssence Cologne en Spray*: Frescura floral y revitalizante, perfecta para el uso diario después del baño.\n\n¿Qué tipo de aroma prefieres para hoy? 👑🌸",
      suggestedProducts: products,
      followUpChips: [
        "🎁 Ideas para regalo especial",
        "💄 Labiales mate intransferibles",
        "☀️ Protector para piel grasa",
      ],
    };
  }

  // 6. Labiales (Hydra-Lip Líquido Mate y Barra Ya!)
  if (
    query.includes("labial") ||
    query.includes("labio") ||
    query.includes("mate") ||
    query.includes("intransferible") ||
    query.includes("pintalabio") ||
    query.includes("color")
  ) {
    const products = [
      findById("hydra-lip-liquido-mate"),
      findById("barra-multiuso-ya"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "Para lucir labios irresistibles todo el día con color impecable:\n\n• 💄 *Hydra-Lip Labial Líquido Mate*: Alta cobertura y acabado terciopelo que NO transfiere ni mancha la ropa o mascarillas, manteniendo tus labios suaves.\n• ⚡ *Barra Multiuso 'Ya!' Yanbal*: Formato práctico para deslizar y difuminar en labios y mejillas logrando un look fresco en segundos.\n\n¡Disponibles en tonos nude, rosas y rojos intensos! 💄💋",
      suggestedProducts: products,
      followUpChips: [
        "🌸 Perfume dulce o seductor",
        "🎁 Ideas para regalo especial",
        "🧴 Rutina para arrugas y líneas",
      ],
    };
  }

  // 7. Regalos (Los 3 productos más populares y elegantes)
  if (
    query.includes("regalo") ||
    query.includes("obsequio") ||
    query.includes("mama") ||
    query.includes("mamá") ||
    query.includes("amiga") ||
    query.includes("cumpleaños") ||
    query.includes("aniversario") ||
    query.includes("especial")
  ) {
    const products = [
      findById("temptation-eau-de-parfum"),
      findById("suero-concentrado-lift"),
      findById("hydra-lip-liquido-mate"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "¡Un obsequio de belleza Yanbal siempre deja una impresión inolvidable! Estos son los 3 productos más populares y elegantes para regalar:\n\n1. 👑 *Temptation Eau de Parfum*: Fragancia icónica y sofisticada en hermoso frasco de lujo.\n2. ✨ *Suero Antiarrugas Efecto Lift*: El tratamiento antiedad estrella con Bakuchiol que toda mujer ama.\n3. 💄 *Hydra-Lip Labial Líquido Mate*: Color duradero e intransferible que complementa cualquier estilo.\n\n¿Deseas que coordinemos una presentación para regalo? 🎁🧡",
      suggestedProducts: products,
      followUpChips: [
        "🌸 Perfume dulce o seductor",
        "🛡️ Diferencias Protectores Solares",
        "☀️ Protector para piel grasa",
      ],
    };
  }

  // 8. Búsqueda por texto en catálogo
  const matchingProducts = YANBAL_PRODUCTS.filter((p) => {
    return (
      p.name.toLowerCase().includes(query) ||
      p.subtitle.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      (p.tag && p.tag.toLowerCase().includes(query))
    );
  }).slice(0, 3);

  if (matchingProducts.length > 0) {
    return {
      reply: `Encontré estos productos especialmente adecuados para lo que buscas ("${userQuery}"): ✨`,
      suggestedProducts: matchingProducts,
      followUpChips: [
        "☀️ Protector para piel grasa",
        "🧴 Rutina para arrugas y líneas",
        "🌸 Perfume dulce o seductor",
      ],
    };
  }

  // 9. Bienvenida / Guía general
  const defaultTopProducts = [
    findById("total-block-100"),
    findById("temptation-eau-de-parfum"),
    findById("suero-concentrado-lift"),
  ].filter(Boolean) as Product[];

  return {
    reply:
      "¡Hola! 🌸 Soy tu Asesora de Belleza Yanbal. Estoy aquí para recomendarte el producto ideal según tu tipo de piel, ocasión o necesidad. Cuéntame qué estás buscando o elige una de las opciones frecuentes aquí abajo: 🧡",
    suggestedProducts: defaultTopProducts,
    followUpChips: [
      "☀️ Protector para piel grasa",
      "🧴 Rutina para arrugas y líneas",
      "💧 Piel seca o deshidratada",
      "🛡️ Diferencias Protectores Solares",
      "🌸 Perfume dulce o seductor",
      "💄 Labiales mate intransferibles",
      "🎁 Ideas para regalo especial",
    ],
  };
}
