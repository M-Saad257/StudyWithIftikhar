"use client";

import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

export default function AboutPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hey, my name is ${name}.\nEmail: ${email}\n\nMessage:\n${message}`;
    const url = `https://api.whatsapp.com/send?phone=923415461653&text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-brand-light py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">About Study with Iftikhar</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our mission is to provide accessible, high-quality tech education that bridges the gap between traditional learning and industry requirements.
          </p>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-square relative max-w-md mx-auto lg:mx-0">
                {/* Decorative background */}
                <div className="absolute inset-0 bg-brand rounded-3xl transform rotate-3 scale-105 opacity-20"></div>
                {/* Image Placeholder */}
                <div className="relative bg-gray-200 rounded-3xl overflow-hidden aspect-square shadow-2xl flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-tr from-brand-dark to-brand-light opacity-60"></div>
                  <span className="relative text-white font-bold text-2xl z-10"><img src="/sir.png" alt="" className="w-full h-full object-cover" /></span>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Meet Your Instructor</h2>
              <h3 className="text-xl font-bold text-brand mb-4">Iftikhar Ahmed</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                With over a decade of experience in software engineering and education, I founded Study with Iftikhar to share my passion for coding. I believe that anyone can learn to code with the right guidance and practical, hands-on experience.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                My courses are designed not just to teach syntax, but to instil problem-solving skills and engineering best practices that top tech companies look for in candidates.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <h4 className="text-3xl font-bold text-gray-900 mb-1">10+</h4>
                  <p className="text-gray-500 font-medium">Years Experience</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <h4 className="text-3xl font-bold text-gray-900 mb-1">50k+</h4>
                  <p className="text-gray-500 font-medium">Students Taught</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in Touch</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Have questions about our courses or want to collaborate? We'd love to hear from you.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            <div className="col-span-1 space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-brand-light p-3 rounded-full text-brand shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-1">Email Us</h4>
                  <p className="text-gray-600 font-medium">iftikhar9464@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-brand-light p-3 rounded-full text-brand shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-1">Call Us</h4>
                  <p className="text-gray-600 font-medium">+92 341 5461653</p>
                </div>
              </div>
            </div>

            <div className="col-span-1 md:col-span-2">
              <form onSubmit={handleContactSubmit} className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Name</label>
                    <input required value={name} onChange={e => setName(e.target.value)} type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-brand focus:ring-2 focus:ring-brand-light outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                    <input required value={email} onChange={e => setEmail(e.target.value)} type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-brand focus:ring-2 focus:ring-brand-light outline-none transition-all" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                  <textarea required value={message} onChange={e => setMessage(e.target.value)} rows={4} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-brand focus:ring-2 focus:ring-brand-light outline-none transition-all resize-none" placeholder="How can we help you?"></textarea>
                </div>
                <button type="submit" className="w-full bg-green-900 text-white font-bold py-4 rounded-xl hover:bg-green-800 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 transform hover:-translate-y-0.5">
                  Send to WhatsApp <Send size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
