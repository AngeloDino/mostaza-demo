import React from 'react';
import { ShoppingBag, Truck, Users } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-br from-yellow-50 to-orange-50 py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            Bienvenidos a <span className="text-yellow-600">Mostaza</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Somos fabricantes especializados en crear ropa única y de calidad. 
            Desde Cali, Colombia, llevamos más de 5 años vistiendo a todo el país 
            con nuestras creaciones originales.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#products"
              className="bg-yellow-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-yellow-700 transition-colors inline-flex items-center justify-center"
            >
              <ShoppingBag className="mr-2" size={20} />
              Ver Productos
            </a>
            <a 
              href="https://api.whatsapp.com/send?phone=573182225076"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors inline-flex items-center justify-center"
            >
              Contactar por WhatsApp
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="text-yellow-600" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Fabricantes Directos</h3>
            <p className="text-gray-600">
              Creamos cada prenda con dedicación y calidad, eliminando intermediarios 
              para ofrecerte los mejores precios.
            </p>
          </div>

          <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Truck className="text-yellow-600" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Envíos Nacionales</h3>
            <p className="text-gray-600">
              Llevamos nuestros productos a toda Colombia con envíos seguros y rápidos. 
              Domicilios gratis en Cali.
            </p>
          </div>

          <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="text-yellow-600" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Ventas al Detal y Mayor</h3>
            <p className="text-gray-600">
              Atendemos tanto clientes individuales como empresas. 
              Precios especiales para compras por mayor.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}