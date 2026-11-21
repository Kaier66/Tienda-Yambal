"use client";

import React from "react";

export default function Footer() {
  return (
    <footer id="contacto" className="bg-[#1A1A1A] text-white pt-16 pb-12 border-t border-pink-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <h3 className="text-3xl font-black tracking-[0.25em] text-white">
              YANBAL
            </h3>
            <p className="text-sm font-serif italic text-pink-200">
              Estamos recibiendo pedidos 🧡
            </p>
            <p className="text-xs text-gray-400 leading-relaxed">
              Atención personalizada de Consultora Independiente Yanbal. Productos originales, asesoría de belleza y promociones exclusivas de catálogo.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#FA9370]">
              Categorías
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li>
                <a href="#productos" className="hover:text-pink-300 transition">
                  Protectores Solares Total Block
                </a>
              </li>
              <li>
                <a href="#productos" className="hover:text-pink-300 transition">
                  Sueros & Cuidado Facial
                </a>
              </li>
              <li>
                <a href="#productos" className="hover:text-pink-300 transition">
                  Perfumería Femenina & Masculina
                </a>
              </li>
              <li>
                <a href="#productos" className="hover:text-pink-300 transition">
                  Maquillaje & Labiales Hydra-Lip
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#FA9370]">
              Atención & Pedidos
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li className="flex items-center gap-2">
                <span>📱</span>
                <span>Atención directa por WhatsApp</span>
              </li>
              <li className="flex items-center gap-2">
                <span>⏰</span>
                <span>Lunes a Domingo: 8:00 AM - 10:00 PM</span>
              </li>
              <li className="flex items-center gap-2">
                <span>🚚</span>
                <span>Envíos locales y a nivel nacional</span>
              </li>
              <li className="flex items-center gap-2">
                <span>🎁</span>
                <span>Muestras de fragancias de obsequio</span>
              </li>
            </ul>
          </div>

          {/* Payment Badges */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#FA9370]">
              Medios de Pago
            </h4>
            <div className="flex flex-wrap gap-2 text-[11px] text-gray-300">
              <span className="bg-white/10 px-2.5 py-1 rounded-md">Yape</span>
              <span className="bg-white/10 px-2.5 py-1 rounded-md">Plin</span>
              <span className="bg-white/10 px-2.5 py-1 rounded-md">Transferencia</span>
              <span className="bg-white/10 px-2.5 py-1 rounded-md">Efectivo contra entrega</span>
              <span className="bg-white/10 px-2.5 py-1 rounded-md">Tarjetas</span>
            </div>
            <div className="pt-2">
              <a
                href="https://wa.me/?text=%C2%A1Hola!%20Deseo%20hacer%20una%20consulta%20sobre%20productos%20Yanbal%20%F0%9F%A7%A1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-2 rounded-xl text-xs font-bold transition"
              >
                <span>Escríbenos directamente</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500 gap-4">
          <p>
            © 2026 Tienda Yanbal • Consultora Independiente. Todos los derechos reservados.
          </p>
          <p className="text-gray-400">
            Yanbal es una marca registrada de Yanbal International.
          </p>
        </div>

      </div>
    </footer>
  );
}
