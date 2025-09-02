import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import ProductCard from './ProductCard';

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  colors: string[];
  sizes: string[];
  stock: number;
  description: string;
}

interface ProductCatalogProps {
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

// Sample product data
const sampleProducts: Product[] = [
  {
    id: 1,
    name: "Camisa Casual Verde Menta",
    price: 45000,
    category: "Camisas",
    image: "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg",
    colors: ["Verde", "Azul", "Rosa"],
    sizes: ["S", "M", "L", "XL"],
    stock: 15,
    description: "Camisa cómoda perfecta para el día a día, fabricada con materiales de alta calidad."
  },
  {
    id: 2,
    name: "Vestido Tie-Dye Multicolor",
    price: 65000,
    category: "Vestidos",
    image: "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg",
    colors: ["Multicolor", "Azul", "Rosa"],
    sizes: ["XS", "S", "M", "L"],
    stock: 8,
    description: "Vestido único con diseño tie-dye, perfecto para ocasiones especiales."
  },
  {
    id: 3,
    name: "Blusa Elegante Coral",
    price: 55000,
    category: "Blusas",
    image: "https://images.pexels.com/photos/1006982/pexels-photo-1006982.jpeg",
    colors: ["Coral", "Negro", "Blanco"],
    sizes: ["S", "M", "L"],
    stock: 12,
    description: "Blusa elegante ideal para el trabajo o eventos formales."
  },
  {
    id: 4,
    name: "Conjunto Amarillo Mostaza",
    price: 85000,
    category: "Conjuntos",
    image: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg",
    colors: ["Amarillo", "Negro", "Beige"],
    sizes: ["S", "M", "L", "XL"],
    stock: 6,
    description: "Conjunto completo en color mostaza, nuestra especialidad."
  },
  {
    id: 5,
    name: "Camiseta Básica Colores",
    price: 35000,
    category: "Camisetas",
    image: "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg",
    colors: ["Rojo", "Negro", "Amarillo", "Verde", "Azul"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 25,
    description: "Camiseta básica disponible en múltiples colores vibrantes."
  },
  {
    id: 6,
    name: "Falda Plisada Tie-Dye",
    price: 48000,
    category: "Faldas",
    image: "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg",
    colors: ["Multicolor", "Azul", "Verde"],
    sizes: ["S", "M", "L"],
    stock: 3,
    description: "Falda plisada con diseño tie-dye único y moderno."
  }
];

export default function ProductCatalog({ onAddToCart, onViewDetails }: ProductCatalogProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [sortBy, setSortBy] = useState('name');

  const categories = ['Todos', ...new Set(sampleProducts.map(p => p.category))];

  const filteredProducts = sampleProducts
    .filter(product => 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (selectedCategory === 'Todos' || product.category === selectedCategory)
    )
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'stock') return b.stock - a.stock;
      return 0;
    });

  return (
    <section id="products" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Nuestros Productos</h2>
          <p className="text-xl text-gray-600">
            Descubre nuestra colección de ropa única, fabricada con amor en Cali
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-3 text-gray-400" size={20} />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent appearance-none bg-white"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="name">Ordenar por nombre</option>
                <option value="price-low">Precio: menor a mayor</option>
                <option value="price-high">Precio: mayor a menor</option>
                <option value="stock">Más disponibles</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No se encontraron productos que coincidan con tu búsqueda.</p>
          </div>
        )}
      </div>
    </section>
  );
}