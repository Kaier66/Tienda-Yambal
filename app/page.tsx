"use client";

import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductCatalog from "./components/ProductCatalog";
import HowToOrder from "./components/HowToOrder";
import Footer from "./components/Footer";
import CartDrawer, { CartItem } from "./components/CartDrawer";
import PosterModal from "./components/PosterModal";
import ProductRecommenderChat from "./components/ProductRecommenderChat";
import { Product } from "./data/products";

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isPosterOpen, setIsPosterOpen] = useState(false);
  const [posterMode, setPosterMode] = useState<"home" | "catalogo">("home");

  const handleOpenPoster = (mode: "home" | "catalogo" = "home") => {
    setPosterMode(mode);
    setIsPosterOpen(true);
  };

  // Handle Add to cart
  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  // Update item quantity
  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) => {
      return prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  // Remove item
  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  // Clear cart
  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8F5]">
      {/* Navigation */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenPoster={() => handleOpenPoster("home")}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section matching the FIRST IMAGE */}
        <Hero
          onOpenCart={() => setIsCartOpen(true)}
          onOpenPoster={() => handleOpenPoster("home")}
        />

        {/* Product Catalog matching the SECOND IMAGE with the 9 perfumes and more */}
        <ProductCatalog
          onAddToCart={handleAddToCart}
          onOpenPerfumesPoster={() => handleOpenPoster("catalogo")}
        />

        {/* How to Order Steps & Opportunity */}
        <HowToOrder />
      </main>

      {/* Footer */}
      <Footer />

      {/* Slide-out Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Lightbox for the official flyers */}
      <PosterModal
        isOpen={isPosterOpen}
        onClose={() => setIsPosterOpen(false)}
        defaultPhoto={posterMode}
      />

      {/* Interactive AI Product Recommender Chat */}
      <ProductRecommenderChat onAddToCart={handleAddToCart} />

      {/* Floating Bottom Quick Bar for Mobile */}
      <div className="fixed bottom-4 left-4 right-4 z-30 flex items-center justify-between gap-3 sm:hidden">
        <a
          href="https://wa.me/51910321417?text=%C2%A1Hola!%20Quiero%20hacer%20un%20pedido%20de%20Yanbal%20%F0%9F%A7%A1"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 px-4 rounded-full font-bold text-xs shadow-xl active:scale-95 transition"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
          </svg>
          <span>Pedir por WhatsApp</span>
        </a>

        {totalCartCount > 0 && (
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center justify-center gap-1.5 bg-[#1A1A1A] text-white py-3 px-5 rounded-full font-bold text-xs shadow-xl active:scale-95 transition shrink-0"
          >
            <span>🛍️</span>
            <span>{totalCartCount}</span>
          </button>
        )}
      </div>
    </div>
  );
}
