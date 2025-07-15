import React from 'react';
import { 
  MapPinIcon, 
  PhoneIcon, 
  EnvelopeIcon 
} from '@heroicons/react/24/outline';

const Footer = () => {
  const footerLinks = {
    'Products & Services': [
      'Mobile',
      'Broadband',
      'DTH',
      'Airtel Black',
      'Airtel Thanks',
      'Airtel Secure',
      'Airtel Business'
    ],
    'Support': [
      'Contact Us',
      'Find a Store',
      'Network Coverage',
      'Service Requests',
      'Complaints',
      'FAQs'
    ],
    'Company': [
      'About Airtel',
      'Careers',
      'Press Releases',
      'Investor Relations',
      'Sustainability',
      'Code of Conduct'
    ],
    'Legal': [
      'Privacy Policy',
      'Terms & Conditions',
      'Tariff Plans',
      'Important Documents',
      'Regulatory'
    ]
  };

  const handleLinkClick = (linkName) => {
    console.log(`Footer link clicked: ${linkName}`);
    // Add navigation logic here
  };

  const handleSocialClick = (platform) => {
    console.log(`Social media clicked: ${platform}`);
    // Add social media navigation logic here
  };

  return (
    <footer className="bg-airtel-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-lg font-semibold mb-4 text-airtel-red">
                {category}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <button 
                      onClick={() => handleLinkClick(link)}
                      className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="border-t border-gray-700 pt-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <MapPinIcon className="h-5 w-5 text-airtel-red" />
              <div>
                <p className="text-sm font-medium">Visit Store</p>
                <p className="text-xs text-gray-400">Find nearest Airtel store</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <PhoneIcon className="h-5 w-5 text-airtel-red" />
              <div>
                <p className="text-sm font-medium">Call Us</p>
                <p className="text-xs text-gray-400">121 (Toll free)</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <EnvelopeIcon className="h-5 w-5 text-airtel-red" />
              <div>
                <p className="text-sm font-medium">Email Support</p>
                <p className="text-xs text-gray-400">support@airtel.in</p>
              </div>
            </div>
          </div>
        </div>

        {/* Social Media and App Links */}
        <div className="border-t border-gray-700 pt-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div>
              <p className="text-sm font-medium mb-3">Follow us on</p>
              <div className="flex space-x-4">
                <button 
                  onClick={() => handleSocialClick('facebook')}
                  className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-md transition-colors duration-200"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </button>
                <button 
                  onClick={() => handleSocialClick('twitter')}
                  className="bg-blue-400 hover:bg-blue-500 text-white p-2 rounded-md transition-colors duration-200"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </button>
                <button 
                  onClick={() => handleSocialClick('instagram')}
                  className="bg-pink-600 hover:bg-pink-700 text-white p-2 rounded-md transition-colors duration-200"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.743 13.777 3.743 12.51c0-1.267.455-2.385 1.383-3.181.875-.807 2.026-1.297 3.323-1.297 1.297 0 2.448.49 3.323 1.297.928.796 1.383 1.914 1.383 3.181 0 1.267-.455 2.385-1.383 3.181-.875.807-2.026 1.297-3.323 1.297z"/>
                  </svg>
                </button>
                <button 
                  onClick={() => handleSocialClick('youtube')}
                  className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-md transition-colors duration-200"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </button>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={() => handleSocialClick('app-store')}
                className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                📱 App Store
              </button>
              <button 
                onClick={() => handleSocialClick('google-play')}
                className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                📱 Google Play
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <img 
                src="/api/placeholder/120/40" 
                alt="Airtel Logo" 
                className="h-8 w-auto"
              />
              <p className="text-sm text-gray-400">
                © 2024 Bharti Airtel Limited. All rights reserved.
              </p>
            </div>
            <div className="flex space-x-6 text-sm">
              <button 
                onClick={() => handleLinkClick('Privacy Policy')}
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Privacy Policy
              </button>
              <button 
                onClick={() => handleLinkClick('Terms of Service')}
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Terms of Service
              </button>
              <button 
                onClick={() => handleLinkClick('Cookies')}
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Cookies
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
