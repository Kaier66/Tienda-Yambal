"use client";

import React from "react";

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenPoster: () => void;
}

export default function Navbar({ cartCount, onOpenCart, onOpenPoster }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-orange-200 shadow-xs transition-all">
      {/* Top Banner Announcement */}
      <div className="bg-gradient-to-r from-[#FF2B44] via-[#FF5833] to-[#FF8C2A] text-white text-xs sm:text-sm py-2 px-4 text-center font-semibold tracking-wide flex items-center justify-center gap-2 shadow-inner">
        <span className="inline-block w-2 h-2 rounded-full bg-yellow-300 animate-ping"></span>
        <span>
          🎁 <strong>¡HAZ TU PEDIDO YA!</strong> Envíos a todo el Perú • WhatsApp: <strong>+51 910 321 417</strong> • @rin99105 🧡
        </span>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand / Logo (rin99105 & Yanbal) */}
        <div className="flex items-center gap-3">
          <a href="#" className="flex items-center gap-3 group">
            {/* Round Logo Badge */}
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FFD1DC] to-[#FFCCD7] border-2 border-[#FF5833] flex flex-col items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <span className="text-sm leading-none">✨</span>
              <span className="text-[10px] font-black text-[#6B21A8] font-mono leading-none mt-0.5">
                rin
              </span>
              <span className="text-[7px] text-gray-700 font-bold leading-none">
                99105
              </span>
            </div>

            <div className="flex flex-col items-start leading-none">
              <span className="text-xl sm:text-2xl font-black tracking-[0.2em] text-[#1A1A1A] group-hover:text-[#FF4500] transition-colors">
                YANBAL
              </span>
              <span className="text-[11px] text-[#FF5833] font-bold tracking-tight mt-0.5">
                🧡 @rin99105 • Catálogo Oficial
              </span>
            </div>
          </a>
        </div>

        {/* Center Links (Desktop) */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-bold text-gray-700">
          <a href="#hero" className="hover:text-[#FF4500] transition-colors py-1">
            Inicio
          </a>
          <a href="#productos" className="hover:text-[#FF4500] transition-colors py-1">
            Catálogo & Ofertas
          </a>
          <button
            onClick={onOpenPoster}
            className="hover:text-[#FF4500] transition-colors py-1 flex items-center gap-1 cursor-pointer"
          >
            <span>Ver Catálogo</span>
            <span className="bg-[#FF4500] text-white text-[10px] px-2 py-0.5 rounded-full font-black animate-pulse">
              Fotos
            </span>
          </button>
          <a href="#como-pedir" className="hover:text-[#FF4500] transition-colors py-1">
            ¿Cómo Pedir?
          </a>
          <a
            href="https://wa.me/51910321417?text=%C2%A1Hola!%20Deseo%20informaci%C3%B3n%20para%20ser%20consultor(a)%20Yanbal%20con%20rin99105%20%F0%9F%A7%A1"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#FF5833] hover:text-[#FF2B44] transition-colors py-1 font-extrabold flex items-center gap-1"
          >
            <span>Sé Consultora</span>
            <span className="text-xs">✨</span>
          </a>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Instagram Button @rin99105 */}
          <a
            href="https://instagram.com/rin99105"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white px-3.5 py-2 rounded-full text-xs font-bold shadow-xs transition-transform hover:scale-105"
            title="Síguenos en Instagram @rin99105"
          >
            <span>📸</span>
            <span>@rin99105</span>
          </a>

          {/* WhatsApp Direct Call to 910321417 */}
          <a
            href="https://wa.me/51910321417?text=%C2%A1Hola!%20Vi%20tu%20cat%C3%A1logo%20de%20Instagram%20rin99105%20y%20quiero%20hacer%20un%20pedido%20de%20Yanbal%20%F0%9F%A7%A1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba5a] text-white px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold shadow-sm transition-transform hover:scale-105"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
            </svg>
            <span className="hidden xs:inline">WhatsApp</span>
          </a>

          {/* Cart Trigger Button */}
          <button
            onClick={onOpenCart}
            aria-label="Abrir carrito de compras"
            className="relative flex items-center gap-2 bg-[#1A1A1A] hover:bg-[#333] text-white px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer hover:shadow-md"
          >
            <span className="text-base">🛒</span>
            <span className="hidden xs:inline">Mi Pedido</span>
            <span className="bg-[#FF4500] text-white text-xs font-black rounded-full w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
