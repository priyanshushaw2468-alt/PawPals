import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-white pt-10 pb-20 sm:pt-16 sm:pb-24 lg:pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-6 text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-brand-50 text-brand-700 text-sm font-bold mb-6 border border-brand-100">
              <span className="flex h-2 w-2 rounded-full bg-brand-500 mr-2"></span>
              Over 5,000 pets adopted this year
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-stone-900 tracking-tight leading-[1.1] mb-6">
              Find your new <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-brand-600">
                best friend.
              </span>
            </h1>
            <p className="mt-4 text-lg text-stone-500 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Experience safe adoption from verified shelters, shop premium supplies, and get 24/7 expert care guidance from our intelligent AI assistant.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <a
                href="#adopt"
                className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-full text-white bg-brand-600 hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/30 transition-all duration-300 transform hover:-translate-y-1"
              >
                Start Adopting
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a
                href="#care"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-stone-200 text-lg font-bold rounded-full text-stone-700 bg-white hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700 transition-all duration-300"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Ask AI Assistant
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 mt-16 lg:mt-0 relative">
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl shadow-brand-900/10 rotate-2 hover:rotate-0 transition-all duration-700 ease-out">
              <img
                className="w-full h-full object-cover"
                src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Happy dog looking up"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-10 -left-6 md:bottom-10 md:-left-10 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce-slow">
              <div className="bg-green-100 p-3 rounded-full">
                <div className="h-3 w-3 bg-green-500 rounded-full"></div>
              </div>
              <div>
                <p className="text-sm font-bold text-stone-900">Verified Shelters</p>
                <p className="text-xs text-stone-500">100% Safe Adoption</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};