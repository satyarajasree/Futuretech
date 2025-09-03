import React, { useState, useEffect } from 'react';
import { JOBS } from '../constants';

function Careers() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animations after component mounts
    setIsVisible(true);
  }, []);

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      {/* Hero Section */}
      <section className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <h2 className="text-4xl font-bold text-slate-800">Build Your Career With Us</h2>
        <p className="mt-4 text-lg text-slate-600 max-w-3xl">
          Join a high-growth, product-minded engineering team. We hire globally and value craft, ownership, and kindness.
          At our company, you'll work on challenging problems with talented colleagues who support your growth.
        </p>
        
        <div className="mt-8 flex items-center space-x-4">
          <div className="flex-shrink-0 h-2 w-16 bg-sky-600 rounded-full"></div>
          <div className="flex-shrink-0 h-2 w-8 bg-sky-400 rounded-full"></div>
          <div className="flex-shrink-0 h-2 w-4 bg-sky-300 rounded-full"></div>
        </div>
      </section>

      {/* Open Roles Section */}
      <section className="mt-16">
        <h3 className="text-2xl font-semibold text-slate-800 mb-2">Open Roles</h3>
        <p className="text-slate-600 mb-8">Explore opportunities to grow with us</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {JOBS.map((j, index) => (
            <div 
              key={j.id} 
              className={`p-6 rounded-xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="font-semibold text-lg text-slate-800">{j.title}</div>
                  <div className="text-sm text-slate-500 mt-1 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {j.location}
                  </div>
                  <div className="inline-block mt-2 px-3 py-1 bg-sky-50 text-sky-700 text-xs font-medium rounded-full">
                    {j.type}
                  </div>
                </div>
                <div>
                  <button className="px-4 py-2 rounded-lg bg-sky-600 text-white text-sm font-medium hover:bg-sky-700 transition-colors shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500">
                    Apply Now
                  </button>
                </div>
              </div>

              <ul className="mt-4 text-sm text-slate-600 space-y-2 pl-1">
                {j.bullets.map((b, idx) => (
                  <li key={idx} className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-sky-500 mr-2 mt-0.5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Internship Section */}
      <section className={`mt-16 bg-gradient-to-r from-sky-50 to-indigo-50 p-8 rounded-2xl shadow-sm transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-semibold text-slate-800">Internships & Training Programs</h3>
          <p className="text-slate-600 mt-4 text-lg">
            We run a rolling internship program and tech bootcamps for early-career engineers. 
            Our programs are designed to give you real-world experience while working alongside senior developers.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <button className="px-5 py-2.5 rounded-lg bg-white text-sky-700 border border-sky-200 text-sm font-medium hover:bg-sky-50 transition-colors shadow-sm">
              Submit CV
            </button>
            <button className="px-5 py-2.5 rounded-lg bg-sky-600 text-white text-sm font-medium hover:bg-sky-700 transition-colors shadow-sm">
              View Programs
            </button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="mt-16">
        <h3 className="text-2xl font-semibold text-slate-800 mb-8">Why Join Our Team?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Competitive Compensation",
              description: "We offer industry-leading salaries, equity packages, and comprehensive benefits.",
              icon: "💰"
            },
            {
              title: "Learning & Development",
              description: "Annual budget for conferences, courses, and books to support your growth.",
              icon: "📚"
            },
            {
              title: "Work-Life Balance",
              description: "Flexible hours, remote work options, and unlimited PTO to recharge.",
              icon: "🌴"
            }
          ].map((benefit, index) => (
            <div 
              key={index}
              className={`p-6 bg-white rounded-xl border border-slate-100 shadow-sm transition-all duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
              style={{ transitionDelay: `${400 + index * 150}ms` }}
            >
              <div className="text-3xl mb-4">{benefit.icon}</div>
              <h4 className="font-semibold text-slate-800 mb-2">{benefit.title}</h4>
              <p className="text-slate-600 text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Careers;