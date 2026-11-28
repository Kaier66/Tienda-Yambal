"use client";

import React from "react";
import Image from "next/image";

interface PosterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PosterModal({ isOpen, onClose }: PosterModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
      {/* Click outside to close */}
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative z-10 max-w-3xl w-full bg-gradient-to-br from-[#FF2B44] to-[#FF8C2A] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/90">
        
        {/* Top Header */}
        <div className="bg-white/95 backdrop-blur-md px-5 py-3 border-b border-orange-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-black tracking-widest text-[#1A1A1A]">
              KAMI • YANBAL
            </span>
            <span className="text-xs bg-[#FF4500] text-white px-2.5 py-0.5 rounded-full font-bold">
              Afiche Oficial
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 font-bold cursor-pointer transition"
          >
            ✕
          </button>
        </div>

        {/* Poster Image */}
        <div className="relative w-full aspect-[940/788] max-h-[75vh] bg-[#FF3B30]">
          <Image
            src="/kami-hero.jpg"
            alt="Afiche Kami Mi Tienda - Productos Yanbal"
            fill
            sizes="(max-width: 768px) 100vw, 800px"
            className="object-contain object-center"
            priority
          />
        </div>

        {/* Bottom CTA bar */}
        <div className="p-4 bg-white/95 backdrop-blur-sm border-t border-orange-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-center sm:text-left">
            <p className="text-xs font-bold text-gray-900">
              ¡Haz tu pedido ya! • Kami - Mi Tienda 🧡
            </p>
            <p className="text-[11px] text-gray-600">
              WhatsApp: +51 935 22 11 36 • @mitienditakami
            </p>
          </div>

          <a
            href="https://wa.me/51935221136?text=%C2%A1Hola%20Kami!%20Vi%20tu%20afiche%20y%20quiero%20hacer%20un%20pedido%20de%20Yanbal%20%F0%9F%A7%A1"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-5 py-2.5 rounded-xl text-xs font-bold transition shadow-sm"
          >
            <span>Pedir por WhatsApp (+51 935 22 11 36)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
