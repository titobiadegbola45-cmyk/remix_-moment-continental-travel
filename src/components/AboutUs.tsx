import React from "react";
import { ShieldAlert, Award, FileCheck, CheckCircle2, Building, HeartHandshake } from "lucide-react";

export default function AboutUs() {
  const teamValues = [
    {
      icon: Award,
      title: "Corporate Licensing",
      desc: "Fully registered with the Corporate Affairs Commission (CAC) and formally accredited by the Nigerian Civil Aviation Authority (NCAA) and the Saudi Ministry of Hajj."
    },
    {
      icon: HeartHandshake,
      title: "Spiritual and Moral Care",
      desc: "Our pilgrimages include seasoned Islamic tutors (Imams/Sheikhs) and Christian spiritual directors who lead prayer sessions and guide rituals daily."
    },
    {
      icon: FileCheck,
      title: "98% Document Success",
      desc: "Strict pre-screening of bank statements, proof of funds, tuberculosis certificates, and sponsorship letters. We do not submit until your file is faultless."
    }
  ];

  const milestones = [
    { count: "12+", label: "Years Experience" },
    { count: "5,000+", label: "Pilgrims Guided" },
    { count: "3,500+", label: "Students Admitted" },
    { count: "99.4%", label: "Satisfaction Rate" }
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-emerald-50/45 border-y border-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-700 font-bold text-xs uppercase tracking-widest block mb-2">
            Who We Are
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-sans text-gray-900 tracking-tight">
            Moment Continental Travels
          </h2>
          <p className="mt-4 text-base sm:text-lg text-emerald-800 font-bold font-sans leading-relaxed">
            "Your smile is our concern"
          </p>
          <p className="mt-2 text-sm sm:text-base text-gray-600 font-sans leading-relaxed">
            Our company mission is to put a smile on every face that comes. We provide a transparent, legally protected, and highly optimized travel consulting service.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column Text & Values */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold font-sans text-emerald-950 leading-tight">
              An Elite Standard Built On Total Integrity and Ultimate Reliability
            </h3>
            
            <p className="text-gray-700 font-sans leading-relaxed text-sm sm:text-base">
              At <strong>Moment Continental Travels</strong>, we understand that travel is more than just buying a flight ticket; it is a spiritual milestone, a career elevation, or a life-defining transition. Whether you are seeking baptism in Jordan, tracing biblical history in Israel, or arranging sacred Umrah journeys, our mission is to ensure your transition is dignified, successful, and joyful.
            </p>

            <div className="space-y-4">
              <div className="flex items-start space-x-3.5 bg-white p-4 rounded-xl border border-emerald-50 shadow-sm">
                <div className="p-2 bg-emerald-100 rounded-lg text-emerald-700">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold text-emerald-950 block text-sm sm:text-base">Comprehensive Services</span>
                  <p className="text-xs text-gray-500 mt-1">We handle General Visa Advisory Consultancy, Flight Booking all over the world, and full Travel Insurance coverage with absolute transparency.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 bg-white p-4 rounded-xl border border-emerald-50 shadow-sm">
                <div className="p-2 bg-emerald-100 rounded-lg text-emerald-700">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold text-emerald-950 block text-sm sm:text-base">Registered Ibadan Office</span>
                  <p className="text-xs text-gray-500 mt-1">Visit us in person at 5N close, opposite RCCG Jesus Heritage off 7up Road, Oluyole Ibadan, Oyo State to directly meet your assigned travel coordinator.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Key Pillars Grid with Counter Banner */}
          <div className="grid grid-cols-1 gap-6">
            
            {/* Visual Milestones Grid */}
            <div className="grid grid-cols-2 gap-4 bg-emerald-950 p-6 md:p-8 rounded-3xl text-white shadow-xl">
              {milestones.map((milestone, idx) => (
                <div key={idx} className="text-center p-3 border-r border-b last:border-b-0 border-emerald-800/60 lg:odd:border-r lg:even:border-r-0">
                  <span className="block text-3xl md:text-4xl font-extrabold font-sans text-white tracking-tight">
                    {milestone.count}
                  </span>
                  <span className="text-[11px] sm:text-xs text-emerald-300 font-medium tracking-wide uppercase mt-1 block">
                    {milestone.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Core Values List */}
            <div className="space-y-4">
              {teamValues.map((val, idx) => {
                const Icon = val.icon;
                return (
                  <div key={idx} className="border border-gray-100 bg-white p-5 rounded-2xl flex space-x-4 items-start shadow-sm hover:border-emerald-200 transition-colors">
                    <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold font-sans text-emerald-950 text-base">{val.title}</h4>
                      <p className="text-xs sm:text-sm text-gray-600 mt-1.5 leading-relaxed">{val.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
