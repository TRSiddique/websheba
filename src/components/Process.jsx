import React from 'react';
import { Search, Palette, Code, TestTube, Rocket, MessageCircle } from 'lucide-react';

function Process() {
  const steps = [
    {
      icon: <MessageCircle className="w-8 h-8" />,
      step: '01',
      title: 'Discovery & Consultation',
      description: 'We start by understanding your business, goals, and requirements through detailed discussions.',
      activities: [
        'Initial meeting & requirements gathering',
        'Project scope definition',
        'Target audience analysis',
        'Competitor research'
      ]
    },
    {
      icon: <Search className="w-8 h-8" />,
      step: '02',
      title: 'Planning & Strategy',
      description: 'We create a comprehensive project plan and strategy tailored to your specific needs.',
      activities: [
        'Project timeline creation',
        'Technology stack selection',
        'Information architecture',
        'UX planning'
      ]
    },
    {
      icon: <Palette className="w-8 h-8" />,
      step: '03',
      title: 'Design & Prototyping',
      description: 'Our designers create stunning visual designs and interactive prototypes for your approval.',
      activities: [
        'Wireframing & mockups',
        'UI design creation',
        'Interactive prototyping',
        'Design revisions'
      ]
    },
    {
      icon: <Code className="w-8 h-8" />,
      step: '04',
      title: 'Development',
      description: 'Our developers bring the designs to life using modern technologies and best practices.',
      activities: [
        'Frontend development',
        'Backend development',
        'Content integration',
        'Feature implementation'
      ]
    },
    {
      icon: <TestTube className="w-8 h-8" />,
      step: '05',
      title: 'Testing & Quality Assurance',
      description: 'We thoroughly test every aspect of your website to ensure flawless performance.',
      activities: [
        'Functionality testing',
        'Cross-browser testing',
        'Performance optimization',
        'Security testing'
      ]
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      step: '06',
      title: 'Launch & Support',
      description: 'We deploy your website and provide ongoing support to ensure continued success.',
      activities: [
        'Final deployment',
        'Domain & hosting setup',
        'Post-launch monitoring',
        'Ongoing maintenance'
      ]
    }
  ];

  const technologies = [
    {
      category: 'Frontend',
      items: ['React', 'Vue.js', 'Next.js', 'TypeScript', 'Tailwind CSS']
    },
    {
      category: 'Backend',
      items: ['Node.js', 'Python', 'PHP', 'Java', '.NET']
    },
    {
      category: 'Database',
      items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase']
    },
    {
      category: 'Tools',
      items: ['Git', 'Docker', 'AWS', 'Figma', 'Jira']
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Our <span className="text-cyan-500">Process</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We follow a proven, transparent process to ensure your project's success 
              from concept to launch and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.step} className="flex flex-col lg:flex-row gap-8 mb-20 last:mb-0">
                {/* Step Indicator */}
                <div className="lg:w-1/4">
                  <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-2">
                    <div className="bg-cyan-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg">
                      {step.step}
                    </div>
                    <div>
                      <div className="text-cyan-500 font-semibold">Step {step.step}</div>
                      <h3 className="text-2xl font-bold text-gray-900">{step.title}</h3>
                    </div>
                  </div>
                </div>

                {/* Step Content */}
                <div className="lg:w-3/4">
                  <div className="bg-gray-50 rounded-2xl p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="bg-cyan-100 p-3 rounded-xl text-cyan-600">
                        {step.icon}
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-gray-900">{step.title}</h4>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </div>
                    
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-4">Key Activities:</h5>
                      <div className="grid md:grid-cols-2 gap-3">
                        {step.activities.map((activity, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                            <span className="text-gray-700">{activity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Technologies We Use
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {technologies.map((tech, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                  {tech.category}
                </h3>
                <div className="space-y-3">
                  {tech.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></div>
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Project Timeline
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-cyan-200 transform -translate-x-1/2"></div>
              
              {/* Timeline Items */}
              <div className="space-y-12">
                {[
                  { time: '1-2 Weeks', phase: 'Planning & Design' },
                  { time: '2-6 Weeks', phase: 'Development' },
                  { time: '1 Week', phase: 'Testing & QA' },
                  { time: '1 Week', phase: 'Launch & Training' }
                ].map((item, index) => (
                  <div key={index} className="relative flex items-start gap-8">
                    <div className="bg-cyan-500 text-white w-16 h-16 rounded-full flex items-center justify-center font-bold text-sm text-center z-10">
                      {item.time}
                    </div>
                    <div className="pt-4">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {item.phase}
                      </h3>
                      <p className="text-gray-600">
                        Typical duration for this phase. Actual timeline may vary based on project complexity.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-500 to-blue-600">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
            Let's discuss your project and create a customized plan that works for your business.
          </p>
          <button className="bg-white text-cyan-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
            Start the Conversation
          </button>
        </div>
      </section>
    </div>
  );
}

export default Process;