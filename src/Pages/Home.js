import React, { useEffect, useRef, useState } from 'react';
import { SERVICES } from '../constants';
import { Link } from 'react-router-dom';
import OlCircleCards from '../components/OlCircleCards';

// Carousel images for the hero section
const HERO_CAROUSEL_IMAGES = [
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
];

// Technology showcase images
const TECH_IMAGES = [
  "https://images.unsplash.com/photo-1627398242454-45a1465c2479?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1546054454-aa26e2b734c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
];

function Home() {
  const sectionRefs = useRef([]);
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  // Auto-advance hero carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev === HERO_CAROUSEL_IMAGES.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(interval);
  }, []);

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

  // Navigate hero carousel
  const goToHeroSlide = (index) => {
    setCurrentHeroSlide(index);
  };

  return (
    <main className="overflow-hidden">
      {/* Hero Section with Carousel */}
      <section 
        ref={el => sectionRefs.current[0] = el}
        className="relative text-white opacity-0 transition-all duration-700 min-h-screen flex items-center overflow-hidden"
      >
        {/* Carousel Background */}
        <div className="absolute inset-0">
          {HERO_CAROUSEL_IMAGES.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentHeroSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={image}
                alt={`IT Solution ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-blue-900/70"></div>
            </div>
          ))}
        </div>
        
        <div className="max-w-7xl mx-auto px-6 py-24 flex flex-col lg:flex-row items-center gap-12 relative z-10">
          <div className="lg:w-7/12">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-700/40 text-sm font-medium mb-6 border border-blue-500/50 backdrop-blur-sm">
              <span className="w-2 h-2 bg-blue-400 rounded-full mr-2 animate-pulse"></span>
              Innovative IT Solutions for Modern Businesses
            </div>
            
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
              Transforming Businesses Through <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Technology Excellence</span>
            </h1>
            
            <p className="mt-6 text-slate-200 max-w-xl text-lg">
              We deliver cutting-edge IT solutions that drive growth, enhance efficiency, 
              and secure your digital future. Your vision, our expertise.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link 
                to="/services" 
                className="px-6 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-lg hover:shadow-blue-500/20 transition-all duration-300 flex items-center group"
              >
                Discover Our Services
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </Link>
              <Link 
                to="/contact" 
                className="px-6 py-3.5 rounded-lg bg-transparent hover:bg-white/10 text-white font-medium border border-white/20 transition-all duration-300 flex items-center group"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                Schedule Consultation
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Agile Methodology', icon: '⚡' },
                { label: 'Cutting-Edge Tech', icon: '🚀' },
                { label: 'Security Focus', icon: '🔒' },
                { label: 'Scalable Solutions', icon: '📈' }
              ].map((item, index) => (
                <div 
                  key={index} 
                  className="p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 hover:bg-white/15 transition-all duration-300"
                >
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="text-sm font-medium">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-5/12 relative hidden lg:block">
            <div className="relative w-full h-96 bg-gradient-to-br from-blue-900/40 to-cyan-900/40 rounded-3xl flex items-center justify-center shadow-2xl border border-white/10 backdrop-blur-sm overflow-hidden">
              {/* Carousel indicators */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
                {HERO_CAROUSEL_IMAGES.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToHeroSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentHeroSlide ? 'bg-white' : 'bg-white/50'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="animate-bounce">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section 
        ref={el => sectionRefs.current[1] = el}
        className="py-20 bg-slate-50 opacity-0 transition-all duration-700"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Approach to IT Excellence</h2>
            <p className="text-slate-600 text-lg">
              We combine innovation, expertise, and dedication to deliver exceptional technology solutions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Innovation-Driven",
                description: "Leveraging the latest technologies to create forward-thinking solutions that give you a competitive edge.",
                icon: "💡"
              },
              {
                title: "Client-Centric",
                description: "Your business goals are at the center of everything we do, ensuring solutions that truly meet your needs.",
                icon: "🤝"
              },
              {
                title: "Quality Assured",
                description: "Rigorous testing and quality control processes to deliver reliable, high-performance solutions.",
                icon: "✅"
              },
              {
                title: "Security First",
                description: "Building robust security measures into every solution to protect your data and operations.",
                icon: "🛡️"
              },
              {
                title: "Scalable Architecture",
                description: "Designing systems that grow with your business, avoiding costly re-engineering down the road.",
                icon: "📊"
              },
              {
                title: "Continuous Support",
                description: "Ongoing maintenance and support to ensure your systems remain optimal and up-to-date.",
                icon: "🔧"
              }
            ].map((value, index) => (
              <div 
                key={index} 
                className="p-8 rounded-2xl bg-white border border-slate-100 hover:border-blue-100 hover:shadow-lg transition-all duration-500"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 rounded-xl bg-blue-50 flex items-center justify-center mb-6 text-2xl">
                  {value.icon}
                </div>
                
                <h3 className="text-xl font-semibold text-slate-900 mb-4">
                  {value.title}
                </h3>
                
                <p className="text-slate-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section 
        ref={el => sectionRefs.current[2] = el}
        className="py-20 bg-gray-100 opacity-0 transition-all duration-700"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our IT Services</h2>
            <p className="text-slate-600 text-lg">
              Comprehensive technology solutions designed to address your business challenges
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <div 
                key={service.id} 
                className="group p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-100 hover:shadow-lg transition-all duration-500 transform hover:-translate-y-1"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 rounded-xl bg-blue-100 flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300 text-blue-600">
                  <span className="text-2xl">{service.icon || '💻'}</span>
                </div>
                
                <h3 className="text-xl font-semibold text-slate-900 group-hover:text-blue-600 transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="mt-3 text-slate-600">
                  {service.subtitle}
                </p>
                
                <div className="mt-6">
                  <Link 
                    to={`/services#${service.id}`} 
                    className="inline-flex items-center text-blue-600 font-medium group-hover:text-blue-700 transition-colors duration-300"
                  >
                    Learn more
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link 
              to="/services" 
              className="inline-flex items-center px-6 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-lg hover:shadow-blue-500/30 transition-all duration-300"
            >
              View All Services
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Technology Showcase */}
      <section 
        ref={el => sectionRefs.current[3] = el}
        className="py-20 bg-gradient-to-r from-slate-900 to-blue-900 text-white opacity-0 transition-all duration-700"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">Modern Technology Stack</h2>
            <p className="text-slate-300 text-lg">
              We leverage cutting-edge technologies to build robust, scalable, and efficient solutions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { name: 'Cloud Architecture', icon: '☁️' },
                  { name: 'AI & Machine Learning', icon: '🤖' },
                  { name: 'DevOps & Automation', icon: '🔄' },
                  { name: 'Cybersecurity', icon: '🔐' }
                ].map((tech, index) => (
                  <div 
                    key={index} 
                    className="p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 hover:bg-white/15 transition-all duration-300"
                  >
                    <div className="text-3xl mb-4">{tech.icon}</div>
                    <div className="font-semibold">{tech.name}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {TECH_IMAGES.map((image, index) => (
                <div 
                  key={index} 
                  className={`rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300 ${
                    index % 2 === 0 ? 'rotate-3' : '-rotate-3'
                  }`}
                >
                  <img 
                    src={image} 
                    alt={`Technology ${index + 1}`} 
                    className="w-full h-48 object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <OlCircleCards/>

      {/* CTA Section */}
      <section 
        ref={el => sectionRefs.current[5] = el}
        className="py-20 bg-slate-50 opacity-0 transition-all duration-700"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="bg-white p-12 rounded-3xl shadow-lg relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-100 rounded-full opacity-40"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-blue-200 rounded-full opacity-40"></div>
            
            <h2 className="text-4xl font-bold text-slate-900 mb-6 relative z-10">Ready to Transform Your Business?</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto mb-8 relative z-10">
              Let's discuss how our innovative IT solutions can drive your business forward in the digital age.
            </p>
            <div className="flex flex-wrap justify-center gap-4 relative z-10">
              <Link 
                to="/contact" 
                className="px-8 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-lg hover:shadow-blue-500/30 transition-all duration-300 flex items-center"
              >
                Start a Conversation
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                </svg>
              </Link>
              <Link 
                to="/services" 
                className="px-8 py-3.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 font-medium border border-slate-200 transition-all duration-300 flex items-center"
              >
                Explore Solutions
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </Link>
            </div>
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

export default Home;