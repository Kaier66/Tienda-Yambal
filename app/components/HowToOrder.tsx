"use client";

import React from "react";

export default function HowToOrder() {
  const steps = [
    {
      number: "01",
      icon: "🛍️",
      title: "Elige tus Productos",
      desc: "Navega por nuestro catálogo o indícanos el nombre o código del producto Yanbal que deseas pedir.",
    },
    {
      number: "02",
      icon: "💬",
      title: "Envía tu Lista por WhatsApp",
      desc: "Con un solo clic te conectas directamente con tu Consultora. Te confirmamos precios de campaña, tonos y stock.",
    },
    {
      number: "03",
      icon: "📦",
      title: "Recibe en tu Domicilio",
      desc: "Coordinamos la entrega rápida y segura. Aceptamos Yape, Plin, Transferencias y Pago contra entrega según tu zona.",
    },
  ];

  return (
    <section id="como-pedir" className="py-16 sm:py-24 bg-white/60 border-y border-[#F2BAC9]/70 backdrop-blur-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold tracking-widest uppercase text-[#B53457] bg-white px-3.5 py-1.5 rounded-full border border-pink-200">
            Fácil, Rápido y Seguro
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            ¿Cómo hacer tu pedido?
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Comprar con tu Consultora Yanbal es súper sencillo. Sigue estos 3 pasos:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => (
            <div
              key={step.number}
              className="bg-white rounded-3xl p-8 border border-pink-100 shadow-sm hover:shadow-lg transition-all duration-300 relative group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-4xl p-3 bg-[#FFF0F4] rounded-2xl group-hover:scale-110 transition-transform">
                    {step.icon}
                  </span>
                  <span className="text-2xl font-black text-pink-200 font-mono">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {step.title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-gray-100 flex items-center gap-1.5 text-xs font-bold text-[#B53457]">
                <span>Paso {idx + 1} de 3</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>

        {/* Banner with payment methods and guarantee */}
        <div className="mt-14 bg-gradient-to-r from-[#1A1A1A] to-[#333333] text-white rounded-3xl p-8 sm:p-10 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <h3 className="text-xl sm:text-2xl font-black tracking-tight">
              ¿Tienes el catálogo físico o digital en PDF?
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
              También puedes enviarnos fotos o los códigos de los productos que viste en el catálogo vigente. ¡Te aplicamos las mejores promociones!
            </p>
          </div>

          <a
            href="https://wa.me/?text=%C2%A1Hola!%20Tengo%20un%20c%C3%B3digo%20del%20cat%C3%A1logo%20Yanbal%20que%20quiero%20pedir%20%F0%9F%A7%A1"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-sm px-7 py-3.5 rounded-2xl transition hover:scale-105 shadow-md flex items-center gap-2"
          >
            <span>Consultar por WhatsApp</span>
            <span>💬</span>
          </a>
        </div>

      </div>
    </section>
  );
}
