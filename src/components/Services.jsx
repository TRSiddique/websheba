import React from 'react';
import { Code, Palette, Zap, Cloud, Shield, Settings } from 'lucide-react';

function Services() {
  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Website Development',
      description: 'Custom, responsive websites built with modern technologies and best practices.',
      features: ['Custom Development', 'Responsive Design', 'E-commerce Solutions', 'CMS Integration'],
      price: 'From 4000 BDT'
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: 'UI/UX Design',
      description: 'Beautiful, user-centered designs that enhance engagement and conversion.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Visual Design'],
      price: 'From 2000 BDT'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Performance Optimization',
      description: 'Speed up your website and improve user experience with our optimization services.',
      features: ['Speed Optimization', 'SEO Audit', 'Core Web Vitals', 'Caching Solutions'],
      price: 'From 2000 BDT'
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: 'Deployment & Hosting',
      description: 'Reliable hosting and seamless deployment for your web applications.',
      features: ['Secure Hosting', 'SSL Certificates', 'Domain Setup', 'CDN Integration'],
      price: 'From 1400 BDT/year'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Security & Maintenance',
      description: 'Keep your website secure and up-to-date with our maintenance plans.',
      features: ['Security Updates', 'Regular Backups', 'Malware Scanning', 'Performance Monitoring'],
      price: 'From 2000 BDT/year'
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: 'Website Redesign',
      description: 'Modernize your existing website with a fresh design and improved functionality.',
      features: ['Design Refresh', 'Content Update', 'Feature Additions', 'Mobile Optimization'],
      price: 'From 2,000 BDT'
    }
  ];

  const packages = [
    {
      name: 'Starter',
      price: '1,500 BDT',
      description: 'Perfect for small businesses and startups',
      features: [
        '5 Page Website',
        'Responsive Design',
        'Basic SEO',
        'Contact Form',
        '1 Month Support'
      ],
      popular: false
    },
    {
      name: 'Business',
      price: '3,500 BDT',
      description: 'Ideal for growing businesses',
      features: [
        '10 Page Website',
        'E-commerce Ready',
        'Advanced SEO',
        'CMS Integration',
        '3 Months Support',
        'Performance Optimization'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: '7,500 BDT',
      description: 'For large-scale business needs',
      features: [
        'Unlimited Pages',
        'Custom E-commerce',
        'Premium SEO',
        'Dedicated Developer',
        '6 Months Support',
        'Priority Support',
        'Security Audit'
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-purple-900 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Our <span className="text-cyan-400">Services</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto">
            Comprehensive web solutions tailored to your business needs and goals.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            What We Offer
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 p-6">
                <div className="bg-cyan-100 w-12 h-12 rounded-lg flex items-center justify-center text-cyan-600 mb-4">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Includes:</h4>
                  <ul className="space-y-1">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-600">
                        <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="text-cyan-600 font-bold text-lg">{service.price}</div>
                <button className="w-full mt-4 bg-gray-900 hover:bg-black text-white py-3 rounded-lg font-semibold transition-colors duration-300">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Our Packages
          </h2>
          <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
            Choose the package that best fits your business needs. All packages include custom solutions.
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <div 
                key={index}
                className={`relative rounded-2xl p-8 ${
                  pkg.popular 
                    ? 'bg-white shadow-2xl border-2 border-cyan-500 transform scale-105' 
                    : 'bg-white shadow-lg border border-gray-200'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-cyan-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                <div className="text-4xl font-bold text-cyan-600 mb-4">{pkg.price}</div>
                <p className="text-gray-600 mb-6">{pkg.description}</p>
                
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button className={`w-full py-4 rounded-lg font-semibold transition-all duration-300 ${
                  pkg.popular
                    ? 'bg-cyan-500 hover:bg-cyan-600 text-white transform hover:scale-105'
                    : 'bg-gray-900 hover:bg-black text-white'
                }`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-500 to-blue-600">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Need a Custom Solution?
          </h2>
          <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
            We specialize in custom web solutions tailored to your specific business requirements.
          </p>
          <button className="bg-white text-cyan-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
            Get a Custom Quote
          </button>
        </div>
      </section>
    </div>
  );
}

export default Services;