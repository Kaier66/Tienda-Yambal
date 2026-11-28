import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kami - Mi Tienda | Productos Yanbal",
  description: "¡Haz tu pedido ya! Productos Yanbal 100% originales con Kami - Mi Tienda. Contacto: +51 935 22 11 36. Envíos a todo el Perú.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col font-sans bg-[#FFF8F5] text-gray-900 selection:bg-[#FF4500] selection:text-white">
        {children}
      </body>
    </html>
  );
}
