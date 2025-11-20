import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X, Leaf, Phone, Mail, MapPin } from 'lucide-react';
import Home from './pages/Home';
import About from './pages/About';
import Verticals from './pages/Verticals';
import Products from './pages/Products';
import Sustainability from './pages/Sustainability';
import Schemes from './pages/Schemes';
import Links from './pages/Links';
import Contact from './pages/Contact';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/verticals', label: 'Business Verticals' },
    { path: '/products', label: 'Products' },
    // { path: '/sustainability', label: 'Sustainability' },
    // { path: '/schemes', label: 'Govt Schemes' },
    // { path: '/links', label: 'Useful Links' },
    { path: '/contact', label: 'Contact Us' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-emerald-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Area */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-12 h-15 bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-emerald-200 transition-all">
              <img src="/images/final_logo.png"></img>
              {/* <Leaf className="text-white w-6 h-6" /> */}
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-emerald-900 tracking-tight leading-none">RNP URJA LLP</span>
              {/* <span className="text-xs font-semibold text-amber-600 tracking-widest uppercase">LLP</span> */}
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive(link.path)
                    ? 'text-emerald-700 border-b-2 border-emerald-600'
                    : 'text-slate-600 hover:text-emerald-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-md text-emerald-800 hover:bg-emerald-50 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-b border-emerald-100 shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-3 rounded-md text-base font-medium ${
                  isActive(link.path)
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-emerald-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-emerald-950 text-emerald-50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-emerald-700 rounded flex items-center justify-center">
                {/* <Leaf className="text-white w-5 h-5" /> */}
                <img src="/images/final_logo.png"></img>
              </div>
              <span className="text-xl font-bold text-white">RNP URJA LLP</span>
            </div>
            <p className="text-emerald-200 text-sm leading-relaxed">
              To provide eco-friendly, cost-effective waste-to-energy products that reduce pollution and empower communities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 border-b border-emerald-800 pb-2 inline-block">Quick Navigation</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-emerald-200 hover:text-amber-400 transition-colors text-sm">About Us</Link></li>
              <li><Link to="/products" className="text-emerald-200 hover:text-amber-400 transition-colors text-sm">Our Products</Link></li>
              <li><Link to="/sustainability" className="text-emerald-200 hover:text-amber-400 transition-colors text-sm">Sustainability</Link></li>
              <li><Link to="/contact" className="text-emerald-200 hover:text-amber-400 transition-colors text-sm">Contact Support</Link></li>
              <li><Link to="/schemes" className="text-emerald-200 hover:text-amber-400 transition-colors text-sm">Schemes</Link></li>
              <li><Link to="/links" className="text-emerald-200 hover:text-amber-400 transition-colors text-sm">Useful Links</Link></li>
              <li><Link to="/verticals" className="text-emerald-200 hover:text-amber-400 transition-colors text-sm">Bussiness Verticals</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
             <h3 className="text-lg font-semibold text-white mb-4 border-b border-emerald-800 pb-2 inline-block">Contact Us</h3>
             <div className="space-y-3 text-sm text-emerald-200">
               <div className="flex items-start space-x-3">
                 <MapPin className="w-5 h-5 mt-0.5 text-amber-500 shrink-0" />
                 <span>Kh No. – 41/2/2, Village – Hardoli, Hardoli-Wadegaon Road, Post- Pandhurna, Distt- Pandhurna (MP), Pin – 480334</span>
               </div>
               <div className="flex items-center space-x-3">
                 <Phone className="w-5 h-5 text-amber-500 shrink-0" />
                 <span>+91 9425460933, +91 7087738101</span>
               </div>
               <div className="flex items-center space-x-3">
                 <Mail className="w-5 h-5 text-amber-500 shrink-0" />
                 <a href="mailto:vkpal@uvaurja.co.in" className="hover:text-white">vkpal@uvaurja.co.in</a>
               </div>
             </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-emerald-900 text-center text-sm text-emerald-400">
          <p>&copy; {new Date().getFullYear()} RNP URJA LLP. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/verticals" element={<Verticals />} />
            <Route path="/products" element={<Products />} />
            <Route path="/sustainability" element={<Sustainability />} />
            <Route path="/schemes" element={<Schemes />} />
            <Route path="/links" element={<Links />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
