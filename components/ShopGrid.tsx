import React from 'react';
import { Product } from '../types';
import { ShoppingCart } from 'lucide-react';

const mockProducts: Product[] = [
  { id: '1', name: 'Tough Chew Toy', category: 'Toy', benefit: 'Durable rubber for heavy chewers.', price: '$14.99', imageUrl: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: '2', name: 'Orthopedic Bed', category: 'Bedding', benefit: 'Memory foam for joint support.', price: '$49.99', imageUrl: 'https://images.unsplash.com/photo-1591946614720-90a587da4a36?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: '3', name: 'Training Treats', category: 'Food', benefit: 'Low calorie, high reward.', price: '$8.99', imageUrl: 'https://images.unsplash.com/photo-1582798358481-d199fb7347bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: '4', name: 'Reflective Leash', category: 'Accessory', benefit: 'Safety for night walks.', price: '$19.99', imageUrl: 'https://images.unsplash.com/photo-1597843786271-105126d00337?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: '5', name: 'Slicker Brush', category: 'Grooming', benefit: 'Removes tangles easily.', price: '$12.50', imageUrl: 'https://images.unsplash.com/photo-1585846888147-3acd63a95202?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: '6', name: 'Agility Tunnel', category: 'Training', benefit: 'Fun exercise for active dogs.', price: '$35.00', imageUrl: 'https://images.unsplash.com/photo-1535930749574-1399327ce78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
];

export const ShopGrid: React.FC = () => {
  return (
    <div className="bg-stone-50 py-24" id="shop">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-black text-stone-900 tracking-tight">PawPals Shop</h2>
            <p className="mt-3 text-lg text-stone-500">Premium supplies for happy, healthy pets.</p>
          </div>
          <button className="hidden md:flex items-center text-stone-900 font-bold bg-white px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all">
            Browse Catalog
          </button>
        </div>
        
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {mockProducts.map((product) => (
            <div key={product.id} className="group bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-xl bg-stone-100 mb-4 relative">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-40 object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <button className="absolute bottom-2 right-2 p-2 bg-white rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 text-brand-600">
                  <ShoppingCart className="h-4 w-4" />
                </button>
              </div>
              <div className="flex flex-col">
                <p className="text-[10px] font-bold tracking-widest text-stone-400 uppercase mb-1">{product.category}</p>
                <h3 className="text-sm font-bold text-stone-900 mb-1 truncate">{product.name}</h3>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-base font-extrabold text-brand-600">{product.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 md:hidden text-center">
            <button className="w-full text-stone-900 font-bold bg-white px-6 py-4 rounded-xl shadow-sm hover:shadow-md transition-all">
                Browse Full Catalog
            </button>
        </div>
      </div>
    </div>
  );
};