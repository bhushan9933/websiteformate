import React from 'react';
import { ExternalLink, Link as LinkIcon } from 'lucide-react';

const Links: React.FC = () => {
  const links = [
    { title: "Ministry of Petroleum & Natural Gas", url: "https://mopng.gov.in/en" },
    { title: "Department of Fertilizers", url: "https://www.fert.nic.in/" },
    { title: "Department of Chemicals & Petro-Chemicals", url: "https://chemicals.gov.in/" },
    { title: "Petroleum & Explosives Safety Organization (PESO)", url: "https://www.peso.gov.in/" },
    { title: "Ministry of New and Renewable Energy", url: "https://mnre.gov.in/en/" },
    { title: "Central Pollution Control Board (CPCB)", url: "https://www.cpcb.nic.in/" },
    { title: "Madhya Pradesh Pollution Control Board", url: "https://mppcb.mp.gov.in/" },
    { title: "Madhya Pradesh Urja Vikas Nigam Ltd", url: "https://mprenewable.nic.in/" },
    { title: "MP Industrial Development Corporation Ltd", url: "https://invest.mp.gov.in/" },
    { title: "Startup MP", url: "https://startup.mp.gov.in" },
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-emerald-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block p-4 bg-white/10 rounded-full mb-6">
             <LinkIcon className="w-8 h-8 text-amber-400" />
          </div>
          <h1 className="text-4xl font-bold mb-4">Useful Links</h1>
          <p className="text-emerald-200 max-w-3xl mx-auto text-lg">
            This page provides important external resources, government portals, policy guidelines, certification authorities, and knowledge bases related to biogas, bio-CNG, waste-to-energy, and renewable energy in India.
          </p>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {links.map((link, index) => (
               <a 
                 key={index} 
                 href={link.url} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="group flex items-center p-6 bg-slate-50 border border-slate-200 rounded-xl hover:bg-white hover:border-emerald-300 hover:shadow-lg transition-all duration-300"
               >
                 <div className="flex-grow">
                   <h3 className="text-slate-800 font-medium group-hover:text-emerald-700 transition-colors pr-4">
                     {link.title}
                   </h3>
                   <p className="text-slate-400 text-xs mt-1 truncate">{link.url}</p>
                 </div>
                 <ExternalLink className="w-5 h-5 text-slate-400 group-hover:text-emerald-600 transition-colors flex-shrink-0" />
               </a>
             ))}
           </div>
        </div>
      </section>
    </div>
  );
};

export default Links;
