import React, { useState } from "react";
import { studyAbroadPathways } from "../data";
import { StudyAbroadPathway } from "../types";
import { 
  Globe, Landmark, Calendar, Clock, DollarSign, FileCheck, CheckCircle2, 
  HelpCircle, Sparkles, Plus, AlertCircle, BookmarkCheck
} from "lucide-react";

export default function StudyAbroad() {
  const [activeCountryId, setActiveCountryId] = useState<string>("pathway-canada");
  
  // Interactive checklist state so users can test their application health
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  const selectedPathway = studyAbroadPathways.find(p => p.id === activeCountryId) || studyAbroadPathways[0];

  const toggleDoc = (docName: string) => {
    setCheckedDocs(prev => ({
      ...prev,
      [docName]: !prev[docName]
    }));
  };

  // Compute document checklist completion score to give interactive gamification advice
  const documentCount = selectedPathway.requiredDocuments.length;
  const completedCount = selectedPathway.requiredDocuments.filter(d => checkedDocs[d]).length;
  const completionPercentage = documentCount > 0 ? Math.round((completedCount / documentCount) * 100) : 0;

  return (
    <section id="study" className="py-16 md:py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-700 font-bold text-xs uppercase tracking-widest block mb-2">
            Academic Pathways
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-sans text-gray-900 tracking-tight">
            Study Abroad Consultation & Admissions
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-600 font-sans leading-relaxed">
            Move closer to your international degree. We offer end-to-end guidance from getting your conditional/unconditional admission offer to submitting water-tight student visa applications.
          </p>
        </div>

        {/* Master Structure: Side Tabs & Pathway Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Side Tabs Column (Span 4) */}
          <div className="lg:col-span-4 space-y-3 shrink-0" id="study-abroad-tabs">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block px-2 mb-1">
              Select Destination Country:
            </span>
            {studyAbroadPathways.map((pathway) => (
              <button
                key={pathway.id}
                onClick={() => {
                  setActiveCountryId(pathway.id);
                  setCheckedDocs({}); // Reset checklist when switching countries
                }}
                id={`country-tab-${pathway.country.toLowerCase().replace(/\s+/g, '-')}`}
                className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 flex items-center justify-between ${
                  activeCountryId === pathway.id
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-100"
                    : "bg-gray-50 border-gray-200 text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 hover:border-emerald-300"
                }`}
              >
                <div className="flex items-center space-x-3.5">
                  <div className={`p-2.5 rounded-xl text-xs sm:text-sm font-semibold shrink-0 ${
                    activeCountryId === pathway.id ? "bg-emerald-700 text-white" : "bg-emerald-100 text-emerald-700"
                  }`}>
                    🌍
                  </div>
                  <div>
                    <span className="block font-sans font-bold text-base">{pathway.country} Study Guide</span>
                    <span className={`text-[11px] block ${
                      activeCountryId === pathway.id ? "text-emerald-200" : "text-gray-400"
                    }`}>
                      Tuition: {pathway.averageTuitionNaira.split("-")[0]}
                    </span>
                  </div>
                </div>
                <BookmarkCheck className={`w-5 h-5 shrink-0 ${
                  activeCountryId === pathway.id ? "text-white" : "text-gray-300"
                }`} />
              </button>
            ))}

            {/* Quick Consultation Prompt Box */}
            <div className="p-5 bg-emerald-50 rounded-2xl border border-emerald-100/50 space-y-3 mt-6">
              <span className="font-bold text-emerald-950 block text-xs sm:text-sm">Need Personalized Help?</span>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                Our licensed educational counselors run physical seminars weekly on study visas. Visit our offices or chat with our automated AI assistant below for personalized document review.
              </p>
              <a 
                href="#contact" 
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 px-4 rounded-xl text-center block transition-colors shadow-sm shadow-emerald-50"
              >
                Book Academic Counsel
              </a>
            </div>
          </div>

          {/* Details Column (Span 8) */}
          <div className="lg:col-span-8 bg-emerald-50/15 border border-emerald-600/10 p-6 sm:p-8 rounded-3xl space-y-8" id="study-abroad-details-panel">
            
            {/* Header / Info bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-5 gap-4">
              <div>
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest block">Pathway Profile</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
                  Study in {selectedPathway.country}
                </h3>
              </div>
              <div className="bg-emerald-50 px-4 py-2 rounded-xl text-left border border-emerald-100 shrink-0">
                <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-wider block">Visa Processing Speed:</span>
                <span className="text-sm font-sans font-bold text-emerald-950 flex items-center space-x-1 mt-0.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{selectedPathway.visaProcessingDuration}</span>
                </span>
              </div>
            </div>

            {/* Basic overview statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white border border-emerald-100 p-4 rounded-2xl shadow-xs">
                <div className="flex items-center space-x-2 text-emerald-700 mb-2">
                  <Landmark className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-900">Partner Universities</span>
                </div>
                <div className="space-y-1">
                  {selectedPathway.popularUniversities.map((uni, i) => (
                    <span key={i} className="block text-xs font-semibold text-gray-700 p-1.5 bg-gray-50/50 rounded-lg">
                      🎓 {uni}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-emerald-100 p-4 rounded-2xl shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-2 text-emerald-700 mb-2">
                    <Calendar className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-900 font-sans">Active Intakes</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPathway.intakeSeasons.map((s, i) => (
                      <span key={i} className="bg-emerald-50 text-emerald-800 text-[10px] font-bold py-1 px-2.5 rounded-lg border border-emerald-100/55">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-gray-100">
                  <span className="text-[10px] uppercase font-mono font-bold text-gray-400 tracking-wider block">Estimated Annual Tuition</span>
                  <span className="text-base font-extrabold text-emerald-900 font-mono block mt-0.5">
                    {selectedPathway.averageTuitionNaira}
                  </span>
                </div>
              </div>
            </div>

            {/* Highlights Grid */}
            <div>
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest block mb-3">
                Why Choose {selectedPathway.country} for Your Studies:
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {selectedPathway.highlights.map((h, i) => (
                  <div key={i} className="bg-emerald-600/5 border border-emerald-600/10 p-4 rounded-2xl flex flex-col justify-start">
                    <span className="text-emerald-700 font-bold text-sm">Pillar {i + 1}</span>
                    <p className="text-xs text-gray-700 leading-relaxed font-sans mt-1.5">
                      {h}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Document Readiness Audit Checklist */}
            <div className="bg-white border-2 border-emerald-100 p-5 sm:p-6 rounded-3xl shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div>
                  <h4 className="font-extrabold text-emerald-950 font-sans text-base flex items-center space-x-1.5">
                    <FileCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>Naija-Ready Passport & Document Audit</span>
                  </h4>
                  <p className="text-xs text-gray-500 mt-1 leading-snug">
                    Select the documents you currently hold to calculate your readiness quotient:
                  </p>
                </div>

                {/* Progress bar and counter */}
                <div className="text-right shrink-0">
                  <span className="text-xs font-mono font-bold text-emerald-700 block bg-emerald-50 border border-emerald-100 py-1 px-2.5 rounded-full inline-block">
                    {completedCount} of {documentCount} items ({completionPercentage}%)
                  </span>
                </div>
              </div>

              {/* Progress bar line */}
              <div className="w-full bg-gray-100 h-2.5 rounded-full mb-6 overflow-hidden">
                <div 
                  className="bg-emerald-600 h-2.5 transition-all duration-300" 
                  style={{ width: `${completionPercentage}%` }} 
                />
              </div>

              {/* Checklist list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="readiness-documents-grid">
                {selectedPathway.requiredDocuments.map((doc, idx) => {
                  const isChecked = !!checkedDocs[doc];
                  return (
                    <div 
                      key={idx}
                      onClick={() => toggleDoc(doc)}
                      className={`p-3.5 border rounded-2xl flex items-start space-x-3 cursor-pointer transition-all ${
                        isChecked 
                          ? "bg-emerald-50 border-emerald-400 shadow-sm text-emerald-900" 
                          : "bg-gray-50 border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50/85"
                      }`}
                    >
                      <button 
                        type="button"
                        className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                          isChecked ? "bg-emerald-600 border-emerald-600 text-white" : "bg-white border-gray-300"
                        }`}
                      >
                        {isChecked && "✓"}
                      </button>
                      <span className="text-xs font-sans select-none leading-normal font-medium">{doc}</span>
                    </div>
                  );
                })}
              </div>

              {/* Dynamically generated gamification guidance based on document completion */}
              <div className="mt-5 p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-start space-x-3">
                <Sparkles className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-xs text-emerald-900 leading-normal">
                  {completionPercentage === 0 ? (
                    <span>Check off any files you ready hold. We will design your SOP skeleton free of cost upon your first physical consult!</span>
                  ) : completionPercentage < 50 ? (
                    <span>Nice start! You possess basic identifiers. Our Lagos/Abuja teams can immediately start securing university conditional bookings for you while your bank accounts age.</span>
                  ) : completionPercentage < 100 ? (
                    <span>Incredible progress! Your file is highly solid. We recommend having our expert legal notary review your sponsorship certificates to guarantee there are no formatting errors.</span>
                  ) : (
                    <span>100% Prepared! Your academic portfolio is flawless. Reach out now to submit your file directly for CAS generation and fast-tracked priority scheduling!</span>
                  )}
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
