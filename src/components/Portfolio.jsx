import React, { useState } from 'react';
import { ExternalLink, Github, Filter, ArrowRight } from 'lucide-react';

function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', name: 'All Projects' },
    { id: 'ecommerce', name: 'E-commerce' },
    { id: 'business', name: 'Business' },
    { id: 'redesign', name: 'Redesign' },
    { id: 'webapp', name: 'Web Apps' }
  ];

  const projects = [
    {
      id: 1,
      title: 'Bloom Boutique',
      category: 'ecommerce',
      description: 'A modern e-commerce platform for fashion retail with integrated inventory management.',
      image: '🛍️',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      liveUrl: '#',
      githubUrl: '#',
      results: ['Increased sales by 200%', '50% faster load times', 'Mobile-first design']
    },
    {
      id: 2,
      title: 'TechSolutions Inc',
      category: 'business',
      description: 'Corporate website for IT services company with lead generation focus.',
      image: '💼',
      technologies: ['Next.js', 'Tailwind CSS', 'Sanity CMS'],
      liveUrl: '#',
      githubUrl: '#',
      results: ['40% more leads', 'Improved SEO ranking', 'Better user engagement']
    },
    {
      id: 3,
      title: 'Cafe Delight',
      category: 'redesign',
      description: 'Complete redesign of a local cafe website with online ordering system.',
      image: '☕',
      technologies: ['Vue.js', 'Firebase', 'Payment Gateway'],
      liveUrl: '#',
      githubUrl: '#',
      results: ['Online orders increased 300%', 'Better mobile experience', 'Improved brand identity']
    },
    {
      id: 4,
      title: 'FitTrack Pro',
      category: 'webapp',
      description: 'Fitness tracking web application with progress analytics and social features.',
      image: '💪',
      technologies: ['React', 'GraphQL', 'PostgreSQL', 'AWS'],
      liveUrl: '#',
      githubUrl: '#',
      results: ['10,000+ active users', '95% user satisfaction', 'Scalable architecture']
    },
    {
      id: 5,
      title: 'LegalEase Partners',
      category: 'business',
      description: 'Professional law firm website with case management portal.',
      image: '⚖️',
      technologies: ['Angular', '.NET', 'SQL Server', 'Azure'],
      liveUrl: '#',
      githubUrl: '#',
      results: ['Secure client portal', 'Streamlined workflows', 'Professional branding']
    },
    {
      id: 6,
      title: 'Artisan Market',
      category: 'ecommerce',
      description: 'Marketplace for handmade goods with vendor management system.',
      image: '🎨',
      technologies: ['React', 'Express.js', 'MongoDB', 'Cloudinary'],
      liveUrl: '#',
      githubUrl: '#',
      results: ['Multi-vendor platform', 'Secure payments', 'Inventory management']
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Our <span className="text-cyan-500">Portfolio</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Explore our latest projects and see how we've helped businesses transform 
              their digital presence and achieve remarkable results.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 ${
                  activeFilter === filter.id
                    ? 'bg-cyan-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Filter size={16} />
                {filter.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                <div className="bg-gradient-to-br from-cyan-400 to-blue-500 h-48 flex items-center justify-center text-6xl">
                  {project.image}
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>
                    <div className="flex gap-2">
                      <a href={project.liveUrl} className="p-2 bg-gray-100 rounded-lg hover:bg-cyan-100 text-gray-600 hover:text-cyan-600 transition-colors">
                        <ExternalLink size={16} />
                      </a>
                      <a href={project.githubUrl} className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 text-gray-600 transition-colors">
                        <Github size={16} />
                      </a>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <span key={idx} className="px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Results:</h4>
                    <ul className="space-y-1">
                      {project.results.map((result, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-gray-600 text-sm">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">50+</div>
              <div className="text-cyan-100">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">98%</div>
              <div className="text-cyan-100">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">40%</div>
              <div className="text-cyan-100">Average Growth</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">24/7</div>
              <div className="text-cyan-100">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Let's work together to create something amazing for your business.
          </p>
          <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 mx-auto">
            Start Your Project <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </div>
  );
}

export default Portfolio;