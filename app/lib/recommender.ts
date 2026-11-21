import { Product, YANBAL_PRODUCTS } from "../data/products";

export interface RecommendationResult {
  reply: string;
  suggestedProducts: Product[];
  followUpChips?: string[];
}

// Helper to find a product by ID
function findById(id: string): Product | undefined {
  return YANBAL_PRODUCTS.find((p) => p.id === id);
}

export function getProductRecommendation(userQuery: string): RecommendationResult {
  const query = userQuery.toLowerCase().trim();

  // 1. Piel grasa / mixta / brillo / acné / poros
  if (
    query.includes("grasa") ||
    query.includes("brillo") ||
    query.includes("poros") ||
    query.includes("mixta") ||
    query.includes("acne") ||
    query.includes("acné") ||
    query.includes("antibrillo") ||
    query.includes("toque seco")
  ) {
    const products = [
      findById("total-block-fluido-matificante"),
      findById("perfect-balance"),
      findById("polvos-compactos-antiedad"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "Para piel grasa o mixta con tendencia al brillo, lo ideal son fórmulas ligeras, no comedogénicas y con efecto matificante. Te recomiendo especialmente el protector solar con toque seco y la crema matificante con ácido salicílico para mantener tu cutis libre de grasa todo el día: 🌿✨",
      suggestedProducts: products,
      followUpChips: [
        "¿Cómo usar el Fluido Matificante?",
        "Ver protectores solares",
        "Rutina completa día y noche",
      ],
    };
  }

  // 2. Líneas de expresión / arrugas / antiedad / firmeza / madura / flacidez
  if (
    query.includes("arruga") ||
    query.includes("antiedad") ||
    query.includes("lineas") ||
    query.includes("líneas") ||
    query.includes("firmeza") ||
    query.includes("madura") ||
    query.includes("tensor") ||
    query.includes("lift") ||
    query.includes("rejuvenece")
  ) {
    const products = [
      findById("suero-concentrado-lift"),
      findById("base-liquida-antiedad"),
      findById("total-block-100"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "¡Excelente elección! Para rejuvenecer, recuperar firmeza y difuminar líneas de expresión, nuestro Suero Efecto Lift con Bakuchiol es la estrella. Combinado con la base antiedad y protección solar diaria, tendrás un tratamiento completo y visible en pocas semanas: 🌸💫",
      suggestedProducts: products,
      followUpChips: [
        "¿Qué es el Bakuchiol?",
        "Ver suero hidratante",
        "Protector solar SPF 100",
      ],
    };
  }

  // 3. Piel seca / deshidratada / tirante / hidratación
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
      findById("total-block-dermo"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "Para calmar la tirantez y rellenar la piel deshidratada, necesitas dosis intensas de ácido hialurónico y nutrición. Este suero concentrado y la mascarilla revitalizante te darán ese glow jugoso y fresco que buscas: 💧✨",
      suggestedProducts: products,
      followUpChips: [
        "¿Cómo aplicar el Suero Hidratante?",
        "Ver protectores para piel sensible",
        "Rutina de spa en casa",
      ],
    };
  }

  // 4. Bloqueadores / protector solar / sol / spf / manchas solares
  if (
    query.includes("bloqueador") ||
    query.includes("solar") ||
    query.includes("sol") ||
    query.includes("protector") ||
    query.includes("spf") ||
    query.includes("playa")
  ) {
    const products = [
      findById("total-block-100"),
      findById("total-block-fluido-matificante"),
      findById("total-block-dermo"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "¡El protector solar es el paso #1 y más importante contra el fotoenvejecimiento y las manchas! En Yanbal contamos con la legendaria línea Total Block: desde la máxima protección SPF 100 hasta fluidos con toque seco antibrillo: ☀️🛡️",
      suggestedProducts: products,
      followUpChips: [
        "Diferencia entre SPF 100 y 50+",
        "¿Cuál es mejor para el rostro?",
        "Total Block para piel sensible",
      ],
    };
  }

  // 5. Perfumes / colonias / fragancias / aroma / seductor / dulce / regalo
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
        "Nuestras fragancias destacan por su fijación duradera y aceites esenciales de perfumería fina internacional. Si buscas algo seductor y elegante, Temptation es el ícono absoluto; si prefieres notas dulces avainilladas, Dulce Vanidad es ideal: 👑🌺",
      suggestedProducts: products,
      followUpChips: [
        "Notas del perfume Temptation",
        "Fragancias frescas de diario",
        "¿Cuál dura más tiempo?",
      ],
    };
  }

  // 6. Labiales / labios / mate / intransferible / color
  if (
    query.includes("labial") ||
    query.includes("labio") ||
    query.includes("mate") ||
    query.includes("intransferible") ||
    query.includes("rojo") ||
    query.includes("nude")
  ) {
    const products = [
      findById("hydra-lip-liquido-mate"),
      findById("barra-multiuso-ya"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "Los labiales Hydra-Lip Mate de Yanbal son los favoritos porque ofrecen alta cobertura, acabado aterciopelado y no transfieren ni resecan tus labios. También la barra multiuso 'Ya!' es ideal si quieres un toque rápido de color en labios y mejillas: 💄💋",
      suggestedProducts: products,
      followUpChips: [
        "¿Qué tonos de labial hay?",
        "Ver maquillaje de rostro",
        "Barra multiuso Ya!",
      ],
    };
  }

  // 7. Maquillaje / base / corrector / ojeras / imperfecciones / polvos / primer
  if (
    query.includes("maquillaje") ||
    query.includes("base") ||
    query.includes("corrector") ||
    query.includes("ojeras") ||
    query.includes("polvos") ||
    query.includes("primer") ||
    query.includes("rubor") ||
    query.includes("cobertura")
  ) {
    const products = [
      findById("base-liquida-antiedad"),
      findById("corrector-en-barra-full-cover"),
      findById("polvos-compactos-antiedad"),
      findById("serum-primer-antiedad"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "Para lograr un cutis de porcelana que se vea natural y dure intacto muchas horas, prepara tu piel con el Serum Primer, aplica la base antiedad y disimula ojeras con el Corrector Full Cover. ¡Sellas con los polvos y listo!: 🎨✨",
      suggestedProducts: products,
      followUpChips: [
        "Cómo aplicar el corrector en barra",
        "Base Antiedad con extracto de uva",
        "Ver polvos compactos",
      ],
    };
  }

  // 8. Regalo / detalle / especial
  if (
    query.includes("regalo") ||
    query.includes("mama") ||
    query.includes("mamá") ||
    query.includes("amiga") ||
    query.includes("cumpleaños") ||
    query.includes("aniversario")
  ) {
    const products = [
      findById("temptation-eau-de-parfum"),
      findById("suero-concentrado-lift"),
      findById("hydra-lip-liquido-mate"),
    ].filter(Boolean) as Product[];

    return {
      reply:
        "¡Un obsequio de belleza Yanbal nunca falla! Estos son los 3 productos más amados y valorados para regalar en cualquier ocasión especial: 🎁🧡",
      suggestedProducts: products,
      followUpChips: [
        "Ver más perfumes",
        "Kits de cuidado facial",
        "Consultar envío para regalo",
      ],
    };
  }

  // 9. Búsqueda por coincidencia de texto en catálogo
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
      reply: `Encontré estos productos recomendados especialmente para lo que buscas ("${userQuery}"): ✨`,
      suggestedProducts: matchingProducts,
      followUpChips: [
        "Ver protectores solares",
        "Ver perfumes",
        "Ver sueros faciales",
      ],
    };
  }

  // 10. Fallback / Default intelligent guidance
  const defaultTopProducts = [
    findById("total-block-100"),
    findById("temptation-eau-de-parfum"),
    findById("suero-concentrado-lift"),
  ].filter(Boolean) as Product[];

  return {
    reply:
      "¡Hola! 🌸 Como tu Consultora de belleza Yanbal, puedo recomendarte el producto ideal según tu tipo de piel, ocasión o necesidad. Aquí tienes nuestros 3 grandes favoritos de la campaña. También puedes elegir una opción rápida o contarme si buscas algo en especial: 🧡",
    suggestedProducts: defaultTopProducts,
    followUpChips: [
      "☀️ Protector para piel grasa",
      "🧴 Rutina para arrugas y firmeza",
      "🌸 Perfume seductor o dulce",
      "💄 Labial mate que no manche",
      "💧 Hidratación para piel seca",
    ],
  };
}
