"use client";

import React, { useState } from "react";
import { Product } from "../data/products";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState("");
  const [customerCity, setCustomerCity] = useState("");

  if (!isOpen) return null;

  const totalAmount = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const generateWhatsAppUrl = () => {
    let message = "¡Hola! Quisiera realizar el siguiente pedido de Yanbal del catálogo @rin99105 🧡:\n\n";

    items.forEach((item) => {
      message += `• ${item.quantity}x ${item.product.name} (S/ ${(
        item.product.price * item.quantity
      ).toFixed(2)})\n`;
    });

    message += `\n*Total Estimado:* S/ ${totalAmount.toFixed(2)}`;

    if (customerName.trim()) {
      message += `\n*Nombre:* ${customerName.trim()}`;
    }
    if (customerCity.trim()) {
      message += `\n*Ciudad / Entrega:* ${customerCity.trim()}`;
    }

    message += "\n\n¿Me podrías confirmar disponibilidad y entrega a domicilio? ¡Muchas gracias!";

    return `https://wa.me/51910321417?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FFF5F7] shadow-2xl flex flex-col border-l border-pink-200">
          
          {/* Header */}
          <div className="p-5 bg-white border-b border-pink-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl">🛍️</span>
              <div>
                <h3 className="text-lg font-black text-gray-900 tracking-tight">
                  Tu Pedido Yanbal
                </h3>
                <p className="text-xs text-gray-500">
                  {totalItemsCount} {totalItemsCount === 1 ? "producto" : "productos"} en la lista
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Body items list */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-20 h-20 rounded-full bg-pink-100 flex items-center justify-center text-3xl">
                  🛒
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-bold text-gray-900">
                    Tu lista de pedido está vacía
                  </h4>
                  <p className="text-xs text-gray-500 max-w-xs">
                    Explora nuestros productos de catálogo y agrégalos con el botón &ldquo;Al Pedido&rdquo;.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="bg-[#1A1A1A] hover:bg-[#333] text-white text-xs font-bold px-6 py-3 rounded-full cursor-pointer transition shadow"
                >
                  Ver Catálogo de Productos
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="bg-white rounded-2xl p-3.5 border border-pink-100 shadow-xs flex items-center justify-between gap-3"
                    >
                      {/* Emoji Icon */}
                      <div className="w-12 h-12 rounded-xl bg-pink-50 flex items-center justify-center text-2xl shrink-0">
                        {item.product.imageEmoji}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs sm:text-sm font-bold text-gray-900 truncate">
                          {item.product.name}
                        </h4>
                        <p className="text-[11px] text-[#B53457] font-semibold">
                          S/ {item.product.price.toFixed(2)} c/u
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, -1)}
                          className="w-6 h-6 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold flex items-center justify-center cursor-pointer transition"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-gray-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, 1)}
                          className="w-6 h-6 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold flex items-center justify-center cursor-pointer transition"
                        >
                          +
                        </button>
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="ml-1 text-gray-400 hover:text-red-500 text-xs p-1 cursor-pointer"
                          title="Eliminar producto"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Optional Customer Details for the message */}
                <div className="bg-white rounded-2xl p-4 border border-pink-100 space-y-3 mt-4">
                  <p className="text-xs font-bold text-gray-800 flex items-center gap-1">
                    <span>📝</span>
                    <span>Tus datos para el envío (Opcional):</span>
                  </p>
                  <div>
                    <input
                      type="text"
                      placeholder="Tu Nombre completo"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-[#FFF5F7] border border-pink-200 rounded-xl px-3 py-2 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#B53457]"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Ciudad / Distrito de entrega"
                      value={customerCity}
                      onChange={(e) => setCustomerCity(e.target.value)}
                      className="w-full bg-[#FFF5F7] border border-pink-200 rounded-xl px-3 py-2 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#B53457]"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    onClick={onClearCart}
                    className="text-[11px] text-gray-400 hover:text-red-500 underline cursor-pointer"
                  >
                    Vaciar todo el pedido
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Footer Checkout Summary */}
          {items.length > 0 && (
            <div className="p-5 bg-white border-t border-pink-200 space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-gray-600">
                  <span>Subtotal estimado:</span>
                  <span>S/ {totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-600">
                  <span>Coordinación de envío:</span>
                  <span className="text-emerald-600 font-medium">Por coordinar</span>
                </div>
                <div className="flex justify-between text-base font-black text-gray-900 pt-2 border-t border-gray-100">
                  <span>Total Estimado:</span>
                  <span className="text-xl text-[#B53457]">
                    S/ {totalAmount.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* WhatsApp Checkout Button */}
              <a
                href={generateWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white py-3.5 px-4 rounded-2xl text-sm font-bold shadow-lg shadow-emerald-500/20 transition hover:scale-[1.02] cursor-pointer text-center"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
                </svg>
                <span>Enviar Pedido por WhatsApp</span>
              </a>

              <p className="text-[10px] text-center text-gray-400">
                Al presionar, se abrirá WhatsApp con el resumen listo para enviar a la Consultora.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
