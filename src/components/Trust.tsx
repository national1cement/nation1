import { ShieldCheck, Truck, Building2, Award, PackageCheck } from 'lucide-react';

export default function Trust() {
  const trustItems = [
    { icon: <ShieldCheck className="w-10 h-10 text-blue-600" />, title: "KEBS Certified Products" },
    { icon: <Award className="w-10 h-10 text-blue-600" />, title: "Premium Quality Guaranteed" },
    { icon: <PackageCheck className="w-10 h-10 text-blue-600" />, title: "Bulk Orders Accepted" },
    { icon: <Truck className="w-10 h-10 text-blue-600" />, title: "Nationwide Delivery" },
    { icon: <Building2 className="w-10 h-10 text-blue-600" />, title: "Trusted by Contractors" },
  ];

  return (
    <section className="py-16 bg-gray-50 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Why Choose Simba Cement Company?</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mt-4"></div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {trustItems.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center p-4">
              <div className="bg-white p-4 rounded-full shadow-sm border border-gray-100 mb-4">
                {/* To use image placeholders instead of icons, replace the icon with: */}
                {/* <img src={`images/trust-icon-${index + 1}.png`} alt={item.title} className="w-10 h-10" /> */}
                {item.icon}
              </div>
              <h4 className="text-gray-900 font-semibold text-sm md:text-base">{item.title}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
