import React, { useState } from "react";
import { Compass, Calendar, BookOpen, GraduationCap, Star, Phone, MapPin, Send, Menu, X } from "lucide-react";

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Header({ activeSection, onNavigate }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { id: "home", label: "Home", icon: Compass },
    { id: "about", label: "About Us", icon: Calendar },
    { id: "tours", label: "Tours & Pilgrimage", icon: Compass },
    { id: "scholarships", label: "Scholarships", icon: GraduationCap },
    { id: "study", label: "Study Abroad", icon: BookOpen },
    { id: "reviews", label: "Reviews", icon: Star },
    { id: "contact", label: "Contact Us", icon: Send },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-emerald-100 shadow-sm" id="main-header">
      {/* Top Banner (Contact info & locations) */}
      <div className="hidden sm:block w-full bg-emerald-950 text-emerald-100 text-xs py-2 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-1.5 font-sans font-medium">
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>Tel: 08035128503, 08129720808</span>
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1.5 font-mono text-[11px]">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>Office: 5N close, opposite RCCG Jesus Heritage off 7up Road, Oluyole Ibadan, Oyo State</span>
            </span>
            <span className="bg-emerald-800 text-white text-[10px] font-semibold py-0.5 px-2 rounded-full">
              RC No: 1217524
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Brand */}
          <div 
            className="flex items-center space-x-3 cursor-pointer" 
            onClick={() => handleNavClick("home")}
            id="brand-logo"
          >
            <div className="p-2.5 bg-emerald-600 rounded-xl text-white shadow-emerald-200 shadow-md">
              <Compass className="w-7 h-7 animate-spin-slow" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold font-sans tracking-tight text-emerald-900 leading-none">
                Moment <span className="text-emerald-600">Continental Travels</span>
              </h1>
              <p className="text-[10px] text-gray-500 font-medium tracking-widest mt-1 uppercase">
                Your smile is our concern
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-1" id="desktop-navbar">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`nav-item-${item.id}`}
                  className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-lg font-sans text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? "bg-emerald-50 text-emerald-700 font-semibold border-b-2 border-emerald-600" 
                      : "text-gray-600 hover:text-emerald-700 hover:bg-emerald-50/50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Action Button & Menu Icon */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => handleNavClick("contact")}
              id="header-cta"
              className="hidden sm:inline-flex items-center justify-center bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold text-sm py-2.5 px-5 rounded-lg transition-all duration-150 shadow-md shadow-emerald-100"
            >
              Book Now
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              id="mobile-menu-toggle"
              className="lg:hidden p-2 rounded-lg text-gray-500 hover:text-emerald-700 hover:bg-emerald-50 focus:outline-none transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-emerald-800" />
              ) : (
                <Menu className="w-6 h-6 text-emerald-800" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div 
          className="lg:hidden border-t border-emerald-50 bg-white/95 backdrop-blur-md shadow-lg animate-fade-in-down"
          id="mobile-drawer"
        >
          <div className="px-4 py-4 space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`mobile-nav-${item.id}`}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? "bg-emerald-600 text-white font-semibold"
                      : "text-gray-700 hover:bg-emerald-50"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-sans text-base">{item.label}</span>
                </button>
              );
            })}
            <div className="pt-2 border-t border-gray-100 flex flex-col space-y-3 px-4 py-2">
              <div className="text-xs text-gray-500">
                <span className="font-semibold text-emerald-800 block mb-1">Direct Helplines:</span>
                <span className="block">08035128503</span>
                <span className="block">08129720808</span>
              </div>
              <button
                onClick={() => handleNavClick("contact")}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-center py-2.5 rounded-xl block transition-all shadow"
              >
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
