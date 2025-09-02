import React from 'react';
import { Instagram, MessageCircle, MapPin, Mail, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <h3 className="text-2xl font-bold">Mostaza</h3>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Somos fabricantes especializados en crear ropa única y de calidad desde Cali, Colombia. 
              Más de 5 años vistiendo a todo el país con nuestras creaciones originales.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://instagram.com/tiendamostazaoficial" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-pink-600 hover:bg-pink-700 rounded-full flex items-center justify-center transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://api.whatsapp.com/send?phone=573182225076" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center transition-colors"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-300 hover:text-yellow-400 transition-colors">Inicio</a></li>
              <li><a href="#products" className="text-gray-300 hover:text-yellow-400 transition-colors">Productos</a></li>
              <li><a href="#inventory" className="text-gray-300 hover:text-yellow-400 transition-colors">Inventario</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-yellow-400 transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contacto</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-gray-300">
                <MapPin size={16} />
                <span>Cali, Colombia</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <MessageCircle size={16} />
                <span>+57 318 222 5076</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <Instagram size={16} />
                <span>@tiendamostazaoficial</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Mostaza. Todos los derechos reservados.
            </p>
            <p className="text-gray-400 text-sm flex items-center mt-2 md:mt-0">
              Hecho con <Heart size={16} className="text-red-500 mx-1" /> en Colombia
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}