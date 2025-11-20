import React from 'react';
import { Wind, Trash2, Zap, Sprout, Heart, ThermometerSun, Globe, Leaf } from 'lucide-react';

const Sustainability: React.FC = () => {
  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-emerald-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Sustainability &amp; Impact</h1>
          <p className="text-emerald-200 max-w-2xl mx-auto">Driving positive change for the planet and our future.</p>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {/* Environmental */}
            <div className="p-8 bg-emerald-50 rounded-2xl border border-emerald-100 text-center hover:-translate-y-1 transition-transform duration-300">
              <div className="w-16 h-16 bg-emerald-200 text-emerald-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Environmental Benefits</h3>
              <ul className="space-y-4 text-left mx-auto inline-block">
                {/* <li className="flex items-center text-slate-700">
                  <Wind className="w-5 h-5 text-emerald-600 mr-3" />
                  Lower methane release
                </li> */}
                {/* <li className="flex items-center text-slate-700">
                  <Trash2 className="w-5 h-5 text-emerald-600 mr-3" />
                  Landfill reduction
                </li> */}
                <li className="flex items-center text-slate-700">
                  <Zap className="w-5 h-5 text-emerald-600 mr-3" />
                  Clean energy generation
                </li>
              </ul>
            </div>

            {/* Agricultural */}
            <div className="p-8 bg-amber-50 rounded-2xl border border-amber-100 text-center hover:-translate-y-1 transition-transform duration-300">
              <div className="w-16 h-16 bg-amber-200 text-amber-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sprout className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Agricultural Support</h3>
              <ul className="space-y-4 text-left mx-auto inline-block">
                <li className="flex items-center text-slate-700">
                  <Leaf className="w-5 h-5 text-amber-600 mr-3" />
                  Organic fertilizer output
                </li>
                <li className="flex items-center text-slate-700">
                  <Heart className="w-5 h-5 text-amber-600 mr-3" />
                  Soil health improvement
                </li>
              </ul>
            </div>

            {/* Climate */}
            <div className="p-8 bg-emerald-50 rounded-2xl border border-emerald-100 text-center hover:-translate-y-1 transition-transform duration-300">
              <div className="w-16 h-16 bg-emerald-200 text-emerald-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <ThermometerSun className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Climate Impact</h3>
              <ul className="space-y-4 text-left mx-auto inline-block">
                <li className="flex items-center text-slate-700">
                  <Wind className="w-5 h-5 text-emerald-600 mr-3" />
                  CO₂ Equalent
                </li>
                <li className="flex items-center text-slate-700">
                  <Zap className="w-5 h-5 text-emerald-600 mr-3" />
                  Renewable
                </li>
              </ul>
            </div>
          </div>

          {/* SDG Goals - Abstract Representation */}
          <div className="bg-slate-900 rounded-3xl p-10 text-center">
            <h3 className="text-white text-2xl font-bold mb-8">Aligned with UN Sustainable Development Goals</h3>
            <div className="flex flex-wrap justify-center gap-8">
               {/* Goal 7 */}
               <div className="w-32 h-32 bg-yellow-500 rounded-xl flex flex-col items-center justify-center p-2 shadow-lg">
                 <Zap className="text-white w-10 h-10 mb-2" />
                 <span className="text-white font-bold text-xs uppercase">Affordable & Clean Energy</span>
                 <span className="text-white font-black text-xl">7</span>
               </div>
                {/* Goal 11 */}
                <div className="w-32 h-32 bg-orange-500 rounded-xl flex flex-col items-center justify-center p-2 shadow-lg">
                 <Building2 className="text-white w-10 h-10 mb-2" />
                 <span className="text-white font-bold text-xs uppercase">Sustainable Cities</span>
                 <span className="text-white font-black text-xl">11</span>
               </div>
               {/* Goal 12 */}
               <div className="w-32 h-32 bg-amber-600 rounded-xl flex flex-col items-center justify-center p-2 shadow-lg">
                 <Trash2 className="text-white w-10 h-10 mb-2" />
                 <span className="text-white font-bold text-xs uppercase">Responsible Consumption</span>
                 <span className="text-white font-black text-xl">12</span>
               </div>
                {/* Goal 13 */}
                <div className="w-32 h-32 bg-emerald-700 rounded-xl flex flex-col items-center justify-center p-2 shadow-lg">
                 <Globe className="text-white w-10 h-10 mb-2" />
                 <span className="text-white font-bold text-xs uppercase">Climate Action</span>
                 <span className="text-white font-black text-xl">13</span>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Helper component for icon
function Building2(props: any) {
    return (
        <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
      <path d="M9 22v-4h6v4" />
      <path d="M8 6h.01" />
      <path d="M16 6h.01" />
      <path d="M12 6h.01" />
      <path d="M12 10h.01" />
      <path d="M12 14h.01" />
      <path d="M16 10h.01" />
      <path d="M16 14h.01" />
      <path d="M8 10h.01" />
      <path d="M8 14h.01" />
    </svg>
    )
}

export default Sustainability;