import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Github,
  ArrowRight,
  Send
} from 'lucide-react';

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Our Process', path: '/process' },
    { name: 'Blog', path: '/blog' }
  ];

  const services = [
    'Website Development',
    'UI/UX Design',
    'E-commerce Solutions',
    'Website Redesign',
    'Performance Optimization',
    'Maintenance & Support'
  ];

  const contactInfo = [
    {
      icon: <Phone size={18} />,
      text: '+8801601450821',
      link: 'tel:+8801601450821'
    },
    {
      icon: <Mail size={18} />,
      text: 'hello@websheba.com',
      link: 'mailto:hello@websheba.com'
    },
    {
      icon: <MapPin size={18} />,
      text: 'Chawkbazar, Chittagong, Bangladesh',
      link: '#'
    }
  ];

  const socialLinks = [
    {
      icon: <Facebook size={20} />,
      name: 'Facebook',
      url: 'https://www.facebook.com/webshebaa',
      color: 'hover:text-blue-600'
    },
    {
      icon: <Twitter size={20} />,
      name: 'Twitter',
      url: '#',
      color: 'hover:text-blue-400'
    },
    {
      icon: <Instagram size={20} />,
      name: 'Instagram',
      url: '#',
      color: 'hover:text-pink-600'
    },
    {
      icon: <Linkedin size={20} />,
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/tasfiquecsecu/',
      color: 'hover:text-blue-700'
    },
    {
      icon: <Github size={20} />,
      name: 'GitHub',
      url: 'https://github.com/TRSiddique',
      color: 'hover:text-gray-700'
    }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-2 rounded-lg">
                <span className="font-bold text-xl">WS</span>
              </div>
              <div>
                <span className="text-2xl font-bold">WebSheba</span>
              </div>
            </Link>
            <p className="text-gray-300 mb-6 leading-relaxed">
              We craft stunning, high-performance websites that drive growth and convert visitors into customers. 
              Your success is our mission.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className={`bg-gray-800 p-3 rounded-lg transition-all duration-300 transform hover:scale-110 ${social.color} hover:bg-gray-700`}
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href="/services"
                    className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full group-hover:scale-125 transition-transform duration-200"></div>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Get In Touch</h3>
            
            {/* Contact Info */}
            <div className="space-y-4 mb-6">
              {contactInfo.map((contact, index) => (
                <a
                  key={index}
                  href={contact.link}
                  className="flex items-center gap-3 text-gray-300 hover:text-cyan-400 transition-colors duration-200 group"
                >
                  <div className="bg-gray-800 p-2 rounded-lg group-hover:bg-cyan-600 transition-colors duration-200">
                    {contact.icon}
                  </div>
                  <span>{contact.text}</span>
                </a>
              ))}
            </div>

            {/* Newsletter Subscription */}
            <div className="bg-gray-800 rounded-lg p-4">
              <h4 className="font-semibold mb-3 text-white">Newsletter</h4>
              <p className="text-gray-300 text-sm mb-4">
                Subscribe to get updates on web trends and tips.
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-gray-700 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-sm"
                />
                <button className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-r-lg transition-colors duration-200">
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} WebSheba. All rights reserved.
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a href="/privacy" className="text-gray-400 hover:text-cyan-400 transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="/terms" className="text-gray-400 hover:text-cyan-400 transition-colors duration-200">
                Terms of Service
              </a>
              <a href="/cookies" className="text-gray-400 hover:text-cyan-400 transition-colors duration-200">
                Cookie Policy
              </a>
            </div>
            
            <div className="text-gray-400 text-sm">
              Crafted with ❤️ by WebSheba Team
            </div>
          </div>
        </div>
      </div>

      {/* Floating CTA Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href="/contact"
          className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center group"
          aria-label="Get in touch"
        >
          <Phone size={24} className="group-hover:animate-pulse" />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center animate-ping"></span>
        </a>
      </div>
    </footer>
  );
}

export default Footer;