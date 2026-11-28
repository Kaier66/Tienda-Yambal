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
      desc: "Con un solo clic te conectas directamente con nosotros (+51 910 321 417). Te confirmamos precios de campaña, tonos y stock.",
    },
    {
      number: "03",
      icon: "📦",
      title: "Recibe en tu Domicilio",
      desc: "Coordinamos la entrega rápida a todo el Perú. Aceptamos Yape, Plin, Transferencias y Pago contra entrega según tu zona.",
    },
  ];

  return (
    <section id="como-pedir" className="py-16 sm:py-24 bg-orange-50/60 border-y border-orange-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-black tracking-widest uppercase text-[#FF4500] bg-white px-3.5 py-1.5 rounded-full border border-orange-200 shadow-2xs">
            Fácil, Rápido y Seguro
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            ¿Cómo hacer tu pedido en Kami?
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Comprar con tu Consultora Yanbal es súper sencillo. Sigue estos 3 pasos:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => (
            <div
              key={step.number}
              className="bg-white rounded-3xl p-8 border border-orange-200 shadow-xs hover:shadow-xl transition-all duration-300 relative group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-4xl p-3 bg-orange-50 rounded-2xl group-hover:scale-110 transition-transform border border-orange-100">
                    {step.icon}
                  </span>
                  <span className="text-2xl font-black text-orange-200 font-mono">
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

              <div className="pt-6 mt-6 border-t border-gray-100 flex items-center gap-1.5 text-xs font-bold text-[#FF4500]">
                <span>Paso {idx + 1} de 3</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>

        {/* Banner with payment methods and consultant opportunity */}
        <div className="mt-14 bg-gradient-to-r from-[#FF263E] via-[#FF5430] to-[#FF8724] text-white rounded-3xl p-8 sm:p-10 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6 border-2 border-white/40">
          <div className="space-y-2 text-center lg:text-left">
            <span className="bg-yellow-300 text-gray-900 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider inline-block">
              ✨ OPORTUNIDAD CONSULTOR(A)
            </span>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight">
              ¿Deseas ser Consultor(a) Yanbal?
            </h3>
            <p className="text-xs sm:text-sm text-white/90 max-w-xl">
              *Si deseas ser consultor(a), escríbenos a todo el Perú. Únete a nuestro equipo con capacitación, catálogo virtual y excelentes comisiones.
            </p>
          </div>

          <a
            href="https://wa.me/51910321417?text=%C2%A1Hola!%20Quiero%20informaci%C3%B3n%20para%20ser%20consultor(a)%20Yanbal%20con%20rin99105%20%F0%9F%A7%A1"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-white hover:bg-yellow-100 text-[#FF2E44] font-black text-sm px-7 py-4 rounded-2xl transition hover:scale-105 shadow-lg flex items-center gap-2 cursor-pointer"
          >
            <span>Quiero ser Consultor(a)</span>
            <span>💬</span>
          </a>
        </div>

      </div>
    </section>
  );
}
