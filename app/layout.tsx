import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "@rin99105 | Catálogo Oficial de Productos Yanbal",
  description: "Catálogo de productos Yanbal en Instagram @rin99105. Perfumería fina, colonias Eau Vitale, desodorantes Effective y Total Block. WhatsApp pedidos: +51 910 321 417. Envíos a todo el Perú.",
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
