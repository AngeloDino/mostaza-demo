import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Instagram, MessageCircle, MapPin } from 'lucide-react';

interface HeaderProps {
  cartItems: number;
  onCartClick: () => void;
}

export default function Header({ cartItems, onCartClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Mostaza</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-yellow-600 transition-colors">Inicio</a>
            <a href="#products" className="text-gray-700 hover:text-yellow-600 transition-colors">Productos</a>
            <a href="#inventory" className="text-gray-700 hover:text-yellow-600 transition-colors">Inventario</a>
            <a href="#contact" className="text-gray-700 hover:text-yellow-600 transition-colors">Contacto</a>
          </nav>

          {/* Right side icons */}
          <div className="flex items-center space-x-4">
            {/* Social Links */}
            <div className="hidden md:flex items-center space-x-2">
              <a 
                href="https://instagram.com/tiendamostazaoficial" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-pink-500 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://api.whatsapp.com/send?phone=573182225076" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-green-500 transition-colors"
              >
                <MessageCircle size={20} />
              </a>
            </div>

            {/* Cart */}
            <button 
              onClick={onCartClick}
              className="relative p-2 text-gray-700 hover:text-yellow-600 transition-colors"
            >
              <ShoppingCart size={24} />
              {cartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItems}
                </span>
              )}
            </button>

            {/* Mobile menu button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <nav className="py-4 space-y-2">
              <a 
                href="#home" 
                className="block px-4 py-2 text-gray-700 hover:bg-yellow-50 hover:text-yellow-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Inicio
              </a>
              <a 
                href="#products" 
                className="block px-4 py-2 text-gray-700 hover:bg-yellow-50 hover:text-yellow-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Productos
              </a>
              <a 
                href="#inventory" 
                className="block px-4 py-2 text-gray-700 hover:bg-yellow-50 hover:text-yellow-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Inventario
              </a>
              <a 
                href="#contact" 
                className="block px-4 py-2 text-gray-700 hover:bg-yellow-50 hover:text-yellow-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Contacto
              </a>
              <div className="flex items-center space-x-4 px-4 py-2">
                <a 
                  href="https://instagram.com/tiendamostazaoficial" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-pink-500 transition-colors"
                >
                  <Instagram size={20} />
                </a>
                <a 
                  href="https://api.whatsapp.com/send?phone=573182225076" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-green-500 transition-colors"
                >
                  <MessageCircle size={20} />
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}