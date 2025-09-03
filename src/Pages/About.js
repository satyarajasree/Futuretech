import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

function About() {
  const sectionRefs = useRef([]);

  useEffect(() => {
    // Initialize scroll animations with Intersection Observer
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
        }
      });
    }, observerOptions);

    // Observe all section elements
    sectionRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => {
      sectionRefs.current.forEach(ref => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">About Rajasree Future Tech</h1>
            <p className="text-xl text-slate-300">
              We partner with enterprises to modernize their IT landscapes, delivering secure, resilient solutions built for growth.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section 
        ref={el => sectionRefs.current[0] = el}
        className="py-16 bg-white opacity-0 transition-all duration-700"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mr-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-900">Our Mission</h2>
            </div>
            <p className="text-slate-600 text-lg">
              To deliver enterprise-grade IT solutions that are secure, resilient, and built for growth. We combine deep technology expertise with industry domain understanding to deliver measurable outcomes for our clients.
            </p>
          </div>

          <div>
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 rounded-lg bg-indigo-100 flex items-center justify-center mr-4">
                <span className="text-2xl">🔭</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-900">Our Vision</h2>
            </div>
            <p className="text-slate-600 text-lg">
              To be the trusted technology partner for businesses embracing digital transformation globally, enabling innovation through cutting-edge solutions and exceptional service delivery.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section 
        ref={el => sectionRefs.current[1] = el}
        className="py-16 bg-slate-50 opacity-0 transition-all duration-700"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Values</h2>
            <p className="text-slate-600">
              These core principles guide everything we do and define who we are as a company.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                title: 'Excellence', 
                desc: 'We strive for the highest quality in everything we deliver', 
                icon: '⭐' 
              },
              { 
                title: 'Innovation', 
                desc: 'We embrace new technologies and creative solutions', 
                icon: '💡' 
              },
              { 
                title: 'Integrity', 
                desc: 'We do what is right, not what is easy', 
                icon: '🤝' 
              },
              { 
                title: 'Partnership', 
                desc: 'We collaborate closely with our clients for success', 
                icon: '🔄' 
              }
            ].map((value, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-3xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{value.title}</h3>
                <p className="text-slate-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section 
        ref={el => sectionRefs.current[2] = el}
        className="py-16 bg-white opacity-0 transition-all duration-700"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Leadership</h2>
            <p className="text-slate-600">
              Experienced professionals driving innovation and excellence in everything we do.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                name: 'Sanjeev Sunny', 
                role: 'Founder & CEO', 
                desc: '20+ years in enterprise technology and digital transformation',
                avatar: '👨‍💼'
              },
              { 
                name: 'Priya Nair', 
                role: 'Head of Engineering', 
                desc: 'Expert in scalable architecture and DevOps practices',
                avatar: '👩‍💻'
              },
              { 
                name: 'Arjun Mehta', 
                role: 'Head of Cloud', 
                desc: 'Cloud infrastructure specialist with multiple certifications',
                avatar: '👨‍🔧'
              },
              { 
                name: 'Leena Rao', 
                role: 'Head of Data', 
                desc: 'Data science and AI/ML implementation expert',
                avatar: '👩‍🔬'
              }
            ].map((person, index) => (
              <div 
                key={index} 
                className="bg-slate-50 p-6 rounded-xl text-center hover:bg-white hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-5xl mb-4">{person.avatar}</div>
                <h3 className="text-xl font-semibold text-slate-900">{person.name}</h3>
                <div className="text-blue-600 font-medium mb-2">{person.role}</div>
                <p className="text-slate-600 text-sm">{person.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section 
        ref={el => sectionRefs.current[3] = el}
        className="py-16 bg-slate-900 text-white opacity-0 transition-all duration-700"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-4">Certifications & Partnerships</h2>
            <p className="text-slate-300">
              Our credentials and partnerships ensure we deliver industry-best solutions.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 place-items-center">
            {[
              { name: 'AWS Partner', icon: '☁️' },
              { name: 'Microsoft', icon: '🔷' },
              { name: 'ISO 27001', icon: '🔒' },
              { name: 'Google Cloud', icon: '📊' },
              { name: 'SOC2 Ready', icon: '🛡️' }
            ].map((cert, index) => (
              <div 
                key={index} 
                className="bg-white/10 p-6 rounded-xl text-center backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="text-3xl mb-2">{cert.icon}</div>
                <div className="font-medium">{cert.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section 
        ref={el => sectionRefs.current[4] = el}
        className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white opacity-0 transition-all duration-700"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '10+', label: 'Years Experience' },
              { value: '50+', label: 'Clients Worldwide' },
              { value: '100+', label: 'Projects Completed' },
              { value: '99.99%', label: 'Uptime Guarantee' }
            ].map((stat, index) => (
              <div 
                key={index} 
                className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-all duration-300"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-slate-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        ref={el => sectionRefs.current[5] = el}
        className="py-16 bg-white opacity-0 transition-all duration-700"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Ready to work with us?</h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto mb-8">
            Let's discuss how our expertise can help transform your business with cutting-edge technology solutions.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              to="/contact" 
              className="px-8 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-lg hover:shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-1"
            >
              Contact Us
            </Link>
            <Link 
              to="/services" 
              className="px-8 py-3.5 rounded-lg bg-transparent hover:bg-slate-100 text-slate-700 font-medium border border-slate-200 transition-all duration-300 transform hover:-translate-y-1"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }
      `}</style>
    </main>
  );
}

export default About;