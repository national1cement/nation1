import { trackWhatsAppClick, trackCallClick } from '../utils/analytics';

export default function Hero() {
  return (
    <section id="home" className="relative bg-gray-900 text-white">
      {/* Background Image Container */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Replace src with "images/hero.jpg" when you have the actual image */}
        <img 
          src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=2000" 
          alt="Construction Site" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-48 flex flex-col justify-center min-h-[80vh]">
        <div className="max-w-3xl">
          <span className="inline-block py-1 px-3 rounded bg-blue-600/20 text-blue-500 font-semibold text-sm tracking-wider uppercase mb-4 border border-blue-600/30">
            Strong Foundations. Stronger Future.
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            Kenya's #1 <br/>
            <span className="text-blue-600">Cement & Steel</span> Supplier
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl font-light">
            KEBS Certified. Wholesale Prices. Instant Delivery in Nairobi.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="https://wa.me/254785767433?text=Hello%20Simba%20Cement%20Company,%20I%20would%20like%20to%20get%20a%20quote." 
              target="_blank" 
              rel="noreferrer"
              onClick={() => trackWhatsAppClick('Hero CTA')}
              className="inline-flex justify-center items-center bg-blue-600 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30"
            >
              Get Quote on WhatsApp
            </a>
            <a 
              href="tel:+254785767433" 
              onClick={() => trackCallClick('Hero CTA')}
              className="inline-flex justify-center items-center bg-white text-gray-900 px-8 py-4 rounded-md font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
