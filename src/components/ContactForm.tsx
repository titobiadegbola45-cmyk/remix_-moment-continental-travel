import React, { useState } from "react";
import { ContactSubmission } from "../types";
import { 
  Send, Phone, MapPin, Mail, ClipboardCheck, Sparkles, Building2, Ticket, Clock
} from "lucide-react";

export default function ContactForm() {
  const [submission, setSubmission] = useState<ContactSubmission>({
    fullName: "",
    email: "",
    phoneNumber: "",
    location: "Oyo",
    selectedService: "Israel Holy Land Tour",
    travelDatePreference: "",
    additionalDetails: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ticketRef, setTicketRef] = useState<string | null>(null);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission saving
    setTimeout(() => {
      const generatedRef = `NT-REQ-${Math.floor(100000 + Math.random() * 900000)}`;
      setTicketRef(generatedRef);
      setIsSubmitting(false);
      // Clean up form
      setSubmission({
        fullName: "",
        email: "",
        phoneNumber: "",
        location: "Oyo",
        selectedService: "Israel Holy Land Tour",
        travelDatePreference: "",
        additionalDetails: ""
      });
    }, 1500);
  };

  const nigerianStates = [
    "Abuja (FCT)", "Lagos", "Kano", "Kaduna", "Oyo", "Enugu", "Rivers", "Anambra", "Edo", "Kwara", "Delta", "Plateau", "Sokoto", "Borno", "Ogun", "Ondo"
  ];

  return (
    <section id="contact" className="py-16 md:py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-700 font-bold text-xs uppercase tracking-widest block mb-2">
            Secure Booking
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-sans text-gray-900 tracking-tight">
            Schedule a Custom Travel Consultation
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-600 font-sans leading-relaxed">
            Ready to explore? Submit your details below, and our specialized division departments will construct your travel roadmap and connect with you over phone or WhatsApp.
          </p>
        </div>

        {/* Form Layout: Details info and Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="contact-outer-grid">
          
          {/* Left Column: Branch Offices Coordinates (Span 5) */}
          <div className="lg:col-span-5 space-y-6 shrink-0" id="contact-branches-coordinates">
            <h3 className="text-xl sm:text-2xl font-black font-sans text-emerald-950 tracking-tight">
              Our Registered Physical Branches
            </h3>
            
            <p className="text-xs sm:text-sm text-gray-650 leading-relaxed font-sans">
              We operate completely certified offices in major metropolitan areas in Nigeria. You can visit us in person from Monday to Friday, 8:00 AM to 5:00 PM.
            </p>

            <div className="space-y-4">
              
              {/* Ibadan Office */}
              <div className="p-5 bg-emerald-50/65 rounded-2xl border border-emerald-50 flex items-start space-x-4 shadow-sm hover:border-emerald-200 transition-colors">
                <div className="p-3 bg-white text-emerald-700 rounded-xl shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-extrabold text-emerald-950 font-sans text-sm sm:text-base">Registered Ibadan Office</span>
                  <p className="text-xs text-gray-650 leading-normal font-sans mt-1.5">
                    5N close, opposite RCCG Jesus Heritage off 7up Road, Oluyole Ibadan, Oyo State.
                  </p>
                  <div className="text-xs font-semibold text-emerald-800 font-sans block mt-2 whitespace-pre-line">
                    📞 08035128503
                    📞 08129720808
                  </div>
                </div>
              </div>

              {/* Email Support */}
              <div className="p-5 bg-emerald-50/65 rounded-2xl border border-emerald-50 flex items-start space-x-4 shadow-sm hover:border-emerald-200 transition-colors">
                <div className="p-3 bg-white text-emerald-700 rounded-xl shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-extrabold text-emerald-950 font-sans text-sm sm:text-base">Email Helpdesk Support</span>
                  <p className="text-xs text-gray-650 mt-1 leading-normal font-sans">
                    Send detailed documents scans or passport copies direct to:
                  </p>
                  <span className="text-xs font-semibold text-emerald-800 font-mono block mt-1.5">
                    ✉️ momentcontinental@yahoo.com
                  </span>
                </div>
              </div>

              {/* Social Channels */}
              <div className="p-5 bg-emerald-50/65 rounded-2xl border border-emerald-50 flex items-start space-x-4 shadow-sm hover:border-emerald-200 transition-colors">
                <div className="p-3 bg-white text-emerald-700 rounded-xl shrink-0 animate-pulse">
                  <Sparkles className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <span className="font-extrabold text-emerald-950 font-sans text-sm sm:text-base">Follow Us on Social Media</span>
                  <p className="text-xs text-gray-655 mt-1 leading-normal font-sans">
                    Stay updated with instant travel logs and package details:
                  </p>
                  <div className="flex flex-col space-y-1 mt-2 text-xs font-bold text-emerald-800">
                    <span>📸 Instagram: @momentcontinentaltravels</span>
                    <span>🌐 Facebook: @momentcontinentaltravels</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Dynamic Form Block (Span 7) */}
          <div className="lg:col-span-7 bg-white border border-emerald-100 p-6 sm:p-8 rounded-3xl shadow-xl">
            
            {ticketRef ? (
              <div className="text-center py-8 space-y-5" id="contact-success-receipt">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
                  <ClipboardCheck className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-2xl font-extrabold text-emerald-950 font-sans">
                    Consultation Scheduled!
                  </h4>
                  <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-mono">
                    Service Docket ID: {ticketRef}
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-gray-650 max-w-md mx-auto leading-relaxed font-sans">
                  excellent. We have logged your file under our prioritized queue. A dedicated traveling counselor from our **Visa & Pilgrimage Desk** at the **Ibadan Office** has received your request and will call you on your specified telephone within 1 hour.
                </p>

                <div className="bg-emerald-50 p-4 rounded-xl text-center border border-emerald-100 max-w-sm mx-auto flex items-center justify-center space-x-2 text-xs text-emerald-800">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  <span>Assigned Representative Response Estimate: <strong>Under 35 mins</strong></span>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => setTicketRef(null)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-2.5 rounded-xl transition-all"
                  >
                    Send Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4" id="contact-inner-form">
                <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 flex items-start space-x-2.5 text-xs text-emerald-800 mb-2">
                  <Sparkles className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    Get instant verification on your application profile. Select the service you wish to acquire to direct your file to the correct officer.
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      value={submission.fullName}
                      onChange={(e) => setSubmission({...submission, fullName: e.target.value})}
                      placeholder="e.g. Alhaji Mustapha Gidado"
                      className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-emerald-600 focus:border-emerald-600 font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Active WhatsApp / Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={submission.phoneNumber}
                      onChange={(e) => setSubmission({...submission, phoneNumber: e.target.value})}
                      placeholder="e.g. +234 812 345 6789"
                      className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-emerald-600 focus:border-emerald-600 font-sans"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={submission.email}
                      onChange={(e) => setSubmission({...submission, email: e.target.value})}
                      placeholder="e.g. mustapha@gmail.com"
                      className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-emerald-600 focus:border-emerald-600 font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Your Current State Location</label>
                    <select
                      value={submission.location}
                      onChange={(e) => setSubmission({...submission, location: e.target.value})}
                      className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-emerald-600 focus:border-emerald-600 bg-white font-sans"
                    >
                      {nigerianStates.map((state) => (
                        <option key={state} value={state}>{state}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Desired Travel/Academic Service</label>
                    <select
                      value={submission.selectedService}
                      onChange={(e) => setSubmission({...submission, selectedService: e.target.value})}
                      className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-emerald-600 focus:border-emerald-600 bg-white font-sans"
                    >
                      <option value="Israel Holy Land Tour">Israel Holy Land Tour</option>
                      <option value="Jordan Sacred Excursion Tour">Jordan Sacred Excursion Tour</option>
                      <option value="Umrah Pilgrimage Package">Umrah Pilgrimage Package</option>
                      <option value="General Visa Advisory Consultancy">General Visa Advisory Consultancy</option>
                      <option value="Flight Booking All Over the World">Flight Booking All Over the World</option>
                      <option value="Travel Insurance Accredited Plan">Travel Insurance Placement</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Preferred Travel Year / Month (Optional)</label>
                    <input
                      type="text"
                      value={submission.travelDatePreference}
                      onChange={(e) => setSubmission({...submission, travelDatePreference: e.target.value})}
                      placeholder="e.g. Late Ramadan 2026 / Fall Oct 2026"
                      className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-emerald-600 focus:border-emerald-600 font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Additional Case Notes or Flight Demands (Optional)</label>
                  <textarea
                    rows={4}
                    value={submission.additionalDetails}
                    onChange={(e) => setSubmission({...submission, additionalDetails: e.target.value})}
                    placeholder="Provide details if traveling with minors, have aged parents needing wheelchair support, require specific bank letters, or have other special questions."
                    className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-emerald-600 focus:border-emerald-600 font-sans"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  id="submit-contact-form-btn"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-bold text-sm py-3.5 rounded-xl transition-colors shadow flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? "Requesting Registration, Please Wait..." : "Submit Secure Registration Request"}</span>
                </button>
              </form>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
