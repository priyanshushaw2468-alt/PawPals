import React from 'react';
import { Home, ShoppingBag, BookOpen, Bot } from 'lucide-react';

export const Features: React.FC = () => {
  const features = [
    {
      name: 'Adoptable Pets',
      description: 'Browse verified profiles for dogs, cats, and small animals looking for love.',
      icon: Home,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      name: 'Pet Shopping',
      description: 'Get everything you need from toys to treats. Curated for pet health.',
      icon: ShoppingBag,
      color: 'bg-orange-50 text-orange-600',
    },
    {
      name: 'Learning Resources',
      description: 'Access expert guides on training and behavior to be the best pet parent.',
      icon: BookOpen,
      color: 'bg-green-50 text-green-600',
    },
    {
      name: 'AI Care Assistant',
      description: 'Instant answers to your pet questions. From dietary needs to weird habits.',
      icon: Bot,
      color: 'bg-purple-50 text-purple-600',
    },
  ];

  return (
    <div className="py-24 bg-stone-50" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-brand-600 font-bold tracking-wider uppercase mb-2">Why Choose Us</h2>
          <p className="text-4xl font-black text-stone-900 tracking-tight mb-4">
            Everything your pet needs.
          </p>
          <p className="text-xl text-stone-500">
            We connect you with your future companion and provide the tools and knowledge to ensure they thrive.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.name} className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-stone-100 group">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${feature.color} group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">{feature.name}</h3>
              <p className="text-stone-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};