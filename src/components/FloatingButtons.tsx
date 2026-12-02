import { MessageCircle, PhoneCall } from 'lucide-react';
import { trackWhatsAppClick, trackCallClick } from '../utils/analytics';

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 pointer-events-none flex justify-between px-6">
      {/* Call Button - Bottom Left */}
      <a 
        href="tel:+254785767433" 
        onClick={() => trackCallClick('Floating Button')}
        className="pointer-events-auto bg-gray-900 text-white p-4 rounded-full shadow-lg hover:bg-gray-800 transition-transform hover:scale-110 flex items-center justify-center border-2 border-white"
        aria-label="Call Us"
      >
        <PhoneCall className="w-6 h-6" />
      </a>

      {/* WhatsApp Button - Bottom Right */}
      <a 
        href="https://wa.me/254785767433?text=Hello%20Simba%20Cement%20Company,%20I%20need%20assistance." 
        target="_blank" 
        rel="noreferrer"
        onClick={() => trackWhatsAppClick('Floating Button')}
        className="pointer-events-auto bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#20bd5a] transition-transform hover:scale-110 flex items-center justify-center border-2 border-white"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  );
}
