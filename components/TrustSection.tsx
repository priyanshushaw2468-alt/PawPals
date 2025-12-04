import React from 'react';
import { ShieldCheck, CalendarClock, HeartHandshake } from 'lucide-react';

export const TrustSection: React.FC = () => {
  return (
    <div className="bg-white py-24 border-t border-stone-50" id="credibility">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black text-stone-900">Adoption You Can Trust</h2>
          <p className="mt-4 text-stone-500">We take safety seriously so you can focus on love.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          
          <div className="group">
            <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-[2rem] bg-blue-50 mb-8 group-hover:scale-110 transition-transform duration-300">
              <ShieldCheck className="h-10 w-10 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-stone-900 mb-3">Verified Shelters</h3>
            <p className="text-stone-500 leading-relaxed px-4">
              We rigorously vet every shelter partner to ensure humane conditions and ethical practices.
            </p>
          </div>

          <div className="group">
            <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-[2rem] bg-green-50 mb-8 group-hover:scale-110 transition-transform duration-300">
              <CalendarClock className="h-10 w-10 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-stone-900 mb-3">Transparent History</h3>
            <p className="text-stone-500 leading-relaxed px-4">
              Full medical records and behavioral history provided for every pet. No hidden surprises.
            </p>
          </div>

          <div className="group">
            <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-[2rem] bg-purple-50 mb-8 group-hover:scale-110 transition-transform duration-300">
              <HeartHandshake className="h-10 w-10 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-stone-900 mb-3">Lifetime Support</h3>
            <p className="text-stone-500 leading-relaxed px-4">
              Our community and AI assistant are here for you long after the adoption papers are signed.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};