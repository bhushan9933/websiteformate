import React from 'react';
import { Building2, Zap, Sprout } from 'lucide-react';

const Verticals: React.FC = () => {
  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-emerald-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Business Verticals</h1>
          <p className="text-emerald-200 max-w-2xl mx-auto">Committed to environmental protection and green energy production.</p>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100">
             <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="flex-1 space-y-6">
                    <div className="flex items-center space-x-4 mb-6">
                        <div className="p-3 bg-amber-500 rounded-lg text-white">
                            <Building2 size={32} />
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900">Biogas &amp; Bio-Fertilizer Under Construction....</h2>
                    </div>
                    <p className="text-slate-700 text-lg leading-relaxed">
                        RNP URJA is committed towards protection of environment and to produce renewable and green energy. Biogas and Bio fertiliser plant. At present RNP URJA is working to set up Biogas and Bio fertiliser plant.
                    </p>
                    <div className="grid grid-cols-2 gap-4 mt-6">
                        <div className="flex items-center space-x-2 text-emerald-700 font-medium">
                            <Zap className="w-5 h-5" />
                            <span>Green Energy</span>
                        </div>
                        <div className="flex items-center space-x-2 text-emerald-700 font-medium">
                            <Sprout className="w-5 h-5" />
                            <span>Eco Protection</span>
                        </div>
                    </div>
                </div>
                <div className="flex-1">
                     <img 
                        src="/images/OIP.webp" 
                        alt="Industrial Biogas Setup"
                        className="rounded-xl shadow-lg w-full h-auto"
                     />
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Verticals;
