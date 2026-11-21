"use client";

import React from "react";

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenPoster: () => void;
}

export default function Navbar({ cartCount, onOpenCart, onOpenPoster }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#F9D6DE]/90 backdrop-blur-md border-b border-[#F2BAC9] transition-all">
      {/* Top Banner Announcement */}
      <div className="bg-[#1A1A1A] text-white text-xs sm:text-sm py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full bg-[#FA9370] animate-pulse"></span>
        <span>✨ <strong>Campaña Abierta:</strong> ¡Estamos recibiendo tus pedidos de Yanbal con entregas rápidas! 🧡</span>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between">
        {/* Brand / Logo */}
        <div className="flex items-center gap-4">
          <a
            href="#"
            className="group flex flex-col items-start leading-none"
          >
            <span className="text-2xl sm:text-3xl font-black tracking-[0.25em] text-[#1A1A1A] transition-colors group-hover:text-[#B53457]">
              YANBAL
            </span>
            <span className="text-[10px] sm:text-xs text-[#7A3648] font-serif italic mt-0.5 tracking-normal">
              Consultora Oficial • Pedidos Directos
            </span>
          </a>
        </div>

        {/* Center Links (Desktop) */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-semibold text-[#3D1E26]">
          <a href="#hero" className="hover:text-[#B53457] transition-colors py-1">
            Inicio
          </a>
          <a href="#productos" className="hover:text-[#B53457] transition-colors py-1">
            Productos & Ofertas
          </a>
          <button
            onClick={onOpenPoster}
            className="hover:text-[#B53457] transition-colors py-1 flex items-center gap-1 cursor-pointer"
          >
            <span>Ver Afiche</span>
            <span className="bg-[#F26A8D] text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">Oficial</span>
          </button>
          <a href="#como-pedir" className="hover:text-[#B53457] transition-colors py-1">
            ¿Cómo Pedir?
          </a>
          <a href="#contacto" className="hover:text-[#B53457] transition-colors py-1">
            Contacto
          </a>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick WhatsApp button */}
          <a
            href="https://wa.me/?text=%C2%A1Hola!%20Quiero%20hacer%20un%20pedido%20de%20productos%20Yanbal%20%F0%9F%A7%A1"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba5a] text-white px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold shadow-sm transition-transform hover:scale-105"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
            </svg>
            <span>WhatsApp</span>
          </a>

          {/* Cart Trigger Button */}
          <button
            onClick={onOpenCart}
            aria-label="Abrir carrito de compras"
            className="relative flex items-center gap-2 bg-white/90 hover:bg-white text-[#1A1A1A] border border-[#F0A8BC] hover:border-[#B53457] px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer hover:shadow"
          >
            <svg
              className="w-4 h-4 text-[#B53457]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            <span className="hidden xs:inline">Mi Pedido</span>
            <span className="bg-[#B53457] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
