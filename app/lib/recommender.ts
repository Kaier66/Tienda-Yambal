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

  // 1. Piel grasa / brillo / acné / poros / detox / puntos negros
  if (
    query.includes("grasa") ||
    query.includes("brillo") ||
    query.includes("acne") ||
    query.includes("acné") ||
    query.includes("poros") ||
    query.includes("mixta") ||
    query.includes("antibrillo") ||
    query.includes("toque seco") ||
    query.includes("detox") ||
    query.includes("negros")
  ) {
    const products = [
      findById("mascarilla-purificante-detox"),
      findById("total-block-fluido-matificante"),
      findById("exfoliante-facial-energizante"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "Para controlar el brillo, limpiar impurezas y reducir poros dilatados, la rutina détox de Yanbal es imbatible:\n\n• 🖤 *Mascarilla Purificante Detox*: Con carbón activo y arcilla blanca, absorbe toxinas y grasa en 15 minutos.\n• 🧴 *Total Block Fluido Matificante SPF 50+*: Acabado toque seco antibrillo que protege y matifica durante 12 horas.\n• ❄️ *Exfoliante Facial Energizante*: Con mentol refrescante que renueva la textura de la piel.\n\n¡Tu piel lucirá mate, suave y purificada todo el día! 🌿✨",
      suggestedProducts: products,
      followUpChips: [
        "🛡️ Diferencias Protectores Solares",
        "✨ Sentiva Extracto Divino",
        "💄 Labiales mate intransferibles",
      ],
    };
  }

  // 2. Líneas de expresión / arrugas / firmeza / Extracto Divino / rejuvenecer
  if (
    query.includes("arruga") ||
    query.includes("linea") ||
    query.includes("línea") ||
    query.includes("firmeza") ||
    query.includes("antiedad") ||
    query.includes("flacidez") ||
    query.includes("madura") ||
    query.includes("divino") ||
    query.includes("sentiva") ||
    query.includes("lift") ||
    query.includes("tensor")
  ) {
    const products = [
      findById("sentiva-extracto-divino"),
      findById("suero-concentrado-lift"),
      findById("microexfoliante-alisa-lineas"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "Para revertir los signos de la edad y recuperar firmeza con resultados comprobados:\n\n• 🏺 *Sentiva Extracto Divino Rostro*: La crema antiedad global más avanzada de Yanbal. Con cáliz de uva, actúa contra los 10 signos del envejecimiento.\n• ✨ *Suero Antiarrugas Efecto Lift*: Con Bakuchiol (retinol natural) y péptidos para un efecto tensor visible.\n• 🔬 *Microexfoliante Alisa Líneas*: Con ácido glicólico que realiza un peeling suave para alisar arrugas finas.\n\n¡Un lujo rejuvenecedor diario para tu piel! 🌸💫",
      suggestedProducts: products,
      followUpChips: [
        "💧 Piel seca o deshidratada",
        "☀️ Protector para piel grasa",
        "👁️ Pestañas Ultra Definición",
      ],
    };
  }

  // 3. Piel seca o deshidratada / nutrición / resequedad
  if (
    query.includes("seca") ||
    query.includes("deshidratad") ||
    query.includes("tirante") ||
    query.includes("hidrat") ||
    query.includes("resec") ||
    query.includes("oleo") ||
    query.includes("óleo") ||
    query.includes("hialuron") ||
    query.includes("hialurón")
  ) {
    const products = [
      findById("oleo-reparador-intensivo"),
      findById("suero-hidrata-concentrado"),
      findById("mascarilla-facial-reafirmante"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "Para reponer agua, calmar la tirantez y devolverle el brillo jugoso a tu cutis:\n\n• 💧 *Suero Óleo Reparador Intensivo*: Gotas con 9 aceites naturales antioxidantes que nutren y reparan profundamente.\n• 💦 *Suero Hidratante Concentrado*: Ácido Hialurónico al 3.5% que retiene agua durante 24 horas continuas.\n• 🌸 *Mascarilla Facial Reafirmante Hidratante*: Nutrición en crema rosa y efecto revitalizante en 15 minutos.\n\n¡Tu piel sentirá un alivio fresco y glow radiante al instante! 💧🧡",
      suggestedProducts: products,
      followUpChips: [
        "🛡️ Diferencias Protectores Solares",
        "🏺 Sentiva Extracto Divino",
        "💄 Labiales de larga duración",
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
        "¡Total Block de Yanbal es la línea líder en protección solar dermatológica en el Perú! Aquí sus diferencias principales:\n\n• ☀️ *Total Block SPF 100*: Máxima protección clínica contra el 100% de los rayos (UVA, UVB, Luz Azul). Ideal para cuerpo y rostro en días de sol intenso y prevención de manchas.\n• 🧴 *Total Block Fluido Matificante SPF 50+*: Formulado especialmente para el rostro con acabado mate toque seco 12h. No deja brillo ni efecto blanco.\n• 🛡️ *Total Block Dermo-Protección SPF 50+*: Emulsión hipoalergénica con activos hidratantes para pieles sensibles o delicadas.\n\n¿Cuál va mejor con tu estilo de vida? ☀️🧡",
      suggestedProducts: products,
      followUpChips: [
        "☀️ Protector para piel grasa",
        "🖤 Mascarilla Détox Carbón",
        "🏺 Sentiva Extracto Divino",
      ],
    };
  }

  // 5. Pestañas / ojos / máscara / rímel
  if (
    query.includes("pestaña") ||
    query.includes("pestañas") ||
    query.includes("mascara") ||
    query.includes("máscara") ||
    query.includes("rimel") ||
    query.includes("rímel") ||
    query.includes("ojos")
  ) {
    const products = [
      findById("mascara-ultra-definicion"),
      findById("hydra-lip-larga-duracion-barra"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "Para una mirada de impacto con definición profesional:\n\n• 👁️ *Máscara de Pestañas Ultra Definición*: Alarga, separa y define pestaña por pestaña sin dejar grumos. Resistente al agua y de larga duración.\n• 💄 Combínala con nuestro *Hydra-Lip Barra Larga Duración* para un look sofisticado en minutos.\n\n¡Tus ojos resaltarán al máximo! ✨",
      suggestedProducts: products,
      followUpChips: [
        "💄 Labiales mate intransferibles",
        "🌸 Perfume dulce o seductor",
        "🖤 Mascarilla Détox Carbón",
      ],
    };
  }

  // 6. Perfumes & fragancias (Orientales, Dulces y Florales)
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

  // 7. Labiales (Hydra-Lip Barra y Líquido Mate)
  if (
    query.includes("labial") ||
    query.includes("labio") ||
    query.includes("mate") ||
    query.includes("intransferible") ||
    query.includes("pintalabio") ||
    query.includes("color")
  ) {
    const products = [
      findById("hydra-lip-larga-duracion-barra"),
      findById("hydra-lip-liquido-mate"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "Para lucir labios irresistibles con color impecable:\n\n• 💄 *Hydra-Lip Labial Larga Duración en Barra*: Textura cremosa ultra cómoda que hidrata y mantiene el color vivo por horas.\n• 💋 *Hydra-Lip Labial Líquido Mate*: Alta cobertura aterciopelada que NO transfiere ni mancha la ropa o mascarillas.\n\n¡Disponibles en tonos nude, rosas y rojos intensos! 💄💋",
      suggestedProducts: products,
      followUpChips: [
        "👁️ Pestañas Ultra Definición",
        "🌸 Perfume dulce o seductor",
        "🎁 Ideas para regalo especial",
      ],
    };
  }

  // 8. Regalos (Los 3 productos más populares y elegantes)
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
      findById("sentiva-extracto-divino"),
      findById("temptation-eau-de-parfum"),
      findById("hydra-lip-larga-duracion-barra"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "¡Un obsequio de belleza Yanbal de Kami - Mi Tienda siempre encanta! Estos son los 3 productos más populares y elegantes para regalar:\n\n1. 🏺 *Sentiva Extracto Divino*: El regalo de lujo antiedad más cotizado.\n2. 👑 *Temptation Eau de Parfum*: Fragancia icónica y sofisticada.\n3. 💄 *Hydra-Lip Larga Duración*: Color elegante que le queda bien a todas.\n\n¿Deseas que coordinemos una presentación para regalo? 🎁🧡",
      suggestedProducts: products,
      followUpChips: [
        "🌸 Perfume dulce o seductor",
        "🛡️ Diferencias Protectores Solares",
        "☀️ Protector para piel grasa",
      ],
    };
  }

  // 9. Búsqueda por texto en catálogo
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
        "🏺 Sentiva Extracto Divino",
        "🌸 Perfume dulce o seductor",
      ],
    };
  }

  // 10. Bienvenida / Guía general
  const defaultTopProducts = [
    findById("sentiva-extracto-divino"),
    findById("total-block-100"),
    findById("temptation-eau-de-parfum"),
  ].filter(Boolean) as Product[];

  return {
    reply:
      "¡Hola! 🪷 Soy tu Asesora de Belleza Yanbal en Kami - Mi Tienda. Estoy aquí para recomendarte el producto ideal según tu tipo de piel, ocasión o necesidad. Cuéntame qué estás buscando o elige una de las opciones rápidas aquí abajo: 🧡",
    suggestedProducts: defaultTopProducts,
    followUpChips: [
      "🏺 Sentiva Extracto Divino",
      "🖤 Mascarilla Détox Carbón",
      "☀️ Protector para piel grasa",
      "💧 Piel seca o deshidratada",
      "🛡️ Diferencias Protectores Solares",
      "👁️ Pestañas Ultra Definición",
      "🌸 Perfume dulce o seductor",
    ],
  };
}
