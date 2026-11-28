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

  // 1. Perfumes de Mujer / Fragancias Femeninas
  if (
    query.includes("mujer") ||
    query.includes("femenin") ||
    query.includes("ccori") ||
    query.includes("temptation") ||
    query.includes("osadia") ||
    query.includes("osadía") ||
    query.includes("vanidad") ||
    query.includes("xiss")
  ) {
    const products = [
      findById("ccori-parfum"),
      findById("temptation-eau-de-parfum"),
      findById("osadia-mujer"),
      findById("dulce-vanidad"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "¡Nuestras fragancias de mujer son famosas por su fijación premium y notas inolvidables! Aquí tienes las favoritas del catálogo:\n\n• 👑 *Ccori Parfum*: La joya dorada con rosa de Damasco y vainilla.\n• 🌹 *Temptation Eau de Parfum*: El ícono de seducción con flores de naranja y especias.\n• 💖 *Osadía Mujer*: Frutal provocativa con maracuyá y granada.\n• 🔮 *Dulce Vanidad*: Delicada y coqueta con vainilla y flores blancas.\n\n¿Buscas un aroma dulce, floral o seductor? 🌸🧡",
      suggestedProducts: products,
      followUpChips: [
        "🌊 Perfumes Hombre (Ohm, Arom)",
        "🍵 Colonias Eau Vitale",
        "💄 Labiales Ya! en barra",
      ],
    };
  }

  // 2. Perfumes de Hombre / Fragancias Masculinas
  if (
    query.includes("hombre") ||
    query.includes("varon") ||
    query.includes("varón") ||
    query.includes("masculin") ||
    query.includes("ohm") ||
    query.includes("arom") ||
    query.includes("solo") ||
    query.includes("dendur") ||
    query.includes("jaque") ||
    query.includes("xool")
  ) {
    const products = [
      findById("ohm-eau-de-parfum"),
      findById("arom-absolute"),
      findById("solo-elixir"),
      findById("temptation-black"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "Para hombres con estilo, seguridad y presencia impecable:\n\n• 🌊 *Ohm Eau de Parfum*: El Nº 1 de Yanbal, herbal fresco con lavanda y salvia.\n• 🔷 *Arom Absolute*: Maderoso especiado con cardamomo y cedro rojo.\n• ⚜️ *Solo Elixir*: Sofisticación total con cuero fino y ciruela pasa.\n• 🖤 *Temptation Black*: Seductor nocturno con pimienta negra y maderas ahumadas.\n\n¿Prefieres un aroma fresco para el día a día o intenso para la noche? 💼🔥",
      suggestedProducts: products,
      followUpChips: [
        "👑 Perfumes Mujer (Ccori, Temptation)",
        "🧴 Desodorantes Effective 48H",
        "☀️ Total Block SPF 100",
      ],
    };
  }

  // 3. Colonias Eau Vitale & Aromaterapia
  if (
    query.includes("vitale") ||
    query.includes("eau") ||
    query.includes("te verde") ||
    query.includes("té verde") ||
    query.includes("lavanda") ||
    query.includes("neroli") ||
    query.includes("estres") ||
    query.includes("estrés") ||
    query.includes("dormir") ||
    query.includes("relajar")
  ) {
    const products = [
      findById("eau-vitale-te-verde"),
      findById("eau-vitale-lavanda"),
      findById("eau-vitale-neroli"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "La línea *Eau Vitale* combina aceites esenciales 100% naturales con aromaterapia para tu bienestar diario:\n\n• 🍵 *Té Verde*: Efecto antiestrés que renueva y despeja la mente.\n• 🪻 *Lavanda*: Relaja el cuerpo e induce al descanso profundo.\n• 🍊 *Neroli*: Aporta optimismo, energía positiva y vitalidad.\n\n¡Un rocío refrescante para tu mente y cuerpo! 🌿✨",
      suggestedProducts: products,
      followUpChips: [
        "🫐 Mix & Chic Berry Tonic",
        "🧴 Desodorantes Effective 48H",
        "👑 Perfumes Mujer",
      ],
    };
  }

  // 4. Desodorantes Effective (Original, Aclarante, Gaïa)
  if (
    query.includes("desodorante") ||
    query.includes("effective") ||
    query.includes("aclarante") ||
    query.includes("axila") ||
    query.includes("axilas") ||
    query.includes("sudor") ||
    query.includes("antitranspirante") ||
    query.includes("gaia") ||
    query.includes("gaïa")
  ) {
    const products = [
      findById("effective-aclarante-rollon"),
      findById("effective-original-rollon"),
      findById("effective-aclarante-aerosol"),
      findById("desodorante-gaia"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "Los desodorantes *Effective* de Yanbal ofrecen 48 horas de máxima protección sin irritar (0% alcohol):\n\n• 🌸 *Effective Aclarante Roll-On*: Aclara y unifica el tono de las axilas con perlas iluminadoras.\n• 🧴 *Effective Original Roll-On*: El clásico infaltable contra el sudor y mal olor.\n• 💨 *Effective Aclarante Aerosol*: Secado ultra rápido con acabado invisible toque seco.\n• 💐 *Desodorante Gaïa*: Con el delicado aroma del perfume Gaïa.\n\n¿Prefieres formato roll-on o aerosol? 🧴✨",
      suggestedProducts: products,
      followUpChips: [
        "☀️ Total Block SPF 100",
        "🍵 Colonias Eau Vitale",
        "💄 Labiales Ya!",
      ],
    };
  }

  // 5. Total Block SPF 100 / Protección Solar
  if (
    query.includes("total block") ||
    query.includes("bloqueador") ||
    query.includes("protector") ||
    query.includes("solar") ||
    query.includes("sol") ||
    query.includes("spf") ||
    query.includes("playa")
  ) {
    const products = [
      findById("total-block-spf-100-gold"),
      findById("ccori-locion-corporal"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "☀️ *Total Block SPF 100* es el protector solar dermatológico Nº 1 del Perú:\n\n• Bloquea el 100% de los rayos dañinos (UVA, UVB, Luz Azul y radicales libres).\n• Textura de rápida absorción resistente al agua y sudor.\n• Previene manchas solares y envejecimiento prematuro.\n\n¡Imprescindible para el cuidado diario de toda la familia! ☀️🛡️",
      suggestedProducts: products,
      followUpChips: [
        "🧴 Desodorantes Effective 48H",
        "👑 Perfumes Mujer (Ccori, Temptation)",
        "💄 Labiales Ya!",
      ],
    };
  }

  // 6. Labiales Ya! Crayón Larga Duración
  if (
    query.includes("labial") ||
    query.includes("labios") ||
    query.includes("crayón") ||
    query.includes("crayon") ||
    query.includes("ya") ||
    query.includes("vino") ||
    query.includes("cereza") ||
    query.includes("caramelo")
  ) {
    const products = [
      findById("ya-crayon-labial-mate"),
      findById("mix-and-chic-berry-tonic"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "💄 *Ya! Crayón Labial Larga Duración* de Yanbal:\n\n• Práctico formato retráctil para delinear y rellenar con precisión.\n• Tonos en tendencia: *Vino Profundo*, *Cereza*, *Caramelo* y *Vino*.\n• Fórmula cremosa no reseca y se mantiene intacta por horas.\n\n¿Qué tono te gustaría para tu próximo look? 💋💄",
      suggestedProducts: products,
      followUpChips: [
        "👑 Perfumes Mujer (Ccori, Temptation)",
        "🫐 Mix & Chic Berry Tonic",
        "🧴 Desodorantes Effective",
      ],
    };
  }

  // 7. Mix & Chic / Body Splash
  if (
    query.includes("splash") ||
    query.includes("mix") ||
    query.includes("chic") ||
    query.includes("berry") ||
    query.includes("tonic") ||
    query.includes("frutal")
  ) {
    const products = [
      findById("mix-and-chic-berry-tonic"),
      findById("eau-vitale-te-verde"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "🫐 *Mix & Chic Berry Tonic Body Splash*:\n\n• Deliciosa explosión de arándanos, frambuesas y moras.\n• Aroma fresco, juvenil y alegre para rociar en todo el cuerpo tras la ducha.\n• ¡Sensación de frescura frutal todo el día! 💖",
      suggestedProducts: products,
      followUpChips: [
        "🍵 Colonias Eau Vitale",
        "💄 Labiales Ya!",
        "👑 Perfumes Mujer",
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
      reply: `Encontré estos productos especialmente recomendados en nuestro catálogo @rin99105 ("${userQuery}"): ✨`,
      suggestedProducts: matchingProducts,
      followUpChips: [
        "👑 Perfumes Mujer",
        "🌊 Perfumes Hombre",
        "🧴 Desodorantes Effective",
      ],
    };
  }

  // 9. Bienvenida general
  const defaultTopProducts = [
    findById("ccori-parfum"),
    findById("ohm-eau-de-parfum"),
    findById("total-block-spf-100-gold"),
  ].filter(Boolean) as Product[];

  return {
    reply:
      "¡Hola! 🌸 Soy tu Asesora de Belleza Yanbal de @rin99105. Estoy aquí para recomendarte el producto ideal según lo que busques: perfumería fina, bienestar Eau Vitale, desodorantes Effective o Total Block. ¿En qué te puedo ayudar hoy? 🧡",
    suggestedProducts: defaultTopProducts,
    followUpChips: [
      "👑 Perfumes Mujer (Ccori, Temptation)",
      "🌊 Perfumes Hombre (Ohm, Arom)",
      "🍵 Colonias Eau Vitale",
      "🧴 Desodorantes Effective 48H",
      "☀️ Total Block SPF 100",
      "💄 Labiales Ya!",
    ],
  };
}
