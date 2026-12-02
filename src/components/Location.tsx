import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Location() {
  return (
    <section id="location" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2">Visit Us</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Our Location</h3>
          <div className="w-24 h-1 bg-blue-600 mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Details */}
          <div className="bg-gray-900 text-white rounded-lg p-8 shadow-xl">
            <h4 className="text-2xl font-bold mb-8">Contact Information</h4>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-blue-600 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h5 className="font-semibold text-lg">Address</h5>
                  <p className="text-gray-400 mt-1">Industrial Area, Nairobi, Kenya</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Phone className="w-6 h-6 text-blue-600 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h5 className="font-semibold text-lg">Phone Number</h5>
                  <p className="text-gray-400 mt-1">+254 785 767 433</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Mail className="w-6 h-6 text-blue-600 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h5 className="font-semibold text-lg">Email</h5>
                  <p className="text-gray-400 mt-1">sales@simbacement.co.ke</p>
                  <p className="text-gray-400">info@simbacement.co.ke</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Clock className="w-6 h-6 text-blue-600 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h5 className="font-semibold text-lg">Business Hours</h5>
                  <p className="text-gray-400 mt-1">Mon - Fri: 8:00 AM - 5:00 PM</p>
                  <p className="text-gray-400">Saturday: 8:00 AM - 1:00 PM</p>
                  <p className="text-gray-400">Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="lg:col-span-2 bg-gray-200 rounded-lg overflow-hidden min-h-[400px] shadow-md border border-gray-300 relative">
            {/* Replace this div with a real Google Maps iframe */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500">
              <MapPin className="w-16 h-16 mb-4 text-gray-400" />
              <p className="text-xl font-medium">Google Maps iframe placeholder</p>
              <p className="text-sm mt-2">Nairobi, Kenya</p>
            </div>
            {/* Example iframe structure:
            <iframe 
              src="https://www.google.com/maps/embed?pb=..." 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
            ></iframe>
            */}
          </div>
        </div>
      </div>
    </section>
  );
}
