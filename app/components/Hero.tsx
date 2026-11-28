"use client";

import React, { useState } from "react";
import Image from "next/image";

interface HeroProps {
  onOpenCart: () => void;
  onOpenPoster: () => void;
}

export default function Hero({ onOpenCart, onOpenPoster }: HeroProps) {
  const [activeBanner, setActiveBanner] = useState<"catalogo" | "perfumes">("catalogo");

  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-br from-[#FF263E] via-[#FF5430] to-[#FF8724] text-white pt-8 pb-16 sm:pb-24 lg:py-20 shadow-xl">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-pink-500/25 rounded-full blur-3xl pointer-events-none" />

      {/* Decorative Gold Ribbon Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-300/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Tag: rin99105 */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30 shadow-md">
            <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-sm shadow">
              📸
            </span>
            <div className="text-left leading-none">
              <span className="text-sm font-black tracking-tight text-white font-mono">
                @rin99105
              </span>
              <span className="block text-[10px] text-yellow-200 font-medium">
                Catálogo Yanbal en Instagram
              </span>
            </div>
          </div>

          <div className="hidden sm:inline-flex items-center gap-2 bg-black/30 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 text-xs font-bold text-yellow-300">
            <span>🚚</span>
            <span>Envíos a todo el Perú</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Headline, Branding & Contact Info */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 order-1">
            
            {/* Main Brand Titles matching flyer */}
            <div className="space-y-1">
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <span className="text-4xl sm:text-5xl md:text-6xl font-serif italic text-white drop-shadow-md tracking-wide" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
                  Productos
                </span>
                <span className="text-3xl animate-bounce">🎁</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-[0.2em] uppercase drop-shadow-lg flex items-center justify-center lg:justify-start gap-2">
                <span className="text-yellow-300">🧡</span>
                <span>YANBAL</span>
                <span className="text-yellow-300">🧡</span>
              </h1>
            </div>

            {/* "¡HAZ TU PEDIDO YA!" Banner */}
            <div className="inline-block bg-white text-[#FF2E44] px-6 py-2 rounded-full font-black text-base sm:text-lg tracking-wider shadow-lg transform -rotate-1 hover:rotate-0 transition-transform">
              ¡HAZ TU PEDIDO YA!
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-white/95 max-w-xl font-medium leading-relaxed drop-shadow-xs">
              Descubre tus fragancias favoritas: <strong>Ccori</strong>, <strong>Temptation</strong>, <strong>Ohm</strong>, <strong>Arom Absolute</strong>, la frescura de <strong>Eau Vitale</strong>, desodorantes <strong>Effective</strong> 48h, <strong>Total Block SPF 100</strong> y labiales <strong>Ya!</strong>.
            </p>

            {/* Contact Box (WhatsApp 910321417 & Instagram @rin99105) */}
            <div className="w-full max-w-md bg-black/40 backdrop-blur-md border-2 border-white/40 rounded-3xl p-5 shadow-2xl space-y-3.5">
              <div className="flex items-center justify-between border-b border-white/20 pb-2">
                <span className="bg-white text-gray-900 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider">
                  CONTACTO DIRECTO
                </span>
                <span className="text-xs text-yellow-300 font-bold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>En Línea</span>
                </span>
              </div>

              {/* WhatsApp Phone: 910 321 417 */}
              <a
                href="https://wa.me/51910321417?text=%C2%A1Hola!%20Vi%20tu%20cat%C3%A1logo%20rin99105%20y%20quiero%20hacer%20un%20pedido%20de%20Yanbal%20%F0%9F%A7%A1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-white/10 hover:bg-[#25D366] hover:text-white p-3 rounded-2xl transition group border border-white/20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-md">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
                    </svg>
                  </div>
                  <div className="text-left">
                    <p className="text-[11px] text-gray-300 font-medium">WhatsApp Pedidos</p>
                    <p className="text-base font-black tracking-wide text-white">
                      +51 910 321 417
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-yellow-300 group-hover:text-white flex items-center gap-1">
                  Escribir →
                </span>
              </a>

              {/* Instagram Account: rin99105 */}
              <a
                href="https://instagram.com/rin99105"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-white/10 hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 p-3 rounded-2xl transition group border border-white/20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center text-white text-lg font-black shadow-md">
                    @
                  </div>
                  <div className="text-left">
                    <p className="text-[11px] text-gray-300 font-medium">Instagram Oficial</p>
                    <p className="text-sm font-black tracking-wider text-white font-mono">
                      rin99105
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-yellow-300 group-hover:text-white flex items-center gap-1">
                  Ver Perfil →
                </span>
              </a>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto pt-2">
              <a
                href="https://wa.me/51910321417?text=%C2%A1Hola!%20Quiero%20hacer%20un%20pedido%20de%20Yanbal%20%F0%9F%A7%A1"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20ba5a] text-white px-7 py-4 rounded-2xl text-base font-bold shadow-xl shadow-black/20 hover:scale-105 transition-all cursor-pointer"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
                </svg>
                <span>Hacer Pedido por WhatsApp</span>
              </a>

              <a
                href="#productos"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-yellow-100 text-[#1A1A1A] px-6 py-4 rounded-2xl text-base font-bold shadow-xl transition-all hover:scale-105 cursor-pointer"
              >
                <span>Ver Productos</span>
                <span className="text-base">🛍️</span>
              </a>
            </div>

            {/* Flyer Footer Note */}
            <p className="text-xs text-yellow-200/90 font-semibold tracking-wide border-t border-white/20 pt-3">
              *SI DESEAS SER CONSULTOR(A), ESCRÍBENOS AL +51 910 321 417. A TODO EL PERÚ.
            </p>

          </div>

          {/* Right Column: Visual Showcase of the 2 Real Catalog Images */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center order-2">
            <div className="relative group w-full max-w-lg lg:max-w-none">
              
              {/* Image selector tabs */}
              <div className="flex items-center justify-center gap-2 mb-3">
                <button
                  onClick={() => setActiveBanner("catalogo")}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeBanner === "catalogo"
                      ? "bg-white text-gray-900 shadow-md scale-105"
                      : "bg-black/30 text-white/80 hover:bg-black/40"
                  }`}
                >
                  🧴 Catálogo Productos
                </button>
                <button
                  onClick={() => setActiveBanner("perfumes")}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeBanner === "perfumes"
                      ? "bg-white text-gray-900 shadow-md scale-105"
                      : "bg-black/30 text-white/80 hover:bg-black/40"
                  }`}
                >
                  👑 Perfumería Yanbal
                </button>
              </div>

              {/* Outer Golden Glow */}
              <div className="absolute -inset-2 bg-gradient-to-r from-yellow-300 via-pink-400 to-orange-400 rounded-3xl opacity-40 blur-xl group-hover:opacity-70 transition duration-700"></div>

              {/* Showcase Card */}
              <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-[#F5F5F7] transition-transform duration-300 group-hover:scale-[1.01]">
                <div className="relative aspect-[9/16] sm:aspect-[4/5] w-full max-h-[560px] mx-auto flex items-center justify-center bg-gray-100">
                  <Image
                    src={activeBanner === "catalogo" ? "/catalogo-productos-yanbal.jpg" : "/perfumes-yanbal.jpg"}
                    alt="Catálogo Real de Productos Yanbal"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 650px"
                    priority
                    className="object-contain object-center"
                  />

                  {/* Floating Action Pill over the image */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 bg-black/80 backdrop-blur-md p-3 rounded-2xl border border-white/20">
                    <div className="flex items-center gap-2 text-white">
                      <span className="text-base">📸</span>
                      <p className="text-xs sm:text-sm font-bold leading-tight">
                        {activeBanner === "catalogo" ? "Ccori, Effective, Eau Vitale, Total Block" : "Ohm, Temptation, Osadía, Solo Elixir"}
                      </p>
                    </div>
                    <button
                      onClick={onOpenPoster}
                      className="text-xs font-bold bg-[#FF4500] hover:bg-[#FF2E44] text-white px-3 py-1.5 rounded-xl transition cursor-pointer flex items-center gap-1 shrink-0"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                      <span>Ver Foto</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Floating Badges */}
              <div className="hidden sm:flex absolute -top-4 -right-4 bg-white text-gray-900 border-2 border-orange-400 shadow-xl px-4 py-2 rounded-2xl items-center gap-2 text-xs font-black animate-bounce duration-1000">
                <span className="text-base">🛒</span>
                <span>¡Haz tu pedido ya!</span>
              </div>

              <div className="hidden sm:flex absolute -bottom-3 -left-3 bg-black/85 text-yellow-300 border border-yellow-400/50 shadow-xl px-4 py-2 rounded-2xl items-center gap-2 text-xs font-bold">
                <span className="text-base">✨</span>
                <span>Instagram @rin99105</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
