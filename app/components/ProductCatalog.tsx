"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { Product, YANBAL_PRODUCTS, CATEGORIES } from "../data/products";

interface ProductCatalogProps {
  onAddToCart: (product: Product) => void;
  onOpenPerfumesPoster?: () => void;
}

export default function ProductCatalog({ onAddToCart, onOpenPerfumesPoster }: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [addedId, setAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return YANBAL_PRODUCTS.filter((prod) => {
      const matchesCategory =
        selectedCategory === "all" || prod.category === selectedCategory;
      const matchesSearch =
        prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prod.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prod.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleAdd = (product: Product) => {
    onAddToCart(product);
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <section id="productos" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
        <span className="text-xs sm:text-sm font-extrabold tracking-widest uppercase text-[#FF4500] bg-orange-100/80 px-4 py-1.5 rounded-full border border-orange-200">
          ✨ Catálogo Oficial • @rin99105
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1A1A1A] tracking-tight">
          Catálogo de Productos Yanbal
        </h2>
        <p className="text-sm sm:text-base text-gray-600">
          Explora los 9 perfumes icónicos de nuestra colección oficial y tus productos favoritos. Agrégalos al carrito o pídelos directo por WhatsApp al <strong>+51 910 321 417</strong>.
        </p>
      </div>

      {/* Featured Banner: The SECOND IMAGE (9 Perfumes Showcase) */}
      <div className="mb-12 bg-gradient-to-r from-[#FF2B44] via-[#FF5833] to-[#FF8C2A] rounded-3xl p-6 sm:p-8 text-white shadow-xl border-2 border-orange-200/50 relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-yellow-300/20 rounded-full blur-2xl pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">
          
          {/* Left Text */}
          <div className="md:col-span-7 space-y-3 text-center md:text-left">
            <span className="bg-white text-[#FF2E44] text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider inline-block shadow-xs">
              📸 FOTO DE CATÁLOGO OFICIAL
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Los 9 Perfumes Más Vendidos de Yanbal
            </h3>
            <p className="text-xs sm:text-sm text-yellow-100/90 leading-relaxed max-w-lg">
              De la segunda foto de catálogo: <strong>Osadía</strong>, <strong>Xiss</strong>, <strong>Dulce Vanidad</strong>, <strong>Solo Elixir</strong>, <strong>Ohm</strong>, <strong>Xool</strong>, <strong>Temptation Black</strong>, <strong>Dendur</strong> y <strong>Jaque</strong>. Encuéntralos aquí abajo listos para ordenar.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <a
                href="#productos-grid"
                className="bg-white hover:bg-yellow-100 text-gray-900 font-black text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow transition hover:scale-105"
              >
                Ver los 9 Perfumes en la Lista 👇
              </a>
              {onOpenPerfumesPoster && (
                <button
                  onClick={onOpenPerfumesPoster}
                  className="bg-black/30 hover:bg-black/40 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl border border-white/30 transition cursor-pointer"
                >
                  Ampliar Foto 🔍
                </button>
              )}
            </div>
          </div>

          {/* Right Image (The Second Image) */}
          <div className="md:col-span-5 flex justify-center">
            <div
              onClick={onOpenPerfumesPoster}
              className="relative w-48 sm:w-56 aspect-[576/1024] rounded-2xl overflow-hidden border-4 border-white shadow-2xl bg-pink-100 hover:scale-105 transition-transform duration-300 cursor-pointer group"
              title="Click para ampliar imagen de perfumes"
            >
              <Image
                src="/catalogo-perfumes.jpg"
                alt="Catálogo Oficial de 9 Perfumes Yanbal"
                fill
                sizes="300px"
                className="object-cover object-center"
                priority
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors flex items-end p-2">
                <span className="text-[10px] bg-black/75 text-white font-bold px-2 py-0.5 rounded-md backdrop-blur-xs">
                  Foto Oficial 🔍
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Filter and Search Bar */}
      <div id="productos-grid" className="flex flex-col md:flex-row gap-4 items-center justify-between mb-10 pt-2">
        {/* Categories scrollable */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? "bg-[#FF4500] text-white shadow-md scale-105"
                    : "bg-white text-gray-700 hover:bg-orange-50 border border-orange-200"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-72">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por nombre (ej. Ohm, Osadía, Jaque)..."
            className="w-full bg-white border border-orange-200 rounded-full pl-10 pr-4 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF4500] shadow-xs"
          />
          <svg
            className="w-4 h-4 text-gray-400 absolute left-3.5 top-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-2.5 text-xs text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center max-w-md mx-auto border border-orange-200 shadow-sm">
          <p className="text-4xl mb-3">🔍</p>
          <h3 className="text-lg font-bold text-gray-800 mb-1">
            No encontramos productos
          </h3>
          <p className="text-xs text-gray-500 mb-4">
            Intenta buscando con otra palabra o selecciona otra categoría.
          </p>
          <button
            onClick={() => {
              setSelectedCategory("all");
              setSearchQuery("");
            }}
            className="text-xs font-bold text-[#FF4500] underline cursor-pointer"
          >
            Ver todos los productos
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const isAdded = addedId === product.id;
            const discount = product.originalPrice
              ? Math.round(
                  ((product.originalPrice - product.price) /
                    product.originalPrice) *
                    100
                )
              : null;

            return (
              <div
                key={product.id}
                className={`group bg-white hover:bg-white rounded-3xl p-5 border shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 relative ${
                  product.featuredInCatalog ? "border-orange-300 ring-1 ring-orange-200/60" : "border-orange-200/80"
                }`}
              >
                {/* Badges */}
                <div className="flex items-center justify-between gap-1 mb-3">
                  {product.featuredInCatalog ? (
                    <span className="text-[10px] font-black uppercase tracking-wider bg-gradient-to-r from-[#FF2B44] to-[#FF8C2A] text-white px-2.5 py-1 rounded-full shadow-2xs">
                      ⭐ En Catálogo
                    </span>
                  ) : product.badge ? (
                    <span className="text-[10px] font-black uppercase tracking-wider bg-gray-900 text-white px-2.5 py-1 rounded-full shadow-2xs">
                      {product.badge}
                    </span>
                  ) : (
                    <span className="text-[11px] font-bold text-[#C2410C] bg-orange-100 px-2.5 py-0.5 rounded-full">
                      {product.tag || "Yanbal"}
                    </span>
                  )}

                  {discount && (
                    <span className="text-[11px] font-extrabold text-white bg-emerald-600 px-2 py-0.5 rounded-full shadow-xs">
                      -{discount}% OFF
                    </span>
                  )}
                </div>

                {/* Product Icon & Visual Display */}
                <div className="w-full aspect-square rounded-2xl bg-gradient-to-b from-orange-50 via-pink-50 to-orange-100/60 flex flex-col items-center justify-center relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-300 p-4 mb-4 border border-orange-100">
                  <span className="text-6xl drop-shadow-md select-none group-hover:rotate-6 transition-transform">
                    {product.imageEmoji}
                  </span>
                  <span className="mt-3 text-[10px] uppercase font-black tracking-widest text-[#EA580C] bg-white/90 px-3 py-0.5 rounded-full shadow-2xs border border-orange-200">
                    Yanbal Oficial
                  </span>
                </div>

                {/* Info */}
                <div className="space-y-1.5 flex-1 mb-4">
                  <div className="flex items-center gap-1 text-xs text-amber-500 font-bold">
                    <span>★</span>
                    <span className="text-gray-700">{product.rating.toFixed(1)}</span>
                    <span className="text-gray-400 font-normal text-[11px]">(Garantía Yanbal)</span>
                  </div>

                  <h3 className="text-base font-bold text-gray-900 group-hover:text-[#FF4500] transition-colors leading-tight">
                    {product.name}
                  </h3>

                  <p className="text-xs text-[#EA580C] font-semibold leading-snug">
                    {product.subtitle}
                  </p>

                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed pt-1">
                    {product.description}
                  </p>
                </div>

                {/* Price & Actions */}
                <div className="pt-3 border-t border-orange-100 space-y-2.5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-black text-gray-900">
                      S/ {product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs text-gray-400 line-through">
                        S/ {product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {/* Add to order cart */}
                    <button
                      onClick={() => handleAdd(product)}
                      className={`w-full py-2.5 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                        isAdded
                          ? "bg-emerald-600 text-white scale-95"
                          : "bg-[#1A1A1A] hover:bg-[#FF4500] text-white hover:shadow-md"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <span>✓</span>
                          <span>¡Agregado!</span>
                        </>
                      ) : (
                        <>
                          <span>+</span>
                          <span>Al Pedido</span>
                        </>
                      )}
                    </button>

                    {/* Direct WhatsApp single item */}
                    <a
                      href={`https://wa.me/51910321417?text=${encodeURIComponent(
                        `¡Hola! Quiero pedir el producto: *${product.name}* (S/ ${product.price.toFixed(2)}) del catálogo @rin99105 🧡`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-2 rounded-xl text-xs font-bold bg-[#25D366]/15 hover:bg-[#25D366] text-emerald-800 hover:text-white border border-[#25D366]/30 hover:border-transparent transition-all flex items-center justify-center gap-1 text-center"
                    >
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
