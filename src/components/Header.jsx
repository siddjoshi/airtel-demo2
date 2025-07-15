import React from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { ChevronDownIcon } from '@heroicons/react/20/solid';
import { useResponsiveNavigation } from '../hooks/useResponsiveNavigation';

const Header = () => {
  const { isMenuOpen, toggleMenu } = useResponsiveNavigation();

  const handleNavClick = (item) => {
    console.log(`Navigation clicked: ${item}`);
    // Add navigation logic here
  };

  const handleAccountClick = () => {
    console.log('Account clicked');
    // Add account logic here
  };

  return (
    <header className="bg-white shadow-sm">
      {/* Top navigation bar */}
      <div className="bg-gray-100 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-10">
            <div className="flex space-x-6 text-sm">
              <button 
                onClick={() => handleNavClick('INDIVIDUAL')}
                className="text-gray-700 hover:text-airtel-red transition-colors duration-200 font-medium"
              >
                INDIVIDUAL
              </button>
              <button 
                onClick={() => handleNavClick('BUSINESS')}
                className="text-gray-700 hover:text-airtel-red transition-colors duration-200 font-medium"
              >
                BUSINESS
              </button>
              <button 
                onClick={() => handleNavClick('INVESTOR')}
                className="text-gray-700 hover:text-airtel-red transition-colors duration-200 font-medium"
              >
                INVESTOR
              </button>
            </div>
            <div className="flex items-center space-x-4 text-sm">
              <button 
                onClick={() => handleNavClick('Explore Airtel')}
                className="text-gray-700 hover:text-airtel-red transition-colors duration-200 font-medium flex items-center"
              >
                🏢 Explore Airtel
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src="/api/placeholder/120/40" 
              alt="Airtel Logo" 
              className="h-8 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <div className="relative group">
              <button 
                onClick={() => handleNavClick('Wi-Fi')}
                className="text-gray-700 hover:text-airtel-red transition-colors duration-200 font-medium flex items-center"
              >
                Wi-Fi
                <ChevronDownIcon className="ml-1 h-4 w-4" />
              </button>
            </div>
            <div className="relative group">
              <button 
                onClick={() => handleNavClick('Postpaid')}
                className="text-gray-700 hover:text-airtel-red transition-colors duration-200 font-medium flex items-center"
              >
                Postpaid
                <ChevronDownIcon className="ml-1 h-4 w-4" />
              </button>
            </div>
            <div className="relative group">
              <button 
                onClick={() => handleNavClick('Prepaid')}
                className="text-gray-700 hover:text-airtel-red transition-colors duration-200 font-medium flex items-center"
              >
                Prepaid
                <ChevronDownIcon className="ml-1 h-4 w-4" />
              </button>
            </div>
            <div className="relative group">
              <button 
                onClick={() => handleNavClick('DTH')}
                className="text-gray-700 hover:text-airtel-red transition-colors duration-200 font-medium flex items-center"
              >
                DTH
                <ChevronDownIcon className="ml-1 h-4 w-4" />
              </button>
            </div>
            <div className="relative group">
              <button 
                onClick={() => handleNavClick('Airtel Black')}
                className="text-gray-700 hover:text-airtel-red transition-colors duration-200 font-medium flex items-center"
              >
                Airtel Black
                <ChevronDownIcon className="ml-1 h-4 w-4" />
              </button>
            </div>
            <div className="relative group">
              <button 
                onClick={() => handleNavClick('Bank')}
                className="text-gray-700 hover:text-airtel-red transition-colors duration-200 font-medium flex items-center"
              >
                Bank
                <ChevronDownIcon className="ml-1 h-4 w-4" />
              </button>
            </div>
            <div className="relative group">
              <button 
                onClick={() => handleNavClick('Airtel Finance')}
                className="text-gray-700 hover:text-airtel-red transition-colors duration-200 font-medium flex items-center"
              >
                Airtel Finance
                <ChevronDownIcon className="ml-1 h-4 w-4" />
              </button>
            </div>
          </nav>

          {/* Account Button */}
          <div className="hidden md:flex items-center">
            <button 
              onClick={handleAccountClick}
              className="bg-airtel-red text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 transition-colors duration-200 flex items-center"
            >
              👤 Account
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-airtel-red transition-colors duration-200"
            >
              {isMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <button 
              onClick={() => handleNavClick('Wi-Fi')}
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-airtel-red hover:bg-gray-50 w-full text-left"
            >
              Wi-Fi
            </button>
            <button 
              onClick={() => handleNavClick('Postpaid')}
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-airtel-red hover:bg-gray-50 w-full text-left"
            >
              Postpaid
            </button>
            <button 
              onClick={() => handleNavClick('Prepaid')}
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-airtel-red hover:bg-gray-50 w-full text-left"
            >
              Prepaid
            </button>
            <button 
              onClick={() => handleNavClick('DTH')}
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-airtel-red hover:bg-gray-50 w-full text-left"
            >
              DTH
            </button>
            <button 
              onClick={() => handleNavClick('Airtel Black')}
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-airtel-red hover:bg-gray-50 w-full text-left"
            >
              Airtel Black
            </button>
            <button 
              onClick={() => handleNavClick('Bank')}
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-airtel-red hover:bg-gray-50 w-full text-left"
            >
              Bank
            </button>
            <button 
              onClick={() => handleNavClick('Airtel Finance')}
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-airtel-red hover:bg-gray-50 w-full text-left"
            >
              Airtel Finance
            </button>
            <button 
              onClick={handleAccountClick}
              className="block px-3 py-2 text-base font-medium bg-airtel-red text-white hover:bg-red-700 w-full text-left"
            >
              👤 Account
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
