import { Phone, Mail, MapPin, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { trackWhatsAppClick } from '../utils/analytics';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-gray-900 text-gray-300 text-sm py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex space-x-6">
            <span className="flex items-center"><Phone className="w-4 h-4 mr-2 text-blue-600" /> +254 785 767 433</span>
            <span className="flex items-center"><Mail className="w-4 h-4 mr-2 text-blue-600" /> sales@simbacement.co.ke</span>
          </div>
          <span className="flex items-center"><MapPin className="w-4 h-4 mr-2 text-blue-600" /> Nairobi, Kenya</span>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <img 
              src="https://drive.google.com/thumbnail?id=1BMfc83uutmkTm_jAEMYGHbAE0Zyc6V89&sz=w500" 
              alt="Simba Cement Logo" 
              className="h-12 sm:h-16 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Home</a>
            <a href="#about" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">About Us</a>
            <a href="#products" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Products</a>
            <a href="#location" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Location</a>
            <a 
              href="https://wa.me/254785767433" 
              target="_blank" 
              rel="noreferrer" 
              onClick={() => trackWhatsAppClick('Navbar CTA')}
              className="bg-blue-600 text-white px-6 py-2 rounded-md font-semibold hover:bg-blue-700 transition-colors"
            >
              Get Quote
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 hover:text-blue-600">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 pb-4 px-4">
          <a href="#home" onClick={() => setIsOpen(false)} className="block py-3 text-gray-700 font-medium border-b border-gray-50">Home</a>
          <a href="#about" onClick={() => setIsOpen(false)} className="block py-3 text-gray-700 font-medium border-b border-gray-50">About Us</a>
          <a href="#products" onClick={() => setIsOpen(false)} className="block py-3 text-gray-700 font-medium border-b border-gray-50">Products</a>
          <a href="#location" onClick={() => setIsOpen(false)} className="block py-3 text-gray-700 font-medium border-b border-gray-50">Location</a>
          <a 
            href="https://wa.me/254785767433" 
            target="_blank" 
            rel="noreferrer" 
            onClick={() => trackWhatsAppClick('Mobile Menu CTA')}
            className="block mt-4 bg-blue-600 text-white text-center px-6 py-3 rounded-md font-semibold"
          >
            Get Quote
          </a>
        </div>
      )}
    </nav>
  );
}
