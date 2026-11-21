import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yanbal | Catálogo y Pedidos Online",
  description: "Estamos recibiendo pedidos. Descubre lo mejor en cuidado facial, maquillaje y fragancias Yanbal.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col font-sans bg-[#F9D6DE] text-gray-900 selection:bg-[#F26A8D] selection:text-white">
        {children}
      </body>
    </html>
  );
}
