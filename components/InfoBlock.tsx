import React from 'react';
import { Check, MessageSquare } from 'lucide-react';

export const InfoBlock: React.FC = () => {
  const capabilities = [
    "Breed recommendations",
    "Diet & nutrition plans",
    "Behavioral training tips",
    "Health symptom checking",
  ];

  return (
    <div className="bg-stone-900 py-24 relative overflow-hidden" id="care">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-center">
          
          <div className="mb-12 lg:mb-0">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand-900 border border-brand-700 text-brand-300 text-xs font-bold uppercase tracking-wider mb-6">
              AI-Powered Care
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-6">
              Expert advice, <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-brand-500">
                instantly available.
              </span>
            </h2>
            <p className="text-lg text-stone-300 mb-8 leading-relaxed">
              Not sure which food is best for your puppy? Wondering why your cat acts strange? Our AI Assistant is trained on vast veterinary data to give you reliable answers 24/7.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {capabilities.map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-brand-500/20 flex items-center justify-center">
                    <Check className="h-3 w-3 text-brand-400" />
                  </div>
                  <span className="text-stone-200 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <button onClick={() => document.querySelector<HTMLElement>('button[aria-label="Open AI Support"]')?.click()} className="group flex items-center space-x-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-2xl p-4 transition-all w-full sm:w-auto cursor-pointer">
               <div className="bg-brand-500 p-2 rounded-xl group-hover:scale-110 transition-transform">
                 <MessageSquare className="h-5 w-5 text-white" />
               </div>
               <div className="text-left">
                 <p className="text-xs text-brand-200 font-bold uppercase">Try it now</p>
                 <p className="text-white font-bold">Ask: "How do I train a puppy?"</p>
               </div>
            </button>
          </div>

          <div className="relative">
             <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10">
               <img src="https://images.unsplash.com/photo-1560743641-3914f2c45636?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Veterinarian with dog" className="object-cover w-full h-full" />
               <div className="absolute inset-0 bg-gradient-to-tr from-stone-900/60 to-transparent"></div>
               
               {/* Chat UI Mockup */}
               <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-lg transform translate-y-4 opacity-0 animate-fade-in-up" style={{animationFillMode: 'forwards'}}>
                  <div className="flex space-x-3 items-center mb-3">
                    <div className="h-8 w-8 rounded-full bg-brand-500 flex items-center justify-center">
                      <Bot className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="h-2 w-24 bg-white/50 rounded mb-1"></div>
                      <div className="h-2 w-16 bg-white/30 rounded"></div>
                    </div>
                  </div>
                  <div className="h-2 w-full bg-white/20 rounded mb-2"></div>
                  <div className="h-2 w-3/4 bg-white/20 rounded"></div>
               </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};
import { Bot } from 'lucide-react';