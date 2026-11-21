"use client";

import React from "react";
import Image from "next/image";

interface HeroProps {
  onOpenCart: () => void;
  onOpenPoster: () => void;
}

export default function Hero({ onOpenCart, onOpenPoster }: HeroProps) {
  return (
    <section id="hero" className="relative overflow-hidden pt-6 pb-12 sm:pb-20 lg:py-16">
      {/* Decorative ambient gradients */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-[#FFCCD7] rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-96 h-96 bg-[#FCD5DE] rounded-full blur-3xl opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Visual Hero Poster (Matches the user's image exactly) */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center order-2 lg:order-1">
            <div className="relative group w-full max-w-md sm:max-w-lg lg:max-w-none">
              {/* Glow Frame */}
              <div className="absolute -inset-2 bg-gradient-to-r from-[#F0809C] via-[#FA9370] to-[#E35278] rounded-[2.5rem] opacity-30 blur-xl group-hover:opacity-50 transition duration-700"></div>

              {/* Main Card with the image */}
              <div className="relative rounded-[2rem] overflow-hidden border-4 border-white/80 shadow-2xl bg-[#F8CDD6] transition-transform duration-300 group-hover:scale-[1.01]">
                <div className="relative aspect-[9/16] w-full max-h-[640px] sm:max-h-[720px] mx-auto bg-[#F8CDD6] flex items-center justify-center">
                  <Image
                    src="/yanbal-hero.jpg"
                    alt="Yanbal - Estamos recibiendo pedidos"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                    priority
                    className="object-contain sm:object-cover object-center"
                  />

                  {/* Floating Action Pill over the image */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 bg-white/95 backdrop-blur-md p-3 rounded-2xl shadow-lg border border-pink-100">
                    <div className="flex items-center gap-2">
                      <span className="flex h-3 w-3 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E35278] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-[#E35278]"></span>
                      </span>
                      <p className="text-xs sm:text-sm font-bold text-gray-900 leading-tight">
                        Campaña Vigente 2026
                      </p>
                    </div>
                    <button
                      onClick={onOpenPoster}
                      className="text-xs font-bold bg-[#1A1A1A] hover:bg-[#333] text-white px-3 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1 shrink-0"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                      <span>Ampliar</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Little Floating Badges */}
              <div className="hidden sm:flex absolute -top-4 -right-4 bg-white/95 backdrop-blur-sm border border-pink-200 shadow-xl px-4 py-2.5 rounded-2xl items-center gap-2 text-xs font-bold text-gray-800 animate-bounce duration-1000">
                <span className="text-base">🧡</span>
                <span>¡Pedidos Abiertos Hoy!</span>
              </div>

              <div className="hidden sm:flex absolute -bottom-3 -left-3 bg-white/95 backdrop-blur-sm border border-pink-200 shadow-xl px-4 py-2.5 rounded-2xl items-center gap-2 text-xs font-bold text-gray-800">
                <span className="text-base">✨</span>
                <span>100% Original Yanbal</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Content & Direct Action */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left order-1 lg:order-2 space-y-6">
            
            {/* Tag / Pill */}
            <div className="inline-flex items-center gap-2 bg-white/80 border border-[#F2BAC9] px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-[#8B2642] shadow-sm">
              <span className="text-sm">🌸</span>
              <span>Consultora Autorizada Yanbal</span>
            </div>

            {/* Main Brand Title - Exact matching design */}
            <div className="space-y-3">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-[0.25em] text-[#1A1A1A] uppercase leading-none">
                YANBAL
              </h1>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#1A1A1A] tracking-tight leading-tight">
                Estamos recibiendo pedidos<span className="inline-block hover:scale-125 transition-transform duration-200">🧡</span>
              </h2>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-[#4A2832] max-w-xl font-normal leading-relaxed">
              Descubre lo más destacado en <strong>cuidado facial</strong>, <strong>protectores solares Total Block</strong>, 
              <strong> fragancias exclusivas</strong> y <strong>maquillaje de alta cobertura</strong>. Haz tu pedido fácil y rápido con atención directa por WhatsApp.
            </p>

            {/* Quick action buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto pt-2">
              <a
                href="https://wa.me/?text=%C2%A1Hola!%20Vi%20tu%20p%C3%A1gina%20de%20Yanbal%20y%20quiero%20hacer%20un%20pedido%20%F0%9F%A7%A1"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20ba5a] text-white px-7 py-4 rounded-2xl text-base font-bold shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
                </svg>
                <span>Hacer Pedido por WhatsApp</span>
              </a>

              <a
                href="#productos"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1A1A1A] hover:bg-[#333333] text-white px-6 py-4 rounded-2xl text-base font-bold shadow-md transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Explorar Productos</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </a>
            </div>

            {/* Feature highlights grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full pt-4 border-t border-[#F2BAC9]/60">
              <div className="bg-white/60 backdrop-blur-xs p-3 rounded-xl border border-white/60 flex items-center gap-2.5">
                <span className="text-xl">🚚</span>
                <div className="text-left">
                  <p className="text-xs font-bold text-gray-900">Envíos Rápidos</p>
                  <p className="text-[10px] text-gray-600">A todo el país</p>
                </div>
              </div>

              <div className="bg-white/60 backdrop-blur-xs p-3 rounded-xl border border-white/60 flex items-center gap-2.5">
                <span className="text-xl">✨</span>
                <div className="text-left">
                  <p className="text-xs font-bold text-gray-900">100% Original</p>
                  <p className="text-[10px] text-gray-600">Garantía Yanbal</p>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 bg-white/60 backdrop-blur-xs p-3 rounded-xl border border-white/60 flex items-center gap-2.5">
                <span className="text-xl">💬</span>
                <div className="text-left">
                  <p className="text-xs font-bold text-gray-900">Asesoría Directa</p>
                  <p className="text-[10px] text-gray-600">Tips de belleza</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
