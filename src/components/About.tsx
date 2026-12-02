import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const features = [
    "KEBS Certified Products",
    "Bulk Supply Capability",
    "Reliable Transport & Delivery",
    "Serving Contractors, Hardware Stores & Developers",
    "Competitive Market Pricing"
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div>
            <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2">About Us</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Building Kenya's Future with Quality Materials
            </h3>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Simba Cement Company is a leading distributor of premium construction materials in Nairobi, Kenya. We specialize in supplying high-grade cement, steel rebars, and essential building aggregates to projects of all sizes. Our commitment to quality ensures that every structure built with our materials stands the test of time.
            </p>
            
            <ul className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-800 font-medium">{feature}</span>
                </li>
              ))}
            </ul>
            
            <a href="#products" className="inline-block border-2 border-gray-900 text-gray-900 px-8 py-3 rounded-md font-bold hover:bg-gray-900 hover:text-white transition-colors">
              View Our Products
            </a>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <img 
              src="https://drive.google.com/thumbnail?id=1z-RZ3MF8EKhbWvvp1dRfzgUh5czrYcQN&sz=w1000" 
              alt="Cement Bags" 
              className="rounded-lg w-full h-64 object-cover shadow-md"
              referrerPolicy="no-referrer"
            />
            <img 
              src="https://drive.google.com/thumbnail?id=1Y8jtPOFKoAVQH9MZQ0_WgiIOZHeo2hZr&sz=w1000" 
              alt="Steel Rebars" 
              className="rounded-lg w-full h-64 object-cover shadow-md mt-8"
              referrerPolicy="no-referrer"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
