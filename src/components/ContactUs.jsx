import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, CheckCircle, Navigation } from 'lucide-react';

// Google Maps component
const Map = () => {
  return (
    <div className="w-full h-full rounded-2xl overflow-hidden">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58979.692267134725!2d91.77790943124999!3d22.356500999999993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30acd8a2a4cbbd4f%3A0x5f7c43e7cf5c1b1c!2sChawkbazar%2C%20Chattogram%2C%20Bangladesh!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="WebSheba Studio Location - Chawkbazar, Chittagong"
      ></iframe>
    </div>
  );
};

function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    budget: '',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      details: '+8801601450821',
      description: 'Mon-Fri from 8am to 6pm',
      link: 'tel:+8801601450821'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      details: 'hello@websheba.com',
      description: 'Online support',
      link: 'mailto:hello@websheba.com'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Office',
      details: 'Chawkbazar, Chittagong, Bangladesh',
      description: 'Visit our studio',
      link: '#map'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Working Hours',
      details: 'Mon - Fri: 9:00 - 18:00',
      description: 'Weekend: Closed',
      link: '#'
    }
  ];

  const services = [
    'Website Development',
    'Website Redesign',
    'UI/UX Design',
    'Performance Optimization',
    'E-commerce Development',
    'Maintenance & Support',
    'Other'
  ];

  const budgetRanges = [
    '2,000 - 5,000 BDT',
    '5,000 - 15,000 BDT',
    '15,000 - 30,000 BDT',
    '30,000+ BDT',
    'Not sure'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        budget: '',
        message: ''
      });
    }, 3000);
  };

  const handleGetDirections = () => {
    // Open Google Maps in new tab with directions to Chawkbazar, Chittagong
    window.open('https://www.google.com/maps/dir//Chawkbazar,+Chattogram,+Bangladesh', '_blank');
  };

  const handleScheduleCall = () => {
    // Open phone dialer or schedule call
    window.open('tel:+8801601450821', '_blank');
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl p-12 text-center max-w-md mx-6">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Thank You!</h2>
          <p className="text-gray-600 mb-6">
            Your message has been sent successfully. We'll get back to you within 24 hours.
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Get In <span className="text-cyan-500">Touch</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Ready to start your project? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl p-8 text-white">
                <h2 className="text-3xl font-bold mb-8">Let's Talk</h2>
                <p className="text-cyan-100 mb-8">
                  Have a project in mind? We're here to help. Get in touch with us and let's create something amazing together.
                </p>

                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <a
                      key={index}
                      href={info.link}
                      className="flex items-start gap-4 hover:bg-white/10 p-3 rounded-lg transition-colors duration-200"
                    >
                      <div className="bg-white/20 p-2 rounded-lg">
                        {info.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{info.title}</h3>
                        <p className="text-cyan-100 font-medium">{info.details}</p>
                        <p className="text-cyan-200 text-sm">{info.description}</p>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Quick Action Buttons */}
                <div className="mt-8 space-y-4">
                  <button 
                    onClick={handleScheduleCall}
                    className="w-full bg-white text-cyan-600 hover:bg-gray-100 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={20} />
                    Schedule a Call
                  </button>
                  <button className="w-full border-2 border-white text-white hover:bg-white hover:text-cyan-600 py-3 rounded-lg font-semibold transition-colors duration-300">
                    Download Brochure
                  </button>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Send us a Message</h2>
                <p className="text-gray-600 mb-8">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        placeholder="+8801800000000"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        placeholder="Your company name"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Service Interested In *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      >
                        <option value="">Select a service</option>
                        {services.map((service, index) => (
                          <option key={index} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Project Budget *
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      >
                        <option value="">Select budget range</option>
                        {budgetRanges.map((range, index) => (
                          <option key={index} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Project Details *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="6"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent resize-none"
                      placeholder="Tell us about your project, goals, and any specific requirements..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <Send size={20} />
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section id="map" className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Find Our <span className="text-cyan-500">Studio</span>
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Visit us at our studio in the heart of Chawkbazar, Chittagong
          </p>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Map Container */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl overflow-hidden shadow-2xl h-96 relative">
                <Map />
                
                {/* Map Overlay Info */}
                <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-4 max-w-xs">
                  <div className="flex items-start gap-3">
                    <div className="bg-cyan-500 p-2 rounded-lg">
                      <MapPin className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">WebSheba Studio</h4>
                      <p className="text-gray-600 text-sm mt-1">
                        Chawkbazar<br />
                        Chittagong, Bangladesh
                      </p>
                      <p className="text-gray-500 text-xs mt-2">
                        🕒 Mon-Fri: 9AM-6PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Contact Info Sidebar */}
            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl p-8 text-white">
              <div className="text-center h-full flex flex-col justify-center">
                <MapPin className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">Visit Our Studio</h3>
                
                <div className="space-y-4 mb-6 text-cyan-100">
                  <div>
                    <p className="font-semibold text-white">Address</p>
                    <p>Chawkbazar<br />Chittagong, Bangladesh</p>
                  </div>
                  <div>
                    <p className="font-semibold text-white">Hours</p>
                    <p>Monday - Friday: 9:00 AM - 6:00 PM<br />Weekend: By Appointment</p>
                  </div>
                  <div>
                    <p className="font-semibold text-white">Contact</p>
                    <p>+8801601450821<br />hello@websheba.com</p>
                  </div>
                </div>
                
                <button 
                  onClick={handleGetDirections}
                  className="bg-white text-cyan-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 mx-auto"
                >
                  <Navigation size={20} />
                  Get Directions
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Frequently Asked <span className="text-cyan-500">Questions</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                question: 'How long does a typical website project take?',
                answer: 'Most projects take 4-8 weeks from start to finish, depending on complexity and requirements.'
              },
              {
                question: 'Do you provide ongoing support after launch?',
                answer: 'Yes, we offer various maintenance and support packages to keep your website running smoothly.'
              },
              {
                question: 'Can you work with our existing design?',
                answer: 'Absolutely! We can work with your existing designs or create new ones from scratch.'
              },
              {
                question: 'What is your payment structure?',
                answer: 'We typically require 50% upfront and 50% upon completion, with custom payment plans available.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactUs;