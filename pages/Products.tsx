import React from 'react';
import { Flame, Leaf, Droplet, Tractor } from 'lucide-react';

const Products: React.FC = () => {
  const products = [
    {
      id: 'cbg',
      title: 'CBG',
      description: 'Biogas and Compressed biogas (CBG) for domestic PNG and green fuel for automobiles',
      details: 'For vehicles, bottling, and industry',
      icon: Flame,
      image: '/images/five.webp',
    },
    {
      id: 'bio-fert',
      title: 'Bio Fertilizer',
      description: 'Organic dry matters (ODM) processed as NPK enriched bio-fertilizer',
      details: 'Improves soil quality',
      icon: Leaf,
      image: '/images/bio.webp',
    },
    {
      id: 'liquid-fert',
      title: 'Liquid Fertilizer',
      description: 'Rich nutrients for agriculture',
      details: 'Nutrient-rich soil doses',
      icon: Droplet,
      image: '/images/liquid.webp',
    },
    {
      id: 'organic',
      title: 'Organic Farming',
      description: 'Crops of orange fruit and Napier grass using bio fertilisers and liquid fertilisers',
      details: 'Sustainable agriculture practices',
      icon: Tractor,
      image: '/images/org farm.webp',
    },
  ];

  return (
    <div className="w-full">
       {/* Header */}
       <div className="bg-emerald-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Our Products</h1>
          <p className="text-emerald-200 max-w-2xl mx-auto">High-quality organic outputs for energy and agriculture.</p>
        </div>
      </div>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col md:flex-row">
                <div className="md:w-1/2 h-64 md:h-auto relative">
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 p-2 rounded-lg shadow-sm">
                    <product.icon className="w-6 h-6 text-emerald-600" />
                  </div>
                </div>
                <div className="md:w-1/2 p-8 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{product.title}</h3>
                  <p className="text-slate-600 mb-4 leading-relaxed">
                    {product.description}
                  </p>
                  <div className="mt-auto pt-4 border-t border-slate-100">
                     <p className="text-emerald-700 font-medium text-sm flex items-center">
                        <span className="w-2 h-2 bg-amber-500 rounded-full mr-2"></span>
                        {product.details}
                     </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
