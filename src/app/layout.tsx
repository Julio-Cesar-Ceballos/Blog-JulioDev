import "./globals.css";
import { Inter } from "next/font/google";
import "./globals.css";

// 1. Importamos el Navbar
import Navbar from "@/components/layout/Navbar";

const inter = Inter({ subsets: ["latin"] });


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-[#050505] text-white`}>
        <Navbar />
        <div className="pt-16">
          {children}
        </div>
      </body>
    </html>
  );
}