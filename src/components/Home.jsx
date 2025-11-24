import React from 'react';
import { ChevronRight, Play, Check, ArrowRight, Star, Calendar } from 'lucide-react';
import { 
  FaCode, 
  FaPalette, 
  FaCloud, 
  FaShieldAlt, 
  FaSyncAlt, 
  FaMobile, 
  FaSearch,
  FaRocket,
  FaLaptopCode,
  FaPaintBrush,
  FaTachometerAlt,
  FaServer,
  FaLock,
  FaRedo
} from 'react-icons/fa';
import { SiSpeedtest } from 'react-icons/si';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const services = [
  {
    icon: <FaCode className="w-10 h-10 text-blue-600" />,
    title: 'Website Development',
    description: 'Custom, responsive websites built with modern technologies and best practices',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    hoverColor: 'hover:border-blue-300'
  },
  {
    icon: <FaPalette className="w-10 h-10 text-purple-600" />,
    title: 'UI/UX Design',
    description: 'Beautiful, user-centered designs that enhance engagement and conversion rates',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    hoverColor: 'hover:border-purple-300'
  },
  {
    icon: <SiSpeedtest className="w-10 h-10 text-green-600" />,
    title: 'Performance Optimization',
    description: 'Lightning-fast websites with optimized loading speeds and Core Web Vitals',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    hoverColor: 'hover:border-green-300'
  },
  {
    icon: <FaCloud className="w-10 h-10 text-cyan-600" />,
    title: 'Deployment & Hosting',
    description: 'Secure cloud hosting and seamless deployment solutions with 99.9% uptime',
    bgColor: 'bg-cyan-50',
    borderColor: 'border-cyan-200',
    hoverColor: 'hover:border-cyan-300'
  },
  {
    icon: <FaShieldAlt className="w-10 h-10 text-red-600" />,
    title: 'Security & Maintenance',
    description: 'Comprehensive security measures and ongoing maintenance for your website',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    hoverColor: 'hover:border-red-300'
  },
  {
    icon: <FaSyncAlt className="w-10 h-10 text-orange-600" />,
    title: 'Website Redesign',
    description: 'Modernize your existing website with improved functionality and fresh design',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    hoverColor: 'hover:border-orange-300'
  },
  {
    icon: <FaMobile className="w-10 h-10 text-indigo-600" />,
    title: 'Mobile Development',
    description: 'Progressive web apps and mobile-first designs for optimal user experience',
    bgColor: 'bg-indigo-50',
    borderColor: 'border-indigo-200',
    hoverColor: 'hover:border-indigo-300'
  },
  {
    icon: <FaSearch className="w-10 h-10 text-teal-600" />,
    title: 'SEO Optimization',
    description: 'Search engine optimization to improve visibility and drive organic traffic',
    bgColor: 'bg-teal-50',
    borderColor: 'border-teal-200',
    hoverColor: 'hover:border-teal-300'
  }
];

  const features = [
    'Mobile-First Design',
    'SEO Optimized',
    'Fast Loading',
    'Secure & Scalable',
    'Ongoing Support',
    'Custom Solutions'
  ];

  const testimonials = [
    {
      name: 'Noman Rishad',
      company: 'student',
      text: 'WebSheba transformed our online presence. Our sales increased by 200%!',
      rating: 5,
      avatar: '👩‍💼'
    },
    {
      name: 'Aynul Abedin',
      company: 'Businessman',
      text: 'Professional, timely, and exceeded our expectations. Highly recommended!',
      rating: 5,
      avatar: '👨‍💻'
    },
    {
      name: 'Nahin Munkar',
      company: 'Teacher',
      text: 'The redesign brought us more customers than we could handle. Amazing work!',
      rating: 5,
      avatar: '👩‍🍳'
    }
  ];

  const stats = [
    { number: '150+', label: 'Projects Completed', icon: '🚀' },
    { number: '98%', label: 'Client Satisfaction', icon: '⭐' },
    { number: '24/7', label: 'Support Available', icon: '🛡️' },
    { number: '60%', label: 'Faster Load Times', icon: '⚡' }
  ];

  // Button handlers
  const handleGetStarted = () => {
    navigate('/contact');
  };

  const handleWatchDemo = () => {
    // You can replace this with actual demo video link
    window.open('https://www.youtube.com/watch?v=example', '_blank');
  };

  const handleFreeConsultation = () => {
    navigate('/contact');
  };

  const handleViewPortfolio = () => {
    navigate('/portfolio');
  };

  const handleLearnMore = (service) => {
    navigate('/services', { state: { scrollTo: service.title.toLowerCase().replace(/\s+/g, '-') } });
  };

  const handleDiscoverProcess = () => {
    navigate('/process');
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white py-20 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-20 h-20 bg-cyan-400 rounded-full blur-xl"></div>
          <div className="absolute top-40 right-20 w-32 h-32 bg-purple-400 rounded-full blur-xl"></div>
          <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-blue-400 rounded-full blur-xl"></div>
        </div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Crafting Digital
            <span className="text-cyan-400 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent"> Excellence</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We build stunning, high-performance websites that drive growth and convert visitors into customers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={handleGetStarted}
              className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 shadow-lg hover:shadow-cyan-500/25"
            >
              Start Your Project <ChevronRight size={20} />
            </button>
            <button 
              onClick={handleWatchDemo}
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center gap-2 hover:scale-105"
            >
              <Play size={20} />
              Watch Demo
            </button>
          </div>
          
          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-gray-300">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>24/7 Support</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>99.9% Uptime</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Money Back Guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="p-6 group hover:scale-105 transition-transform duration-300">
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our <span className="text-cyan-500">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive web solutions tailored to your business needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div 
                key={index}
                className={`bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 ${service.borderColor} ${service.hoverColor} ${service.bgColor} group cursor-pointer`}
                onClick={() => handleLearnMore(service)}
              >
                <div className={`p-3 rounded-xl w-16 h-16 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 ${service.bgColor}`}>
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm mb-4">
                  {service.description}
                </p>
                <div className="flex items-center text-gray-700 font-semibold text-sm group-hover:gap-2 transition-all duration-300">
                  Learn more <ArrowRight size={14} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Why Choose <span className="text-cyan-500">WebSheba</span>?
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We combine cutting-edge technology with creative design to deliver websites that not only look amazing but also perform exceptionally well.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                    <div className="bg-cyan-100 p-2 rounded-full">
                      <Check size={16} className="text-cyan-600" />
                    </div>
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={handleDiscoverProcess}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/25 flex items-center gap-2"
              >
                <Calendar size={20} />
                Discover Our Process
              </button>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl p-8 text-white transform rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="text-center p-8">
                  <FaRocket className="w-16 h-16 mx-auto mb-4 text-white" />
                  <h3 className="text-2xl font-bold mb-2">Ready to Launch?</h3>
                  <p className="opacity-90 mb-6">Let's build something amazing together</p>
                  <button 
                    onClick={handleGetStarted}
                    className="bg-white text-cyan-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
                  >
                    Start Your Project
                  </button>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg font-bold shadow-lg">
                🎯 Proven Results
              </div>
              <div className="absolute -bottom-4 -left-4 bg-green-400 text-gray-900 px-4 py-2 rounded-lg font-bold shadow-lg">
                ⚡ Fast Delivery
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What Our <span className="text-cyan-500">Clients</span> Say
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our satisfied clients have to say.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group hover:transform hover:-translate-y-2">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl">{testimonial.avatar}</div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-cyan-600 text-sm">{testimonial.company}</div>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} className="text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 italic text-lg leading-relaxed">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-500 to-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full"></div>
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-white rounded-full"></div>
        </div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Online Presence?
          </h2>
          <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
            Let's discuss your project and create something amazing together. Get started with a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleFreeConsultation}
              className="bg-white text-cyan-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-white/25 flex items-center gap-2"
            >
              <Calendar size={20} />
              Get Free Consultation
            </button>
            <button 
              onClick={handleViewPortfolio}
              className="border-2 border-white text-white hover:bg-white hover:text-cyan-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 flex items-center gap-2"
            >
              <FaRocket className="w-5 h-5" />
              View Portfolio
            </button>
          </div>
          
          {/* Additional trust element */}
          <div className="mt-8 text-cyan-100">
            <p className="flex items-center justify-center gap-2">
              <Check size={16} className="text-green-300" />
              No upfront costs • 30-day money-back guarantee • Free domain included
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;