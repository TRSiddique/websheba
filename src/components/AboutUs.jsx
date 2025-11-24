import React from 'react';
import { Users, Target, Eye, Heart } from 'lucide-react';

function AboutUs() {
  const team = [
    {
      name: 'Tasfiqur Rahman Siddique ',
      role: 'Founder & CEO',
      image: 'Picture1.jpg',
      bio: '10+ years in web development and digital strategy'
    },
    {
      name: 'Nahin Munkar',
      role: 'Lead Designer',
      image: 'https://images.unsplash.com/photo-1654110455429-cf322b40a906?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZmlsZSUyMHBpY3R1cmV8ZW58MHx8MHx8fDA%3D',
      bio: 'UI/UX expert with a passion for creating beautiful interfaces'
    },
    {
      name: 'Aynul Abedin',
      role: 'Development Lead',
      image: 'https://images.unsplash.com/photo-1695927621677-ec96e048dce2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHByb2ZpbGUlMjBwaWN0dXJlfGVufDB8fDB8fHww',
      bio: 'Full-stack developer specializing in modern web technologies'
    },
    {
      name: 'Faysal Ahmed',
      role: 'Project Manager',
      image: 'https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmlsZSUyMHBpY3R1cmV8ZW58MHx8MHx8fDA%3D',
      bio: 'Ensures projects are delivered on time and exceed expectations'
    }
  ];

  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Mission',
      description: 'To empower businesses with stunning, functional websites that drive growth and success in the digital world.'
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: 'Vision',
      description: 'To be the most trusted web development partner for businesses seeking digital transformation and online excellence.'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Values',
      description: 'Quality, innovation, transparency, and client success are at the core of everything we do.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              About <span className="text-cyan-500">WebSheba</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We are a passionate team of web experts dedicated to crafting digital experiences 
              that help businesses thrive in the online world.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600">
                <p className="text-lg">
                  Founded in 2020, WebSheba began with a simple mission: to make professional web 
                  development accessible to businesses of all sizes.
                </p>
                <p>
                  What started as a small team of developers has grown into a full-service digital 
                  agency, but our core philosophy remains the same - deliver exceptional quality 
                  with personalized service.
                </p>
                <p>
                  We believe that every business deserves a website that not only looks great but 
                  also performs exceptionally, driving real results and growth.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl p-8 text-white">
              <div className="text-center">
                <Users className="w-16 h-16 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">Why Choose Us?</h3>
                <ul className="space-y-3 text-left">
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>10+ Years Combined Experience</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>100+ Successful Projects</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>Dedicated Project Management</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>Ongoing Support & Maintenance</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg text-center">
                <div className="bg-cyan-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-cyan-600">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

 {/* Team Section */}
<section className="py-20 bg-white">
  <div className="container mx-auto px-6">
    <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
      Meet Our Team
    </h2>
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      {team.map((member, index) => (
        <div key={index} className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300 group">
          {/* Team Member Image */}
          <div className="relative mb-4 mx-auto w-32 h-32">
            <img 
              src={member.image} 
              alt={member.name}
              className="w-full h-full rounded-full object-cover border-4 border-white shadow-lg group-hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                // Fallback if image doesn't load
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
            {/* Fallback avatar if image fails to load */}
            <div className="w-full h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white text-4xl hidden">
              {member.name.charAt(0)}
            </div>
          </div>
          
          <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
          <div className="text-cyan-600 font-semibold mb-3">{member.role}</div>
          <p className="text-gray-600 text-sm">{member.bio}</p>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-500 to-blue-600">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Work With Us?
          </h2>
          <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
            Let's discuss your project and see how we can help bring your vision to life.
          </p>
          <button className="bg-white text-cyan-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
            Start a Conversation
          </button>
        </div>
      </section>
    </div>
  );
}

export default AboutUs;