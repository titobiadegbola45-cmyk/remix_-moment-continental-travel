import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import ToursAndPilgrimages from "./components/ToursAndPilgrimages";
import Scholarships from "./components/Scholarships";
import StudyAbroad from "./components/StudyAbroad";
import Reviews from "./components/Reviews";
import ContactForm from "./components/ContactForm";
import AiAssistant from "./components/AiAssistant";
import { Compass, Mail, Phone, MapPin, Award, CheckCircle2, HeartHandshake, ShieldCheck } from "lucide-react";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  // Smooth scroll handler
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    let targetId = sectionId;
    if (sectionId === "home") targetId = "home-section";
    
    const element = document.getElementById(targetId);
    if (element) {
      // Offset headers height if sticky navbar covers elements
      const headerOffset = 120;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  // Set active section on scroll dynamically to light up navbar items
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        { id: "home", elementId: "home-section" },
        { id: "about", elementId: "about" },
        { id: "tours", elementId: "tours" },
        { id: "scholarships", elementId: "scholarships" },
        { id: "study", elementId: "study" },
        { id: "reviews", elementId: "reviews" },
        { id: "contact", elementId: "contact" }
      ];

      const scrollPosition = window.scrollY + 200; // Offset for recognition triggers

      for (const section of sections) {
        const element = document.getElementById(section.elementId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between selection:bg-emerald-500 selection:text-white font-sans" id="app-root">
      
      {/* Dynamic Header */}
      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main Sections Shell */}
      <main className="flex-grow">
        
        {/* HOME SECTION */}
        <Hero onNavigate={handleNavigate} />

        {/* ABOUT US SECTION */}
        <AboutUs />

        {/* TOURS & PILGRIMAGE SECTION (Umrah, Hajj & Holy Land Tours) */}
        <ToursAndPilgrimages onSelectBooking={handleNavigate} />

        {/* SCHOLARSHIPS SECTION WITH GPA MATCHING TOOL */}
        <Scholarships />

        {/* STUDY ABROAD PATHWAYS & INTEGRATIVE READINESS CHECKLIST */}
        <StudyAbroad />

        {/* REVIEWS & VERIFIED CUSTOMER TESTIMONIAL TIMELINE */}
        <Reviews />

        {/* AI TRAVEL ADVISOR (GEMINI ENHANCED CHAT CONSOLE) */}
        <AiAssistant />

        {/* CONTACT & SECURE BOOKING FORM */}
        <ContactForm />

      </main>

      {/* PRESTIGE NIGERIAN GREEN & WHITE PROFESSIONAL FOOTER */}
      <footer className="bg-emerald-950 text-white font-sans border-t border-emerald-800 shrink-0" id="main-footer">
        
        {/* Key trust statement banner */}
        <div className="bg-emerald-900 border-b border-emerald-800/80 py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
              <div className="p-3 bg-emerald-950 text-emerald-400 rounded-2xl">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <span className="block font-bold text-sm tracking-wide text-white uppercase font-sans font-semibold">Formal CAC Accreditation</span>
                <span className="text-xs text-emerald-200">Registered Co: RC No: 1217524</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
              <div className="p-3 bg-emerald-950 text-emerald-400 rounded-2xl">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="block font-bold text-sm tracking-wide text-white uppercase font-sans font-semibold">Your Smile is our concern</span>
                <span className="text-xs text-emerald-200">The company mission is to put a smile on every face that comes</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
              <div className="p-3 bg-emerald-950 text-emerald-400 rounded-2xl">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="block font-bold text-sm tracking-wide text-white uppercase font-sans font-semibold">Full Travel Care</span>
                <span className="text-xs text-emerald-200">Flight bookings, Visa Advisory, and Travel Insurance</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer directories links and info */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Brand details Column (Span 4) */}
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-emerald-600 rounded-xl text-white">
                  <Compass className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-black tracking-tight text-white font-sans">
                  Moment <span className="text-emerald-400">Continental Travels</span>
                </h2>
              </div>
              
              <p className="text-xs sm:text-sm text-emerald-200/75 leading-relaxed font-sans mt-2">
                Our company mission is to put a smile on every face that comes. Our motto is: Your smile is our concern. Delivering stress-free Jordan, Israel, and Umrah holy land pilgrimages.
              </p>

              <div className="text-xs text-emerald-400 font-mono space-y-1.5 pt-1">
                <p>📍 Location: 5N close, opposite RCCG Jesus Heritage off 7up Road, Oluyole Ibadan, Oyo State</p>
                <p>📱 Contact: 08035128503, 08129720808</p>
                <p>✉️ Email: momentcontinental@yahoo.com</p>
                <p>🌐 Website: momentcontinental.com</p>
              </div>
            </div>

            {/* Quick sections Links (Span 3) */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="font-bold text-sm text-emerald-300 uppercase tracking-widest font-sans">
                Useful Sections
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-emerald-100/80 font-sans font-medium">
                <li><button onClick={() => handleNavigate("home")} className="hover:text-emerald-400 transition-colors">Home Page</button></li>
                <li><button onClick={() => handleNavigate("about")} className="hover:text-emerald-400 transition-colors">About Corporate Standing</button></li>
                <li><button onClick={() => handleNavigate("tours")} className="hover:text-emerald-400 transition-colors">Jordan, Israel & Umrah Packages</button></li>
                <li><button onClick={() => handleNavigate("scholarships")} className="hover:text-emerald-400 transition-colors">Scholarship Matcher</button></li>
                <li><button onClick={() => handleNavigate("study")} className="hover:text-emerald-400 transition-colors">Study Abroad admission check</button></li>
                <li><button onClick={() => handleNavigate("reviews")} className="hover:text-emerald-400 transition-colors">Verified client testimonials</button></li>
              </ul>
            </div>

            {/* Services categories Directory (Span 3) */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="font-bold text-sm text-emerald-300 uppercase tracking-widest font-sans">
                Travel Divisions
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-emerald-100/75 font-sans">
                <li>• General Visa Advisory Consultancy</li>
                <li>• Flight Booking All Over the World</li>
                <li>• Accredited Travel Insurance</li>
                <li>• Jordan Sacred Tour Facilitation</li>
                <li>• Israel Holy Land Tour Coordination</li>
                <li>• Umrah Faith Pilgrimage Packages</li>
              </ul>
            </div>

            {/* General license detail column (Span 2) */}
            <div className="md:col-span-2 space-y-3 col-span-1">
              <h4 className="font-bold text-sm text-emerald-300 uppercase tracking-widest font-sans">
                Corporate Core
              </h4>
              <p className="text-xs text-emerald-100/75 leading-relaxed font-sans">
                Accredited travel assistance to issue pilgrimage and general transit authorizations for Umrah, Israel, and Jordan with swift turnaround times.
              </p>
              <div className="pt-2 bg-emerald-900/40 p-2 rounded-lg border border-emerald-800 text-[10px] text-center font-bold text-emerald-300 uppercase">
                100% Client Care
              </div>
            </div>

          </div>

          {/* Bottom attribution copyright line */}
          <div className="pt-8 mt-12 border-t border-emerald-800/80 text-center text-xs text-emerald-200/50 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="font-sans">
              &copy; {new Date().getFullYear()} Moment Continental Travels. All Rights Reserved. RC No: 1217524.
            </p>
            <p className="text-[10px] font-mono uppercase tracking-wider text-emerald-200/40">
              Your Smile Is Our Concern • Ibadan, Oyo State, Nigeria
            </p>
          </div>

        </div>

      </footer>

    </div>
  );
}
