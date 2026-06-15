import React from "react";
import { assets } from "../data";
import { ShieldCheck, GraduationCap, PlaneTakeoff, Compass, Users } from "lucide-react";

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section id="home-section" className="relative bg-white overflow-hidden" style={{ minHeight: "560px" }}>
      {/* Decorative backdrop background gradient patterns */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-50/70 to-white/40 pointer-events-none" />
      <div className="absolute top-0 right-0 w-2/3 h-full bg-emerald-500/5 clip-path-slant hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1.5 rounded-full uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>NCAA Licensed & Certified Agency</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-sans leading-[1.1] tracking-tight text-gray-900">
              Your Trusted Gate to <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-800">
                Jordan, Israel & Umrah
              </span>
            </h1>

            <p className="text-base sm:text-lg text-gray-700 max-w-2xl font-sans leading-relaxed">
              Welcome to <strong>Moment Continental Travels</strong>. Our company mission is to put a smile on every face that comes, and our motto is <em>your smile is our concern</em>. We specialize in general visa advisory consultancy, flight booking all over the world, travel insurance, and pristine holy land pilgrimages.
            </p>

            {/* Quick Action Navigation Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
              <div 
                onClick={() => onNavigate("tours")}
                className="group cursor-pointer bg-white border border-emerald-100 hover:border-emerald-500 hover:shadow-lg rounded-2xl p-4 transition-all duration-300 transform hover:-translate-y-1 shadow-sm"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-100 group-hover:bg-emerald-600 text-emerald-600 group-hover:text-white flex items-center justify-center transition-colors mb-3">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-emerald-950 text-sm mb-1 group-hover:text-emerald-700">Holy Pilgrimage</h3>
                <p className="text-xs text-gray-500">Jordan, Israel & Umrah packages</p>
              </div>

              <div 
                onClick={() => onNavigate("tours")}
                className="group cursor-pointer bg-white border border-emerald-100 hover:border-emerald-500 hover:shadow-lg rounded-2xl p-4 transition-all duration-300 transform hover:-translate-y-1 shadow-sm"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-100 group-hover:bg-emerald-600 text-emerald-600 group-hover:text-white flex items-center justify-center transition-colors mb-3">
                  <PlaneTakeoff className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-emerald-950 text-sm mb-1 group-hover:text-emerald-700">Holy Land Tours</h3>
                <p className="text-xs text-gray-500">Israel & Jordan Christian pathways</p>
              </div>

              <div 
                onClick={() => onNavigate("study")}
                className="group cursor-pointer bg-white border border-emerald-100 hover:border-emerald-500 hover:shadow-lg rounded-2xl p-4 transition-all duration-300 transform hover:-translate-y-1 col-span-2 sm:col-span-1 shadow-sm"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-100 group-hover:bg-emerald-600 text-emerald-600 group-hover:text-white flex items-center justify-center transition-colors mb-3">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-emerald-950 text-sm mb-1 group-hover:text-emerald-700 font-sans">Study Abroad</h3>
                <p className="text-xs text-gray-500">Scholarships & Visa consultations</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
              <button
                onClick={() => onNavigate("contact")}
                className="bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-base px-8 py-3.5 rounded-xl transition-all duration-150 shadow-md shadow-emerald-200 text-center"
              >
                Start Your Registration
              </button>
              <button
                onClick={() => onNavigate("tours")}
                className="bg-white hover:bg-slate-50 border-2 border-emerald-600 text-emerald-700 font-bold text-base px-8 py-3.5 rounded-xl transition-all duration-150 text-center"
              >
                View Seasonal Packages →
              </button>
            </div>
          </div>

          {/* Hero Right Media Column */}
          <div className="lg:col-span-5 relative" id="hero-media-container">
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-600 to-transparent opacity-10 rounded-3xl" />
            
            {/* Main Generated Image Display */}
            <div className="relative border-4 border-white shadow-2xl rounded-3xl overflow-hidden bg-emerald-900 aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] transform hover:scale-[1.01] transition-transform duration-300">
              <img
                src={assets.heroBanner}
                alt="Nigeria Premium Travel and Pilgrimage Agency Jet Flight Banner"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-white p-2">
                <span className="font-sans text-[11px] font-semibold text-emerald-200 tracking-wider uppercase block">Featured Services</span>
                <span className="font-sans font-bold text-lg leading-tight block">Jordan, Israel & Umrah booking open for 2026 / 2027</span>
              </div>
            </div>

            {/* Absolute Badges on Image */}
            <div className="absolute -bottom-6 -left-6 bg-white border border-emerald-100 p-3.5 rounded-2xl flex items-center space-x-3 shadow-xl hidden sm:flex">
              <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-xl font-bold font-sans text-gray-900 leading-none">12,500+</span>
                <span className="text-[10px] text-gray-500 font-medium font-sans">Nigerian Travelers Guided</span>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 bg-white border border-emerald-100 p-3 rounded-2xl flex items-center space-x-2 shadow-lg hidden sm:flex">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-emerald-900 font-sans">Admissions Open (Fall 2026/2027)</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
