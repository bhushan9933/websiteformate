import React from 'react';
import { ArrowRight, Droplets, Leaf, Factory, Tractor } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/1.webp" 
            alt="Renewable Energy Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-emerald-900/70"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
            Renewable Energy, Bio-fertilizer <br/><span className="text-amber-400">&amp; Sustainable Future</span>
          </h1>
          <p className="text-lg md:text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Pioneering zero-discharge green projects for a cleaner tomorrow.
          </p>
          <Link to="/contact" className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-emerald-900 bg-amber-400 hover:bg-amber-300 transition-all shadow-lg hover:shadow-amber-400/50">
            Contact Us
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* About Summary Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-w-4 aspect-h-3 rounded-2xl overflow-hidden shadow-2xl">
                 <img 
                   src="/images/2.webp" 
                   alt="Biogas Plant" 
                   className="object-cover w-full h-full"
                 />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-amber-500 text-white p-6 rounded-xl shadow-xl hidden md:block">
                <p className="font-bold text-xl">Zero Discharge</p>
                <p className="text-sm opacity-90">Green Project</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm font-semibold uppercase tracking-wide">
                Who We Are
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                Pioneering Green Energy Solutions
              </h2>
              <p className="text-slate-600 leading-relaxed text-lg">
                RNP URJA LLP is a group of technically enriched and experienced professionals with an agro background, which is the strength of the organization. Presently, RNP URJA is setting up a fully green biogas and biofertilizer plant with zero discharge in Pandhurna, Madhya Pradesh. The raw materials for the biogas plant may include Napier grass, cattle dung, and agro waste such as cotton straw, sorghum straw, maize straw, chana waste, groundnut waste, etc.
              </p>
              <p className="text-slate-600 leading-relaxed text-lg">
                The firm will arrange the raw materials from its own farmhouse, goshala, and nearby resources. This is a completely GREEN PROJECT, as the process is expected to have zero discharge.
              </p>
              <Link to="/about" className="inline-flex items-center text-emerald-700 font-semibold hover:text-emerald-800 hover:underline decoration-2 underline-offset-4 transition-all">
                Read More About Us <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Product Overview */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Product Overview</h2>
            <div className="h-1 w-20 bg-amber-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-8 text-center group">
              <div className="w-16 h-16 mx-auto bg-emerald-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-emerald-600 transition-colors duration-300">
                <Factory className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">CBG</h3>
              <p className="text-slate-600">
                Biogas and Compressed biogas (CBG) for domestic PNG and green fuel for automobiles.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-8 text-center group">
              <div className="w-16 h-16 mx-auto bg-emerald-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-emerald-600 transition-colors duration-300">
                <Leaf className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Bio Fertilizer</h3>
              <p className="text-slate-600">
                Organic dry matters (ODM) will be processed as NPK enriched bio-fertilizer for organic farming and also improve the soil quality.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-8 text-center group">
              <div className="w-16 h-16 mx-auto bg-emerald-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-emerald-600 transition-colors duration-300">
                <Droplets className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Liquid Fertilizer</h3>
              <p className="text-slate-600">
                Rich nutrients for agriculture and to improve the soil quality.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-8 text-center group">
              <div className="w-16 h-16 mx-auto bg-emerald-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-emerald-600 transition-colors duration-300">
                <Tractor className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Organic Farming</h3>
              <p className="text-slate-600">
                Crops of orange fruit and Napier grass using bio fertilisers and liquid fertilisers.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
