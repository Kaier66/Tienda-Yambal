"use client";

import React from "react";

export default function Footer() {
  return (
    <footer id="contacto" className="bg-[#1A1A1A] text-white pt-16 pb-12 border-t-4 border-[#FF4500]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFD1DC] to-[#FFCCD7] border-2 border-[#FF5833] flex flex-col items-center justify-center text-xs">
                <span>📸</span>
              </div>
              <div>
                <h3 className="text-xl font-black text-white tracking-wide font-mono">
                  @rin99105
                </h3>
                <p className="text-xs text-[#FF5833] font-bold">
                  Catálogo Oficial Yanbal
                </p>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed">
              Atención personalizada y asesoría de belleza directa. Productos 100% originales con garantía Yanbal: perfumes, colonias Eau Vitale, desodorantes Effective y Total Block. Envíos seguros a todo el Perú.
            </p>

            <div className="pt-1">
              <p className="text-xs font-bold text-yellow-300">
                *Si deseas ser consultor(a), escríbenos al +51 910 321 417. A todo el Perú.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#FF5833]">
              Categorías
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li>
                <a href="#productos" className="hover:text-orange-400 transition">
                  Perfumes Mujer (Ccori, Temptation, Osadía)
                </a>
              </li>
              <li>
                <a href="#productos" className="hover:text-orange-400 transition">
                  Perfumes Hombre (Ohm, Arom, Solo Elixir)
                </a>
              </li>
              <li>
                <a href="#productos" className="hover:text-orange-400 transition">
                  Eau Vitale & Body Splash Mix & Chic
                </a>
              </li>
              <li>
                <a href="#productos" className="hover:text-orange-400 transition">
                  Desodorantes Effective & Total Block
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Care & Exact Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#FF5833]">
              Contacto & Redes
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li className="flex items-center gap-2">
                <span className="text-emerald-400">📱</span>
                <a
                  href="https://wa.me/51910321417?text=%C2%A1Hola!%20Deseo%20hacer%20un%20pedido%20de%20Yanbal%20%F0%9F%A7%A1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-white hover:text-emerald-400 transition"
                >
                  WhatsApp: +51 910 321 417
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-pink-400">📸</span>
                <a
                  href="https://instagram.com/rin99105"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-white hover:text-pink-400 transition font-mono"
                >
                  Instagram: @rin99105
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>⏰</span>
                <span>Atención: Lunes a Domingo 8am - 10pm</span>
              </li>
              <li className="flex items-center gap-2">
                <span>🚚</span>
                <span>Envíos a domicilio a todo el Perú</span>
              </li>
            </ul>
          </div>

          {/* Payment Badges */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#FF5833]">
              Medios de Pago
            </h4>
            <div className="flex flex-wrap gap-2 text-[11px] text-gray-300">
              <span className="bg-white/10 px-2.5 py-1 rounded-md">Yape</span>
              <span className="bg-white/10 px-2.5 py-1 rounded-md">Plin</span>
              <span className="bg-white/10 px-2.5 py-1 rounded-md">Transferencias</span>
              <span className="bg-white/10 px-2.5 py-1 rounded-md">Pago contra entrega</span>
              <span className="bg-white/10 px-2.5 py-1 rounded-md">Tarjetas</span>
            </div>
            <div className="pt-2">
              <a
                href="https://wa.me/51910321417?text=%C2%A1Hola!%20Quiero%20hacer%20una%20consulta%20%F0%9F%A7%A1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-2.5 rounded-xl text-xs font-bold transition shadow"
              >
                <span>Chatear por WhatsApp</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500 gap-4">
          <p>
            © 2026 @rin99105 • Consultora Yanbal. Todos los derechos reservados.
          </p>
          <p className="text-gray-400">
            Yanbal es una marca registrada de Yanbal International.
          </p>
        </div>

      </div>
    </footer>
  );
}
