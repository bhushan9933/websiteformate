import React from 'react';
import { Target, Eye, Heart, Award, ShieldCheck, Sun, Users, Leaf } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="w-full">
       {/* Header */}
       <div className="bg-emerald-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">About Us</h1>
          <p className="text-emerald-200 max-w-2xl mx-auto">Building a sustainable future through innovation and agricultural expertise.</p>
        </div>
      </div>

      {/* Introduction */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Company Introduction</h2>
              <div className="text-slate-600 space-y-4 text-lg leading-relaxed">
                <p>
                  RNP URJA LLP is a group of technically enriched and experienced professionals with an agro background, which is the strength of the organization. Presently, RNP URJA is setting up a fully green biogas and biofertilizer plant with zero discharge in Pandhurna, Madhya Pradesh. The raw materials for the biogas plant may include Napier grass, cattle dung, and agro waste such as cotton straw, sorghum straw, maize straw, chana waste, groundnut waste, etc.
                </p>
                <p>
                  The firm will arrange the raw materials from its own farmhouse, goshala, and nearby resources. This is a completely GREEN PROJECT, as the process is expected to have zero discharge.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <img 
                src="/images/4.webp" 
                alt="RNP URJA Team or Facility" 
                className="rounded-xl shadow-2xl w-full object-cover h-[400px]" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-emerald-600">
              <div className="flex items-center mb-6">
                <Target className="w-10 h-10 text-emerald-600 mr-4" />
                <h3 className="text-2xl font-bold text-slate-900">Mission Statement</h3>
              </div>
              <p className="text-slate-700 text-lg italic">
                "To provide eco-friendly, cost-effective waste-to-energy products that reduce pollution and empower communities."
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-amber-500">
              <div className="flex items-center mb-6">
                <Eye className="w-10 h-10 text-amber-500 mr-4" />
                <h3 className="text-2xl font-bold text-slate-900">Vision Statement</h3>
              </div>
              <p className="text-slate-700 text-lg italic">
                "To become India’s leading renewable-energy partner for sustainable biogas infrastructure."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Core Values</h2>
            <div className="h-1 w-20 bg-emerald-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {/* Value 1 */}
            <div className="p-6 text-center border border-emerald-100 rounded-xl hover:shadow-lg transition-all bg-slate-50">
              <Leaf className="w-10 h-10 mx-auto text-emerald-600 mb-4" />
              <h4 className="font-bold text-slate-800">Sustainability</h4>
            </div>

            {/* Value 2 */}
            <div className="p-6 text-center border border-emerald-100 rounded-xl hover:shadow-lg transition-all bg-slate-50">
              <ShieldCheck className="w-10 h-10 mx-auto text-emerald-600 mb-4" />
              <h4 className="font-bold text-slate-800">Integrity</h4>
            </div>

             {/* Value 3 */}
             <div className="p-6 text-center border border-emerald-100 rounded-xl hover:shadow-lg transition-all bg-slate-50">
              <Sun className="w-10 h-10 mx-auto text-emerald-600 mb-4" />
              <h4 className="font-bold text-slate-800">Innovation</h4>
            </div>

             {/* Value 4 */}
             <div className="p-6 text-center border border-emerald-100 rounded-xl hover:shadow-lg transition-all bg-slate-50">
              <Award className="w-10 h-10 mx-auto text-emerald-600 mb-4" />
              <h4 className="font-bold text-slate-800">Quality</h4>
            </div>

             {/* Value 5 */}
             <div className="p-6 text-center border border-emerald-100 rounded-xl hover:shadow-lg transition-all bg-slate-50">
              <Users className="w-10 h-10 mx-auto text-emerald-600 mb-4" />
              <h4 className="font-bold text-slate-800">Customer Commitment</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Full Width Image */}
      <div className="w-full h-[400px] overflow-hidden">
        <img 
          src="/images/pexels-scottwebb-1048033.jpg" 
          alt="Biogas Plant Wide" 
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default About;