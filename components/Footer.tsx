import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="mb-8 md:mb-0">
            <h3 className="text-white text-xl font-bold mb-4">PawPals</h3>
            <p className="text-sm leading-6">
              Connecting pets with loving homes and providing the care they deserve.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="hover:text-brand-500 transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="hover:text-brand-500 transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="hover:text-brand-500 transition-colors"><Instagram className="h-5 w-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#adopt" className="hover:text-white transition-colors">Adopt</a></li>
              <li><a href="#shop" className="hover:text-white transition-colors">Shop Supplies</a></li>
              <li><a href="#care" className="hover:text-white transition-colors">AI Advice</a></li>
              <li><a href="#credibility" className="hover:text-white transition-colors">Safety</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold uppercase tracking-wider mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center"><Mail className="h-4 w-4 mr-2" /> support@pawpals.com</li>
              <li className="flex items-center"><Phone className="h-4 w-4 mr-2" /> (555) 123-4567</li>
              <li className="flex items-center"><MapPin className="h-4 w-4 mr-2" /> 123 Puppy Lane, CA 90210</li>
            </ul>
          </div>
          
           <div>
            <h4 className="text-white font-semibold uppercase tracking-wider mb-4">Directory</h4>
            <p className="text-sm mb-4">Looking for a specific shelter?</p>
            <a href="#" className="inline-block bg-stone-700 hover:bg-stone-600 text-white py-2 px-4 rounded text-sm transition-colors">
              Browse Directory
            </a>
          </div>

        </div>
        <div className="mt-12 border-t border-stone-800 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} PawPals Adoption & Care. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
