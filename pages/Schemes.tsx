import React from 'react';
import { FileText, CheckCircle2 } from 'lucide-react';

const Schemes: React.FC = () => {
  const schemes = [
    "MNRE Subsidy Programs",
    "State Renewable Energy Schemes",
    "NABARD Loan Support",
    "PM-KUSUM Integration Options"
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-emerald-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Government Schemes</h1>
          <p className="text-emerald-200 max-w-2xl mx-auto">Leveraging national support for renewable infrastructure.</p>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 shadow-lg">
             <div className="flex items-center mb-8">
               <div className="p-3 bg-amber-100 rounded-full mr-4">
                 <FileText className="text-amber-600 w-8 h-8" />
               </div>
               <h2 className="text-2xl font-bold text-slate-900">Available Programs</h2>
             </div>
             
             <ul className="space-y-6">
               {schemes.map((scheme, index) => (
                 <li key={index} className="flex items-start p-4 bg-white rounded-lg border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                   <CheckCircle2 className="text-emerald-600 w-6 h-6 mt-0.5 mr-4 flex-shrink-0" />
                   <span className="text-lg font-medium text-slate-800">{scheme}</span>
                 </li>
               ))}
             </ul>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Schemes;
