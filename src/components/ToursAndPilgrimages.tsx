import React, { useState } from "react";
import { tourPackages } from "../data";
import { TourPackage } from "../types";
import { 
  Calendar, MapPin, Check, Award, AlertCircle, Sparkles, X, 
  ChevronRight, ArrowRight, DollarSign, Clock, Users, Gift, Ticket
} from "lucide-react";

interface ToursProps {
  onSelectBooking: (packageName: string) => void;
}

export default function ToursAndPilgrimages({ onSelectBooking }: ToursProps) {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [selectedPackage, setSelectedPackage] = useState<TourPackage | null>(null);
  
  // Local state for interactive booking workflow inside the modal
  const [bookingStep, setBookingStep] = useState<"details" | "form" | "success">("details");
  const [bookingForm, setBookingForm] = useState({
    fullName: "",
    phoneNumber: "",
    departureLocation: "Ibadan (Office Group)",
    roomPreference: "Quad Sharing",
    passportNumber: "",
    specialRequest: ""
  });

  const filters = ["All", "Jordan", "Israel", "Umrah"];

  const filteredPackages = activeFilter === "All"
    ? tourPackages
    : tourPackages.filter(p => p.category === activeFilter);

  const openInModal = (pkg: TourPackage) => {
    setSelectedPackage(pkg);
    setBookingStep("details");
    setBookingForm({
      fullName: "",
      phoneNumber: "",
      departureLocation: pkg.departureLocations[0] || "Abuja (ABV)",
      roomPreference: "Quad Sharing",
      passportNumber: "",
      specialRequest: ""
    });
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingForm.fullName || !bookingForm.phoneNumber) {
      alert("Please fill in your Full Name and Active WhatsApp Number.");
      return;
    }
    setBookingStep("success");
  };

  return (
    <section id="tours" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-emerald-700 font-bold text-xs uppercase tracking-widest block mb-2">
            Spiritual Excursions
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-sans text-gray-900 tracking-tight">
            Certified Sacred Tours & Pilgrimages
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-600 font-sans">
            Travel securely to the most blessed spots on Earth. Our Hajj, Umrah, and Christian Holy Land tours are meticulously scheduled with direct flights, close-range hotels, and deep theological guides.
          </p>

          {/* Filter Tabs */}
              <div className="flex flex-wrap justify-center items-center gap-2 mt-8" id="tours-filter-container">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                id={`filter-btn-${filter.toLowerCase()}`}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide border transition-all ${
                  activeFilter === filter
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-100"
                    : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300"
                }`}
              >
                {filter === "All" ? "All Packages" : filter === "Umrah" ? "Umrah Packages" : `${filter} Tours`}
              </button>
            ))}
          </div>
        </div>

        {/* Tour Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="tours-grid">
          {filteredPackages.map((pkg) => (
            <div 
              key={pkg.id} 
              id={`pkg-card-${pkg.id}`}
              className="group bg-white border border-emerald-50 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-emerald-200 transition-all duration-300 flex flex-col"
            >
              
              {/* Card Image Cover */}
              <div className="relative h-64 overflow-hidden bg-emerald-950 shrink-0">
                <img
                  src={pkg.imageUrl}
                  alt={pkg.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                
                {/* Float Category Tag */}
                <span className="absolute top-4 left-4 bg-emerald-600 text-white font-bold text-xs px-3.5 py-1.5 rounded-full shadow-md uppercase tracking-wider">
                  {pkg.category}
                </span>

                {/* Slots Counter */}
                <span className="absolute top-4 right-4 bg-orange-500 text-white font-semibold text-[11px] px-3 py-1 rounded-full shadow-md animate-pulse">
                  Only {pkg.availabilityLeft} Seats Left
                </span>

                {/* Duration & Departures over Image corner */}
                <div className="absolute bottom-4 left-4 right-4 text-white flex justify-between items-end">
                  <div className="bg-emerald-950/80 backdrop-blur-sm py-1 px-3 rounded-lg text-xs font-mono font-medium flex items-center space-x-1.5">
                    <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Duration: {pkg.duration}</span>
                  </div>
                  <div className="bg-emerald-950/80 backdrop-blur-sm py-1 px-3 rounded-lg text-xs font-mono font-medium flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Dep: {pkg.departureLocations.join(", ")}</span>
                  </div>
                </div>
              </div>

              {/* Card Text Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold font-sans text-emerald-950 leading-snug group-hover:text-emerald-700 transition-colors">
                    {pkg.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans mt-2 line-clamp-3">
                    {pkg.description}
                  </p>
                </div>

                {/* Features Checklist */}
                <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-50/85">
                  <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block mb-2">
                    Premium Inclusions:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700">
                    {pkg.inclusionList.slice(0, 4).map((inc, i) => (
                      <div key={i} className="flex items-start space-x-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{inc}</span>
                      </div>
                    ))}
                    {pkg.inclusionList.length > 4 && (
                      <span className="text-[11px] text-emerald-600 font-semibold italic col-span-2 mt-1">
                        + {pkg.inclusionList.length - 4} more luxury features included
                      </span>
                    )}
                  </div>
                </div>

                {/* Price, Dates, CTA */}
                <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-gray-400 tracking-wider font-semibold uppercase block">Package Price</span>
                    <span className="text-xl sm:text-2xl font-black text-emerald-900 block font-mono">
                      {pkg.priceNigerianNaira}
                    </span>
                    <span className="text-[10px] text-gray-500 font-medium block">
                      Equivalent to approx. {pkg.priceEquivalentUSD}
                    </span>
                  </div>

                  <button
                    onClick={() => openInModal(pkg)}
                    id={`book-btn-${pkg.id}`}
                    className="bg-emerald-600 hover:bg-emerald-700 hover:shadow-md active:bg-emerald-800 text-white font-bold text-xs sm:text-sm py-3 px-4 sm:px-6 rounded-xl transition-all flex items-center space-x-1.5"
                  >
                    <span>Inspect Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Modal Backdrop Container */}
        {selectedPackage && (
          <div 
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto backdrop-blur-xs"
            onClick={() => setSelectedPackage(null)}
            id="tours-modal"
          >
            <div 
              className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative border border-emerald-100 p-0"
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* Modal Banner Area */}
              <div className="relative h-48 bg-emerald-950">
                <img
                  src={selectedPackage.imageUrl}
                  alt={selectedPackage.title}
                  className="w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/40 to-transparent" />
                <button
                  onClick={() => setSelectedPackage(null)}
                  className="absolute top-4 right-4 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full transition-colors"
                  aria-label="Close"
                >
                  ✕
                </button>
                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <span className="bg-emerald-600 text-white text-[10px] font-bold py-0.5 px-2.5 rounded-full uppercase tracking-widest mb-1.5 inline-block">
                    {selectedPackage.category} Category
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                    {selectedPackage.title}
                  </h3>
                </div>
              </div>

              {/* Dynamic steps view */}
              <div className="p-6 sm:p-8">

                {/* STEP 1: Full Details Tab */}
                {bookingStep === "details" && (
                  <div className="space-y-6" id="modal-step-details">
                    <div>
                      <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-widest mb-1">
                        Detailed Description
                      </h4>
                      <p className="text-sm text-gray-700 leading-relaxed font-sans">
                        {selectedPackage.description}
                      </p>
                    </div>

                    {/* Specifications Grid */}
                    <div className="grid grid-cols-2 gap-4 bg-emerald-50/50 p-4 rounded-2xl text-xs text-gray-700 border border-emerald-50">
                      <div>
                        <span className="text-gray-400 block font-semibold">Planned Departure</span>
                        <span className="font-bold text-emerald-950 block text-sm mt-0.5">{selectedPackage.departureDate}</span>
                      </div>
                      <div>
                        <span className="text-gray-400 block font-semibold">Duration Length</span>
                        <span className="font-bold text-emerald-950 block text-sm mt-0.5">{selectedPackage.duration}</span>
                      </div>
                      <div>
                        <span className="text-gray-400 block font-semibold">NCAA Official Licensing</span>
                        <span className="text-emerald-700 font-bold block text-sm mt-0.5">Yes, Fully Covered</span>
                      </div>
                      <div>
                        <span className="text-gray-400 block font-semibold">Available Slots Left</span>
                        <span className="text-orange-600 font-bold block text-sm mt-0.5">{selectedPackage.availabilityLeft} Persons</span>
                      </div>
                    </div>

                    {/* Complete Inclusions List */}
                    <div>
                      <h4 className="text-sm font-bold text-emerald-950 mb-3">
                        What is Included in Your Fee:
                      </h4>
                      <ul className="space-y-2.5 text-xs text-gray-700">
                        {selectedPackage.inclusionList.map((inc, i) => (
                          <li key={i} className="flex items-start space-x-2">
                            <Check className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Call to action to proceed */}
                    <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                      <div>
                        <span className="text-xs text-gray-500 block">Total Fee per Registered Pilgrim</span>
                        <span className="text-2xl font-black text-emerald-900 font-mono">
                          {selectedPackage.priceNigerianNaira}
                        </span>
                      </div>
                      <button
                        onClick={() => setBookingStep("form")}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3 px-6 rounded-xl flex items-center space-x-1.5 shadow-md shadow-emerald-50"
                      >
                        <span>Reserve My Seat</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: Secure Reservation Form */}
                {bookingStep === "form" && (
                  <form onSubmit={handleBookingSubmit} className="space-y-4" id="modal-step-form">
                    <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 flex items-start space-x-3 text-xs text-emerald-800">
                      <Sparkles className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        You are initiating an official seat reservation for **{selectedPackage.title}**. This triggers zero immediate charges. Our Abuja/Lagos travel desk will call you to finalize document handovers.
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Full Pilgrim Name (as on passport)</label>
                        <input
                          type="text"
                          required
                          value={bookingForm.fullName}
                          onChange={(e) => setBookingForm({...bookingForm, fullName: e.target.value})}
                          placeholder="e.g. Alhaji Ibrahim Babangida"
                          className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-emerald-600 focus:border-emerald-600"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">WhatsApp / Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={bookingForm.phoneNumber}
                          onChange={(e) => setBookingForm({...bookingForm, phoneNumber: e.target.value})}
                          placeholder="e.g. +234 803 123 4567"
                          className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-emerald-600 focus:border-emerald-600"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Pref. Departure Airport</label>
                        <select
                          value={bookingForm.departureLocation}
                          onChange={(e) => setBookingForm({...bookingForm, departureLocation: e.target.value})}
                          className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-emerald-600 focus:border-emerald-600"
                        >
                          {selectedPackage.departureLocations.map((loc) => (
                            <option key={loc} value={loc}>{loc}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Hotel Room Preference</label>
                        <select
                          value={bookingForm.roomPreference}
                          onChange={(e) => setBookingForm({...bookingForm, roomPreference: e.target.value})}
                          className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-emerald-600 focus:border-emerald-600"
                        >
                          <option value="Quad Sharing">Quad Sharing Room (Most Economical)</option>
                          <option value="Triple Sharing">Triple Sharing Room</option>
                          <option value="Double Sharing">Double Room (Couples Special)</option>
                          <option value="Single Room">Exclusive Private Single Room</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">International Passport Number (Optional)</label>
                      <input
                        type="text"
                        value={bookingForm.passportNumber}
                        onChange={(e) => setBookingForm({...bookingForm, passportNumber: e.target.value})}
                        placeholder="e.g. A12345678"
                        className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-emerald-600 focus:border-emerald-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Special Medical or Dietary Demands</label>
                      <textarea
                        rows={2}
                        value={bookingForm.specialRequest}
                        onChange={(e) => setBookingForm({...bookingForm, specialRequest: e.target.value})}
                        placeholder="Please state if you require wheelchair assistance, specific diabetic diet catering, or have high-blood pressure guidelines."
                        className="w-full text-sm border border-gray-200 rounded-xl px-3 px-2 focus:outline-emerald-600 focus:border-emerald-600"
                      />
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex space-x-3">
                      <button
                        type="button"
                        onClick={() => setBookingStep("details")}
                        className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold py-3 rounded-xl transition-colors"
                      >
                        Back to Details
                      </button>
                      <button
                        type="submit"
                        className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold py-3 rounded-xl transition-colors shadow"
                      >
                        Confirm Booking Receipt
                      </button>
                    </div>
                  </form>
                )}

                {/* STEP 3: Beautiful Receipt Display */}
                {bookingStep === "success" && (
                  <div className="text-center py-6 space-y-6" id="modal-step-success">
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2 animate-bounce">
                      <Check className="w-8 h-8" />
                    </div>
                    
                    <div>
                      <h4 className="text-2xl font-extrabold text-emerald-950 font-sans">
                        Seat Reserved Successfully!
                      </h4>
                      <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest font-mono">
                        Booking Invoice Reference: NT-{Math.floor(100000 + Math.random() * 900000)}
                      </p>
                    </div>

                    <div className="bg-emerald-50 p-5 rounded-2xl text-left border border-emerald-100 max-w-md mx-auto space-y-3">
                      <div className="flex justify-between text-xs border-b border-emerald-100/50 pb-2">
                        <span className="text-gray-500">Registered Pilgrim</span>
                        <span className="font-bold text-emerald-950">{bookingForm.fullName}</span>
                      </div>
                      <div className="flex justify-between text-xs border-b border-emerald-100/50 pb-2">
                        <span className="text-gray-500">Contact Number</span>
                        <span className="font-bold text-emerald-950">{bookingForm.phoneNumber}</span>
                      </div>
                      <div className="flex justify-between text-xs border-b border-emerald-100/50 pb-2">
                        <span className="text-gray-500">Departure Airport</span>
                        <span className="font-bold text-emerald-950">{bookingForm.departureLocation}</span>
                      </div>
                      <div className="flex justify-between text-xs border-b border-emerald-100/50 pb-2">
                        <span className="text-gray-500">Reserved Package</span>
                        <span className="font-bold text-emerald-950">{selectedPackage.title}</span>
                      </div>
                      <div className="flex justify-between text-xs pt-1">
                        <span className="text-gray-500">Total Registration Ticket</span>
                        <span className="font-bold text-emerald-800 font-mono">{selectedPackage.priceNigerianNaira}</span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-600 font-sans max-w-md mx-auto leading-relaxed">
                      A senior administrative officer in our **Ibadan Office** has been assigned to your file. We will contact you over WhatsApp or phone call within 1 hour to request passport scans and arrange details.
                    </p>

                    <div className="pt-4 flex justify-center">
                      <button
                        onClick={() => setSelectedPackage(null)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-8 py-3 rounded-xl transition-all"
                      >
                        Dismiss Receipt
                      </button>
                    </div>
                  </div>
                )}

              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
