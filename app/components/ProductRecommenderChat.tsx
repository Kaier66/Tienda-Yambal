"use client";

import React, { useState, useRef, useEffect } from "react";
import { Product } from "../data/products";
import { getProductRecommendation } from "../lib/recommender";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  products?: Product[];
  followUpChips?: string[];
  timestamp: string;
}

interface ProductRecommenderChatProps {
  onAddToCart: (product: Product) => void;
}

export default function ProductRecommenderChat({ onAddToCart }: ProductRecommenderChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showCallout, setShowCallout] = useState(true);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [addedProductId, setAddedProductId] = useState<string | null>(null);

  const initialChips = [
    "☀️ Protector para piel grasa",
    "🧴 Rutina para arrugas y líneas",
    "💧 Piel seca o deshidratada",
    "🛡️ Diferencias Protectores Solares",
    "🌸 Perfume dulce o seductor",
    "💄 Labiales mate intransferibles",
    "🎁 Ideas para regalo especial",
  ];

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-1",
      sender: "bot",
      text: "¡Hola! 🌸 Soy tu Asesora de Belleza Yanbal. Estoy aquí para recomendarte el producto ideal según tu tipo de piel, ocasión o necesidad. ¿En qué te puedo asesorar hoy? 🧡",
      followUpChips: initialChips,
      timestamp: "Ahora",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setShowCallout(false);
    }
  }, [messages, isOpen, isTyping]);

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: "user-" + Date.now(),
      sender: "user",
      text: text,
      timestamp: "Ahora",
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setIsTyping(true);

    // Natural typing delay
    setTimeout(() => {
      const recommendation = getProductRecommendation(text);
      const botMsg: ChatMessage = {
        id: "bot-" + Date.now(),
        sender: "bot",
        text: recommendation.reply,
        products: recommendation.suggestedProducts,
        followUpChips: recommendation.followUpChips,
        timestamp: "Ahora",
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 500);
  };

  const handleAddProduct = (product: Product) => {
    onAddToCart(product);
    setAddedProductId(product.id);
    setTimeout(() => {
      setAddedProductId((curr) => (curr === product.id ? null : curr));
    }, 1500);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: "welcome-" + Date.now(),
        sender: "bot",
        text: "¡Chat reiniciado! 🌸 Cuéntame qué producto o necesidad tienes y con gusto te daré las mejores recomendaciones Yanbal.",
        followUpChips: initialChips,
        timestamp: "Ahora",
      },
    ]);
  };

  return (
    <>
      {/* Botón Flotante con Asesora en Vivo (Esquina inferior derecha) */}
      <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-50 flex flex-col items-end">
        {/* Tooltip de bienvenida interactivo */}
        {showCallout && !isOpen && (
          <div className="relative mb-3 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-2xl border-2 border-[#F2A4B8] text-xs text-gray-800 max-w-xs flex items-center gap-2.5 animate-bounce">
            <span className="text-xl">🌸</span>
            <span className="font-bold text-gray-900 leading-tight">
              ¿Dudas con tu piel? Te recomiendo el producto ideal 🧡
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowCallout(false);
              }}
              className="text-gray-400 hover:text-gray-700 font-bold ml-1 text-sm cursor-pointer"
              title="Cerrar sugerencia"
            >
              ✕
            </button>
            {/* Arrow triangle */}
            <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white border-b-2 border-r-2 border-[#F2A4B8] transform rotate-45"></div>
          </div>
        )}

        {/* Floating Avatar Button */}
        <button
          onClick={() => {
            setIsOpen(!isOpen);
            setShowCallout(false);
          }}
          aria-label="Abrir Asistente de Recomendaciones Yanbal"
          className="group relative flex items-center gap-2.5 bg-gradient-to-r from-[#1A1A1A] via-[#2D121B] to-[#1A1A1A] hover:from-[#B53457] hover:to-[#E35278] text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer border-2 border-pink-300/50"
        >
          {/* Animated online green badge */}
          <span className="relative flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border border-white"></span>
          </span>

          <span className="text-2xl filter drop-shadow">🌸</span>
          <div className="hidden sm:flex flex-col text-left leading-none">
            <span className="font-extrabold text-xs tracking-wide">
              Asesora en Vivo
            </span>
            <span className="text-[10px] text-pink-200 font-serif italic">
              Consultora Yanbal
            </span>
          </div>

          <span className="bg-[#E35278] text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
            IA
          </span>
        </button>
      </div>

      {/* Ventana de Chat Adaptada a la Tienda */}
      {isOpen && (
        <div className="fixed inset-0 sm:inset-auto sm:bottom-22 sm:right-6 z-50 w-full sm:w-[440px] sm:max-h-[640px] h-full sm:h-[84vh] bg-[#FFF5F7] sm:rounded-3xl shadow-2xl flex flex-col border-2 border-pink-200 overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-200">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-[#1A1A1A] via-[#351421] to-[#1A1A1A] text-white px-5 py-4 flex items-center justify-between border-b border-pink-300/30 shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-full bg-gradient-to-br from-[#F8CDD6] to-[#E35278] flex items-center justify-center text-2xl shadow-inner border border-white/40">
                <span>🌸</span>
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-black rounded-full"></span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-black text-sm text-white tracking-tight">
                    Asesora de Belleza Yanbal
                  </h3>
                  <span className="text-[10px] bg-[#E35278] text-white font-bold px-1.5 py-0.5 rounded-full">
                    En Vivo
                  </span>
                </div>
                <p className="text-[11px] text-pink-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>En línea • Recomendaciones personalizadas</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handleResetChat}
                title="Reiniciar chat"
                className="p-1.5 rounded-full hover:bg-white/10 text-gray-300 hover:text-white transition cursor-pointer text-xs"
              >
                🔄
              </button>
              <button
                onClick={() => setIsOpen(false)}
                title="Cerrar chat"
                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-gray-300 hover:text-white transition cursor-pointer text-base font-bold"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Subheader banner */}
          <div className="bg-[#F8D4DE] px-4 py-1.5 text-[11px] text-[#7A283B] font-medium flex items-center justify-between border-b border-pink-200">
            <span>✨ Asesoría dermatológica y cosmética personalizada</span>
            <span className="text-xs">🧡</span>
          </div>

          {/* Messages List Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                {/* Message Bubble */}
                <div
                  className={`max-w-[90%] rounded-2xl p-3.5 text-xs leading-relaxed shadow-xs ${
                    msg.sender === "user"
                      ? "bg-[#1A1A1A] text-white rounded-br-xs"
                      : "bg-white text-gray-800 border border-pink-100 rounded-bl-xs"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>

                {/* Fichas Interactivas dentro del Chat */}
                {msg.products && msg.products.length > 0 && (
                  <div className="mt-3 w-full space-y-2.5">
                    <p className="text-[11px] font-black uppercase tracking-wider text-[#9B2C47]">
                      Productos Recomendados:
                    </p>
                    <div className="space-y-2.5">
                      {msg.products.map((product) => {
                        const isAdded = addedProductId === product.id;
                        return (
                          <div
                            key={product.id}
                            className="bg-white rounded-2xl p-3.5 border-2 border-pink-100 shadow-sm flex items-center justify-between gap-3 hover:border-[#B53457] transition-all"
                          >
                            <div className="w-12 h-12 rounded-xl bg-pink-50 flex items-center justify-center text-2xl shrink-0 border border-pink-100">
                              {product.imageEmoji}
                            </div>

                            <div className="flex-1 min-w-0">
                              <h4 className="text-xs font-bold text-gray-900 truncate">
                                {product.name}
                              </h4>
                              <p className="text-[10px] text-gray-500 line-clamp-1">
                                {product.subtitle}
                              </p>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-xs font-black text-[#B53457]">
                                  S/ {product.price.toFixed(2)}
                                </span>
                                {product.badge && (
                                  <span className="text-[9px] bg-pink-100 text-[#8B2642] px-2 py-0.5 rounded-full font-bold">
                                    {product.badge}
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="flex flex-col gap-1.5 shrink-0">
                              {/* Botón + Pedir: Agrega al carrito */}
                              <button
                                onClick={() => handleAddProduct(product)}
                                className={`text-[11px] font-bold py-1.5 px-3 rounded-xl transition cursor-pointer flex items-center justify-center gap-1 shadow-xs ${
                                  isAdded
                                    ? "bg-emerald-600 text-white"
                                    : "bg-[#1A1A1A] hover:bg-[#333] text-white"
                                }`}
                              >
                                {isAdded ? "✓ ¡Listo!" : "+ Pedir"}
                              </button>

                              {/* Botón WhatsApp directo */}
                              <a
                                href={`https://wa.me/?text=${encodeURIComponent(
                                  `¡Hola! La asesora me recomendó el producto: *${product.name}* (S/ ${product.price.toFixed(2)}) 🧡`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[10px] font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 py-1 px-2.5 rounded-xl text-center border border-emerald-200 transition"
                              >
                                WhatsApp
                              </a>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Botones Rápidos (Chips) */}
                {msg.followUpChips && msg.followUpChips.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5 max-w-full">
                    {msg.followUpChips.map((chip, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(chip)}
                        className="text-[11px] font-medium bg-white hover:bg-[#FCEBF0] text-[#7A283B] border border-pink-200 hover:border-[#B53457] px-3 py-1.5 rounded-full shadow-2xs transition-all cursor-pointer text-left active:scale-95"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Indicador visual animado de 'La Asesora está buscando tu recomendación...' */}
            {isTyping && (
              <div className="flex items-center gap-2.5 text-xs text-gray-700 bg-white border border-pink-200 px-4 py-3 rounded-2xl w-fit shadow-xs animate-pulse">
                <span className="text-base">🌸</span>
                <span className="font-semibold text-xs text-[#7A283B]">
                  La Asesora está buscando tu recomendación...
                </span>
                <div className="flex gap-1 ml-1">
                  <span className="w-2 h-2 rounded-full bg-[#B53457] animate-bounce"></span>
                  <span className="w-2 h-2 rounded-full bg-[#B53457] animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-2 h-2 rounded-full bg-[#B53457] animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-white border-t border-pink-200 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Escribe tu consulta o tipo de piel..."
                className="flex-1 bg-[#FFF5F7] border border-pink-200 rounded-full px-4 py-2.5 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#B53457] focus:bg-white"
              />

              <button
                type="submit"
                disabled={!inputMessage.trim()}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition shrink-0 ${
                  inputMessage.trim()
                    ? "bg-[#B53457] text-white hover:bg-[#962544] cursor-pointer shadow-md active:scale-95"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                <svg className="w-4 h-4 fill-current transform rotate-90" viewBox="0 0 20 20">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </form>

            <div className="flex items-center justify-between text-[10px] text-gray-400 mt-2 px-2">
              <span>Yanbal Belleza & Consultoría Oficial</span>
              <a
                href="https://wa.me/?text=%C2%A1Hola!%20Quiero%20asesor%C3%ADa%20personalizada%20con%20una%20consultora%20Yanbal%20%F0%9F%A7%A1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 font-bold hover:underline"
              >
                Hablar con Consultora en WhatsApp
              </a>
            </div>
          </div>

        </div>
      )}
    </>
  );
}
