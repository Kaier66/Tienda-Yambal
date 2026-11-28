"use client";

import React, { useState } from "react";
import Image from "next/image";

interface PosterModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPhoto?: "home" | "catalogo";
}

export default function PosterModal({ isOpen, onClose, defaultPhoto = "home" }: PosterModalProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<"home" | "catalogo">(defaultPhoto);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
      {/* Click outside to close */}
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative z-10 max-w-2xl w-full bg-gradient-to-br from-[#FF2B44] to-[#FF8C2A] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/90">
        
        {/* Top Header & Switcher */}
        <div className="bg-white/95 backdrop-blur-md px-4 sm:px-6 py-3 border-b border-orange-200 flex flex-wrap items-center justify-between gap-2">
          
          {/* Tabs */}
          <div className="flex items-center gap-1.5 bg-orange-100/80 p-1 rounded-full border border-orange-200">
            <button
              onClick={() => setSelectedPhoto("home")}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedPhoto === "home"
                  ? "bg-[#FF4500] text-white shadow-xs"
                  : "text-gray-700 hover:text-orange-600"
              }`}
            >
              🎁 Afiche Home
            </button>
            <button
              onClick={() => setSelectedPhoto("catalogo")}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedPhoto === "catalogo"
                  ? "bg-[#FF4500] text-white shadow-xs"
                  : "text-gray-700 hover:text-orange-600"
              }`}
            >
              👑 Catálogo Perfumes
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-gray-800 hidden sm:inline">
              @rin99105
            </span>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 font-bold cursor-pointer transition"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Poster Image */}
        <div className="relative w-full aspect-[9/16] sm:aspect-[4/5] max-h-[75vh] bg-[#FFF8F5]">
          <Image
            src={selectedPhoto === "home" ? "/hero-banner.jpg" : "/catalogo-perfumes.jpg"}
            alt={selectedPhoto === "home" ? "Afiche Principal Yanbal Home" : "Catálogo Oficial de 9 Perfumes Yanbal"}
            fill
            sizes="(max-width: 768px) 100vw, 700px"
            className="object-contain object-center"
            priority
          />
        </div>

        {/* Bottom CTA bar */}
        <div className="p-4 bg-white/95 backdrop-blur-sm border-t border-orange-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-center sm:text-left">
            <p className="text-xs font-bold text-gray-900">
              {selectedPhoto === "home" ? "Afiche Oficial Yanbal • ¡Haz tu pedido ya!" : "Colección de los 9 Perfumes Oficiales Yanbal"}
            </p>
            <p className="text-[11px] text-gray-600">
              WhatsApp: +51 910 321 417 • Instagram: @rin99105
            </p>
          </div>

          <a
            href="https://wa.me/51910321417?text=%C2%A1Hola!%20Vi%20tu%20cat%C3%A1logo%20en%20Instagram%20@rin99105%20y%20quiero%20hacer%20un%20pedido%20de%20Yanbal%20%F0%9F%A7%A1"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-5 py-2.5 rounded-xl text-xs font-bold transition shadow-sm"
          >
            <span>Pedir por WhatsApp (+51 910 321 417)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
