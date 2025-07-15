import React from 'react';
import { 
  WifiIcon, 
  DevicePhoneMobileIcon, 
  CreditCardIcon, 
  TvIcon, 
  LinkIcon 
} from '@heroicons/react/24/outline';

const ServicesSection = () => {
  const services = [
    {
      id: 'wifi',
      title: 'Wi-Fi',
      icon: WifiIcon,
      description: 'High-speed internet for your home'
    },
    {
      id: 'postpaid',
      title: 'Postpaid',
      icon: CreditCardIcon,
      description: 'Flexible postpaid plans'
    },
    {
      id: 'prepaid',
      title: 'Prepaid',
      icon: DevicePhoneMobileIcon,
      description: 'Convenient prepaid options'
    },
    {
      id: 'dth',
      title: 'DTH',
      icon: TvIcon,
      description: 'Digital TV entertainment'
    },
    {
      id: 'airtel-black',
      title: 'Airtel Black',
      icon: LinkIcon,
      description: 'Premium bundled services'
    }
  ];

  const handleServiceClick = (serviceId) => {
    console.log(`Service clicked: ${serviceId}`);
    // Add service navigation logic here
  };

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-airtel-dark mb-4">
            Buy a new connection
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={service.id}
                className="flex flex-col items-center text-center group cursor-pointer"
                onClick={() => handleServiceClick(service.id)}
              >
                <div className="bg-blue-50 p-6 rounded-full mb-4 group-hover:bg-blue-100 transition-colors duration-200">
                  <IconComponent className="h-12 w-12 text-blue-600" />
                </div>
                <h3 className="text-lg font-medium text-airtel-dark mb-2 group-hover:text-airtel-red transition-colors duration-200">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-600 hidden lg:block">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Additional CTA Section */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-airtel-red rounded-full mb-6">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-airtel-dark mb-4">
            Need help choosing the right plan?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Our experts are here to help you find the perfect Airtel service for your needs. 
            Get personalized recommendations based on your usage patterns.
          </p>
          <button 
            onClick={() => console.log('Get help clicked')}
            className="bg-airtel-red text-white px-8 py-3 rounded-md text-lg font-medium hover:bg-red-700 transition-colors duration-200"
          >
            Get Help
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
