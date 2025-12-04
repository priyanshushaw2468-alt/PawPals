import React from 'react';
import { Pet } from '../types';
import { Heart } from 'lucide-react';

const mockPets: Pet[] = [
  { id: '1', name: 'Luna', age: '2 years', breed: 'Golden Retriever Mix', temperament: 'Friendly, High Energy', imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
  { id: '2', name: 'Milo', age: '4 months', breed: 'Tabby Cat', temperament: 'Playful, Curious', imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
  { id: '3', name: 'Charlie', age: '5 years', breed: 'Beagle', temperament: 'Calm, Good with Kids', imageUrl: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
  { id: '4', name: 'Bella', age: '1 year', breed: 'French Bulldog', temperament: 'Affectionate, Chill', imageUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
  { id: '5', name: 'Max', age: '3 years', breed: 'German Shepherd', temperament: 'Loyal, Intelligent', imageUrl: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
  { id: '6', name: 'Daisy', age: '6 months', breed: 'Rabbit', temperament: 'Gentle, Quiet', imageUrl: 'https://images.unsplash.com/photo-1585110396000-c92857419dae?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
];

export const PetGrid: React.FC = () => {
  return (
    <div className="bg-white py-24" id="adopt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-stone-900 tracking-tight">Meet Our Adoptable Friends</h2>
          <p className="mt-4 text-xl text-stone-500 max-w-2xl mx-auto">Each of these lovely souls is waiting for a forever home.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {mockPets.map((pet) => (
            <div key={pet.id} className="group relative bg-white rounded-3xl shadow-lg shadow-stone-200/50 hover:shadow-2xl hover:shadow-stone-200 transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border border-stone-100">
              <div className="aspect-w-4 aspect-h-3 w-full overflow-hidden">
                <img
                  src={pet.imageUrl}
                  alt={pet.name}
                  className="w-full h-72 object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4">
                  <button className="bg-white/90 backdrop-blur p-2.5 rounded-full shadow-sm hover:text-red-500 transition-colors">
                    <Heart className="h-5 w-5" />
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-2xl font-bold text-stone-900">{pet.name}</h3>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-brand-50 text-brand-700">
                    {pet.age}
                  </span>
                </div>
                <p className="text-stone-500 font-medium mb-4">{pet.breed}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                   {pet.temperament.split(',').map((t, i) => (
                      <span key={i} className="px-3 py-1 bg-stone-100 text-stone-600 text-xs font-semibold rounded-lg">
                        {t.trim()}
                      </span>
                   ))}
                </div>
                <button className="w-full py-3.5 rounded-xl bg-stone-900 text-white font-bold hover:bg-stone-800 transition-colors">
                  Meet {pet.name}
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
            <button className="text-brand-600 font-bold hover:text-brand-700 text-lg border-b-2 border-brand-100 hover:border-brand-600 transition-all pb-1">
                View all pets →
            </button>
        </div>
      </div>
    </div>
  );
};