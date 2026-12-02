import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 border-t-4 border-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div>
            <div className="text-2xl font-bold text-white flex items-center mb-6">
              <span className="text-blue-600 mr-2 text-3xl">SIMBA</span> CEMENT
            </div>
            <p className="text-gray-400 mb-6">
              Kenya's trusted supplier of high-quality cement, steel, and construction materials. Building strong foundations for a stronger future.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="hover:text-blue-500 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-blue-500 transition-colors">About Us</a></li>
              <li><a href="#products" className="hover:text-blue-500 transition-colors">Our Products</a></li>
              <li><a href="#location" className="hover:text-blue-500 transition-colors">Location & Contact</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Request a Quote</a></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Products</h4>
            <ul className="space-y-3">
              <li><a href="#products" className="hover:text-blue-500 transition-colors">Simba Cement</a></li>
              <li><a href="#products" className="hover:text-blue-500 transition-colors">Steel Rebars</a></li>
              <li><a href="#products" className="hover:text-blue-500 transition-colors">BRC Mesh</a></li>
              <li><a href="#products" className="hover:text-blue-500 transition-colors">Building Sand & Ballast</a></li>
              <li><a href="#products" className="hover:text-blue-500 transition-colors">Bulk Orders</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Details</h4>
            <ul className="space-y-3 text-gray-400">
              <li>Nairobi, Kenya</li>
              <li>+254 785 767 433</li>
              <li>sales@simbacement.co.ke</li>
              <li>Mon-Fri: 8am - 5pm</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Simba Cement Company. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
