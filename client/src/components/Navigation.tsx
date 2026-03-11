import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLocation } from 'wouter';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  const navLinks = [
    { label: 'Inicio', path: '/' },
    { label: 'Servicios', path: '/servicios' },
    { label: 'Capacitación', path: '/capacitacion' },
    { label: 'Por qué elegirnos', path: '/por-que-elegirnos' },
    { label: 'Contacto', path: '/contacto' }
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="container flex items-center justify-between h-20">
        <a href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <img src="/serinds-logo.png" alt="SERINDS" className="h-12 w-12" />
          <span className="font-['Space_Grotesk'] font-bold text-xl text-gray-900">SERINDS</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.path}
              href={link.path}
              className={`font-medium transition-colors ${
                isActive(link.path)
                  ? 'text-blue-600 border-b-2 border-blue-600 pb-1'
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a href="/contacto" className="btn-primary">
            Contactanos
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-in slide-in-from-top">
          <div className="container py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                className={`font-medium transition-colors ${
                  isActive(link.path)
                    ? 'text-blue-600'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href="/contacto" className="btn-primary w-full text-center" onClick={() => setIsMenuOpen(false)}>
              Contactanos
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
