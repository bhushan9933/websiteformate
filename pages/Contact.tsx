import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageSquare, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic to handle form submission (e.g., send to backend or open mail client)
    // Since this is a static demo, we simulate a mailto action
    const subject = `New Project Inquiry: ${formData.projectType}`;
    const body = `Name: ${formData.name}%0D%0APhone: ${formData.phone}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
    window.location.href = `mailto:vkpal@uvaurja.co.in,info@uvaurja.co.in?subject=${subject}&body=${body}`;
    alert("Thank you! Your default email client should open now to send the message.");
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-emerald-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-emerald-200 max-w-2xl mx-auto">Get in touch to discuss your sustainable energy needs.</p>
        </div>
      </div>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Info & Map */}
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-2xl shadow-md">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Contact Details</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <Phone className="text-emerald-700 w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">Phone</p>
                      <p className="text-slate-600">+91 9425460933</p>
                      <p className="text-slate-600">+91 7087738101</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <Mail className="text-emerald-700 w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">Email</p>
                      <a href="mailto:vkpal@uvaurja.co.in" className="text-emerald-600 hover:underline block">vkpal@uvaurja.co.in</a>
                      <a href="mailto:info@uvaurja.co.in" className="text-emerald-600 hover:underline block">info@uvaurja.co.in</a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <MapPin className="text-emerald-700 w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">Office Address</p>
                      <p className="text-slate-600 max-w-xs">
                        Kh No. – 41/2/2, Village – Hardoli, Hardoli-Wadegaon Road,
                        Post- Pandhurna, Distt- Pandhurna (MP), Pin – 480334
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                    <a 
                      href="https://wa.me/919425460933" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-full bg-[#25D366] text-white py-3 rounded-lg font-semibold hover:bg-[#20bd5a] transition-colors"
                    >
                      <MessageSquare className="w-5 h-5 mr-2" />
                      Chat on WhatsApp
                    </a>
                </div>
              </div>

              {/* Map Embed */}
              <div className="bg-white p-2 rounded-2xl shadow-md h-64 overflow-hidden">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d118588.42939832604!2d78.4671782256861!3d21.60028739069848!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd60e72c0765643%3A0xc6497315360a3a98!2sPandhurna%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1709555555555!5m2!1sen!2sin" 
                    width="100%" 
                    height="100%" 
                    style={{border:0}} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Office Location"
                    className="rounded-xl"
                  ></iframe>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                    placeholder="Your Full Name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                        placeholder="+91 XXXXX XXXXX"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                </div>

                <div>
                  <label htmlFor="projectType" className="block text-sm font-medium text-slate-700 mb-1">Project Type</label>
                  <select
                    id="projectType"
                    name="projectType"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-white"
                    value={formData.projectType}
                    onChange={handleChange}
                  >
                    <option value="">Select a type...</option>
                    <option value="Biogas Installation">CBG Supply</option>
                    <option value="Bio-Fertilizer Supply">Bio-Fertilizer Supply</option>
                    {/* <option value="Consultation">Consultation</option> */}
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all resize-none"
                    placeholder="Tell us about your requirements..."
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-emerald-700 hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all shadow-lg hover:shadow-xl"
                >
                  Send Message
                  <Send className="ml-2 w-4 h-4" />
                </button>
              </form>
            </div>

          </div>
          
          {/* Office Image */}
          <div className="mt-12 rounded-2xl overflow-hidden shadow-lg h-[300px]">
              <img 
                src="https://picsum.photos/id/192/1920/600" 
                alt="Office Building" 
                className="w-full h-full object-cover"
              />
          </div>

        </div>
      </section>
    </div>
  );
};

export default Contact;
