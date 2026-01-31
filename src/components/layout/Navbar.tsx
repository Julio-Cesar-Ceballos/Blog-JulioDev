import Link from 'next/link';
import { TerminalSquare } from 'lucide-react';

const Navbar = () => {
  return (
    // Barra fija con efecto cristal
    <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/50 backdrop-blur-md supports-[backdrop-filter]:bg-black/20">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo / Nombre */}
        <Link href="/" className="flex items-center space-x-2 text-white font-bold text-lg hover:text-blue-400 transition-colors">
          <TerminalSquare size={20} className="text-blue-500" />
          <span>Julio.dev</span>
        </Link>

        {/* Enlaces de navegación */}
        <div className="flex items-center space-x-6 text-sm font-medium text-gray-300">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <Link href="/blog" className="hover:text-white transition-colors">
            Blog
          </Link>
          {/* En el futuro aquí irá: Proyectos, Contacto, etc. */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;