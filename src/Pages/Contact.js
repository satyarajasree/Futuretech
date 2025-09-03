import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // In a real application, you would submit the form data to your backend here
      console.log('Form submitted:', formData);
      setIsSubmitted(true);
      
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          company: '',
          message: ''
        });
        setIsSubmitted(false);
      }, 3000);
    }
  };

  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Get in Touch</h1>
            <p className="text-xl text-slate-300">
              Have a project in mind? Let's discuss how we can help transform your business with our technology solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Send us a message</h2>
            <p className="text-slate-600 mb-8">
              Tell us about your project and one of our specialists will reach out within 24 business hours.
            </p>

            {isSubmitted ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                <div className="text-green-600 text-5xl mb-4">✓</div>
                <h3 className="text-xl font-semibold text-green-800 mb-2">Message Sent Successfully!</h3>
                <p className="text-green-700">We'll get back to you within 24 business hours.</p>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all ${
                      errors.name ? 'border-red-500' : 'border-slate-300'
                    }`}
                    placeholder="Your full name"
                  />
                  {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                    Business Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all ${
                      errors.email ? 'border-red-500' : 'border-slate-300'
                    }`}
                    placeholder="your.email@company.com"
                  />
                  {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-slate-700 mb-2">
                    Company
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="Your company name"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                    Project Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all ${
                      errors.message ? 'border-red-500' : 'border-slate-300'
                    }`}
                    placeholder="Tell us about your project needs, timeline, and budget"
                  />
                  {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
                </div>

                <div className="flex flex-wrap gap-4">
                  <button
                    type="submit"
                    className="px-8 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-lg hover:shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    Send Message
                  </button>
                  <button
                    type="button"
                    className="px-8 py-3.5 rounded-lg bg-transparent hover:bg-slate-100 text-slate-700 font-medium border border-slate-200 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    Schedule a Call
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Contact Information */}
          <div className="lg:pl-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Contact Information</h2>
            <p className="text-slate-600 mb-8">
              Reach out to us through any of these channels. We're here to help with your technology needs.
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-xl">📍</span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Headquarters</h3>
                  <p className="text-slate-600">Bangalore, India</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-xl">📧</span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Email Us</h3>
                  <p className="text-slate-600">hello@rajasree.tech</p>
                  <p className="text-sm text-slate-500 mt-1">Typically replies within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-xl">📞</span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Call Us</h3>
                  <p className="text-slate-600">+91 98765 43210</p>
                  <p className="text-sm text-slate-500 mt-1">Mon-Fri from 9am to 6pm</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-xl">💬</span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Live Chat</h3>
                  <p className="text-slate-600">Available on our website</p>
                  <p className="text-sm text-slate-500 mt-1">Get instant responses during business hours</p>
                </div>
              </div>
            </div>

            {/* FAQ Quick Links */}
            <div className="mt-12 p-6 bg-slate-50 rounded-xl">
              <h3 className="font-semibold text-slate-900 mb-4">Frequently Asked</h3>
              <div className="space-y-3">
                {[
                  { question: 'What is your typical response time?', answer: 'Within 24 business hours' },
                  { question: 'Do you offer free consultations?', answer: 'Yes, initial consultations are free' },
                  { question: 'What industries do you serve?', answer: 'All major industries including finance, healthcare, retail, and more' }
                ].map((faq, index) => (
                  <div key={index} className="pb-3 border-b border-slate-200 last:border-b-0 last:pb-0">
                    <p className="text-sm font-medium text-slate-900">{faq.question}</p>
                    <p className="text-sm text-slate-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
              <Link 
                to="/faq" 
                className="inline-flex items-center mt-4 text-blue-600 text-sm font-medium hover:text-blue-700 transition-colors"
              >
                View all FAQs
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Our Office Locations</h2>
          
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <div className="flex items-center mb-6">
              <div className="w-4 h-4 bg-blue-600 rounded-full mr-3"></div>
              <h3 className="text-xl font-semibold">Bangalore Headquarters</h3>
            </div>
            
            {/* Placeholder for map - in a real application, you would integrate a map service here */}
            <div className="w-full h-80 bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-4">🗺️</div>
                <p className="text-slate-600">Interactive map would be displayed here</p>
                <p className="text-sm text-slate-500 mt-2">123 Tech Park, Bangalore, India 560001</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <div className="p-4 bg-slate-50 rounded-lg">
                <div className="font-medium text-slate-900 mb-1">Working Hours</div>
                <div className="text-sm text-slate-600">Mon - Fri: 9:00 AM - 6:00 PM</div>
                <div className="text-sm text-slate-600">Sat: 10:00 AM - 2:00 PM</div>
              </div>
              
              <div className="p-4 bg-slate-50 rounded-lg">
                <div className="font-medium text-slate-900 mb-1">Contact</div>
                <div className="text-sm text-slate-600">+91 98765 43210</div>
                <div className="text-sm text-slate-600">bangalore@rajasree.tech</div>
              </div>
              
              <div className="p-4 bg-slate-50 rounded-lg">
                <div className="font-medium text-slate-900 mb-1">Parking</div>
                <div className="text-sm text-slate-600">Available onsite</div>
                <div className="text-sm text-slate-600">Free for visitors</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;