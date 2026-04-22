"use client";

import React, { useState } from 'react';
import { Shield, Clock, Globe, Star, ChevronRight, CheckCircle2, Menu, X, MapPin } from 'lucide-react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="font-sans text-slate-800 bg-slate-50 min-h-screen selection:bg-amber-500 selection:text-white">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-slate-900/95 backdrop-blur-sm border-b border-white/10 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-amber-500" />
              <span className="text-2xl font-serif font-bold text-white tracking-wider">PREMIER<span className="text-amber-500">DRIVE</span></span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-gray-300 hover:text-amber-500 transition-colors text-sm font-medium uppercase tracking-wider">Services</a>
              <a href="#fleet" className="text-gray-300 hover:text-amber-500 transition-colors text-sm font-medium uppercase tracking-wider">Our Fleet</a>
              <a href="#about" className="text-gray-300 hover:text-amber-500 transition-colors text-sm font-medium uppercase tracking-wider">Why Us</a>
              <button className="bg-amber-600 hover:bg-amber-500 text-white px-6 py-2.5 rounded-sm font-medium transition-colors duration-300 shadow-lg shadow-amber-900/20">
                Book Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-300 hover:text-white">
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-white/10">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#services" className="block px-3 py-2 text-gray-300 hover:text-white">Services</a>
              <a href="#fleet" className="block px-3 py-2 text-gray-300 hover:text-white">Our Fleet</a>
              <button className="w-full text-left px-3 py-2 text-amber-500 font-medium">Book Now</button>
            </div>
          </div>
        )}
      </nav>

      {/* 1. ATTENTION (引起注意) - Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=2070" 
            alt="Luxury car driving in modern city" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6">
              <MapPin className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-medium text-gray-300 uppercase tracking-wider">Guangzhou & Shenzhen</span>
            </div>
            {/* SEO Keyword in H1 */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-6">
              Premium <span className="text-amber-500">Guangzhou Private Driver</span> & Executive Transfer
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-xl leading-relaxed">
              Seamless, secure, and bilingual executive transportation. Focus on your business in China; we handle the logistics and itinerary optimization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-amber-600 hover:bg-amber-500 text-white px-8 py-4 rounded-sm font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-2 group">
                Request a Quote
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-sm font-semibold text-lg transition-all duration-300 backdrop-blur-sm">
                WhatsApp Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTEREST (激发兴趣) - Unique Value Proposition */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">Beyond Just Driving</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Tailored for foreign delegations and executives who demand excellence, discretion, and local expertise.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: <Globe className="w-8 h-8 text-amber-600" />,
                title: "Bilingual Chauffeurs",
                desc: "Fluent in English and Mandarin. We eliminate the language barrier, providing casual translation and local cultural guidance."
              },
              {
                icon: <Clock className="w-8 h-8 text-amber-600" />,
                title: "Itinerary Optimization",
                desc: "Factory tours in Dongguan? Meetings in Shenzhen? We map out the most efficient routes to maximize your business time."
              },
              {
                icon: <Shield className="w-8 h-8 text-amber-600" />,
                title: "Executive Security",
                desc: "Discreet, highly-trained drivers ensuring your safety and privacy throughout your entire stay in the Greater Bay Area."
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-slate-50 p-8 rounded-sm border border-slate-100 hover:shadow-xl transition-shadow duration-300 group">
                <div className="bg-amber-100/50 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DESIRE (唤起欲望) - Fleet & Social Proof */}
      <section id="fleet" className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">The Executive Fleet</h2>
              <p className="text-gray-400">Immaculate, late-model luxury vehicles equipped with Wi-Fi, bottled water, and ultimate comfort for your mobile office.</p>
            </div>
            <button className="hidden md:flex text-amber-500 hover:text-amber-400 font-medium items-center gap-1 mt-4 md:mt-0">
              View All Vehicles <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="group relative overflow-hidden rounded-sm aspect-[16/10]">
              <img 
                src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1000" 
                alt="Mercedes S-Class for Business" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8">
                <p className="text-amber-500 font-medium text-sm tracking-widest uppercase mb-2">First Class</p>
                <h3 className="text-2xl font-serif font-bold">Mercedes-Benz S-Class</h3>
                <p className="text-gray-300 mt-2 text-sm">Perfect for CEOs and VIPs. 1-2 Passengers.</p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-sm aspect-[16/10]">
              <img 
                src="https://images.unsplash.com/photo-1621285093740-42217c0df614?auto=format&fit=crop&q=80&w=1000" 
                alt="Luxury Business Van" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8">
                <p className="text-amber-500 font-medium text-sm tracking-widest uppercase mb-2">Business Group</p>
                <h3 className="text-2xl font-serif font-bold">Mercedes-Benz V-Class</h3>
                <p className="text-gray-300 mt-2 text-sm">Spacious comfort for business delegations. 4-6 Passengers.</p>
              </div>
            </div>
          </div>

          {/* Mini Testimonial */}
          <div className="mt-20 border-t border-white/10 pt-16 text-center max-w-4xl mx-auto">
            <div className="flex justify-center gap-1 mb-6">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-6 h-6 text-amber-500 fill-amber-500" />)}
            </div>
            <blockquote className="text-2xl md:text-3xl font-serif text-gray-300 leading-snug mb-8">
              "Their team in Guangzhou made our sourcing trip 3x more efficient. The driver was not just a chauffeur, but an invaluable bilingual asset to our negotiations."
            </blockquote>
            <cite className="not-italic block">
              <span className="font-bold text-white text-lg">Michael R.</span>
              <span className="block text-gray-500 text-sm mt-1">Procurement Director, USA</span>
            </cite>
          </div>
        </div>
      </section>

      {/* 4. ACTION (促使行动) - CTA Section */}
      <section className="py-20 bg-amber-600 relative overflow-hidden">
        {/* Abstract pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">Ready to Optimize Your China Business Trip?</h2>
          <p className="text-amber-100 text-lg mb-10">Provide us with your itinerary, and we will send you a custom logistics plan and quote within 2 hours.</p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white px-10 py-4 rounded-sm font-bold text-lg transition-all shadow-xl">
              Book Your Driver Now
            </button>
            <span className="text-amber-200 font-medium">or</span>
            <button className="w-full sm:w-auto bg-transparent border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white px-10 py-4 rounded-sm font-bold text-lg transition-all">
              Email Itinerary
            </button>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-slate-900 font-medium">
            <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> No Hidden Fees</div>
            <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> Free Cancellation (48h)</div>
            <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> 24/7 English Support</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-gray-400 py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Shield className="h-6 w-6 text-amber-500" />
            <span className="text-xl font-serif font-bold text-white tracking-wider">PREMIER<span className="text-amber-500">DRIVE</span></span>
          </div>
          <div className="text-sm text-center md:text-right">
            <p>&copy; 2024 Premier Drive China. All rights reserved.</p>
            <p className="mt-1">Providing exceptional private driver services in Guangzhou, Shenzhen, and the GBA.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}