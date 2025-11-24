import React, { useState } from 'react';
import { Menu, X, ChevronDown, Phone, Mail } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { 
      name: 'Services', 
      href: '/services',
      dropdown: [
        { name: 'Website Development', href: '/services#development' },
        { name: 'UI/UX Design', href: '/services#design' },
        { name: 'Performance Optimization', href: '/services#optimization' },
        { name: 'Deployment & Hosting', href: '/services#hosting' },
        { name: 'Maintenance & Support', href: '/services#maintenance' },
        { name: 'Website Redesign', href: '/services#redesign' }
      ]
    },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Process', href: '/process' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' }
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gray-900 text-white py-2 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <div className="flex items-center gap-4 mb-2 md:mb-0">
              <div className="flex items-center gap-2">
                <Phone size={14} />
                <span>+88 01601450821</span>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <Mail size={14} />
                <span>hello@websheba.com</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-cyan-400 font-semibold">Free Consultation Available</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
           {/* Logo */}
<Link to="/" className="flex items-center space-x-3">
  <div className="flex items-center">
    <img 
      src="/logo.png" 
      alt="WebSheba - Website Development Company"
      className="h-10 w-auto sm:h-12 rounded-full object-cover" // Responsive sizing
    />
  </div>
  <div className=" lg:block">
    <span className="text-2xl font-bold text-gray-900">WebSheba</span>
    <p className="text-xs text-gray-500 -mt-1">Digital Solutions</p>
  </div>
</Link>
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navigation.map((item) => (
                <div key={item.name} className="relative group">
                  {item.dropdown ? (
                    <div
                      className={`flex items-center space-x-1 cursor-pointer py-2 ${
                        isActive(item.href)
                          ? 'text-cyan-600 font-semibold'
                          : 'text-gray-700 hover:text-cyan-600'
                      } transition-colors duration-200`}
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      <span>{item.name}</span>
                      <ChevronDown size={16} />
                    </div>
                  ) : (
                    <Link
                      to={item.href}
                      className={`py-2 ${
                        isActive(item.href)
                          ? 'text-cyan-600 font-semibold border-b-2 border-cyan-600'
                          : 'text-gray-700 hover:text-cyan-600'
                      } transition-colors duration-200`}
                    >
                      {item.name}
                    </Link>
                  )}

                  {/* Dropdown Menu */}
                  {item.dropdown && servicesOpen && (
                    <div
                      className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      {item.dropdown.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.name}
                          to={dropdownItem.href}
                          className="block px-4 py-3 text-gray-700 hover:bg-cyan-50 hover:text-cyan-600 transition-colors duration-200"
                        >
                          {dropdownItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* CTA Button - Desktop */}
            <div className="hidden lg:block">
              <Link
                to="/contact"
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-md text-gray-700 hover:text-cyan-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="lg:hidden bg-white border-t border-gray-200 py-4">
              <div className="flex flex-col space-y-4">
                {navigation.map((item) => (
                  <div key={item.name}>
                    {item.dropdown ? (
                      <div className="border-b border-gray-100 pb-4">
                        <button
                          onClick={() => setServicesOpen(!servicesOpen)}
                          className={`flex items-center justify-between w-full text-left py-2 ${
                            isActive(item.href)
                              ? 'text-cyan-600 font-semibold'
                              : 'text-gray-700 hover:text-cyan-600'
                          } transition-colors duration-200`}
                        >
                          <span>{item.name}</span>
                          <ChevronDown
                            size={16}
                            className={`transform transition-transform duration-200 ${
                              servicesOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {servicesOpen && (
                          <div className="mt-2 ml-4 space-y-2">
                            {item.dropdown.map((dropdownItem) => (
                              <Link
                                key={dropdownItem.name}
                                to={dropdownItem.href}
                                onClick={() => setIsOpen(false)}
                                className="block py-2 text-gray-600 hover:text-cyan-600 transition-colors duration-200"
                              >
                                {dropdownItem.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        to={item.href}
                        onClick={() => setIsOpen(false)}
                        className={`block py-2 border-b border-gray-100 ${
                          isActive(item.href)
                            ? 'text-cyan-600 font-semibold'
                            : 'text-gray-700 hover:text-cyan-600'
                        } transition-colors duration-200`}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
                
                {/* Mobile CTA Button */}
                <div className="pt-4">
                  <Link
                    to="/contact"
                    onClick={() => setIsOpen(false)}
                    className="block w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white text-center py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}

export default Navbar;