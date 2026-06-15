import React, { useState } from "react";
import { scholarships } from "../data";
import { ScholarshipItem } from "../types";
import { 
  GraduationCap, Calendar, Compass, Medal, Sparkles, BookOpen, 
  HelpCircle, CheckCircle, FileText, ArrowRight, UserCheck
} from "lucide-react";

export default function Scholarships() {
  const [degreeLevel, setDegreeLevel] = useState<string>("Master's");
  const [gpaGrade, setGpaGrade] = useState<string>("4.0 - 4.49 / 5.0 (2:1)");
  const [waecEnglish, setWaecEnglish] = useState<string>("A1 - B3 (Excellent)");
  const [wasChecked, setWasChecked] = useState<boolean>(false);
  const [matchedResults, setMatchedResults] = useState<ScholarshipItem[]>([]);
  const [adviceNotes, setAdviceNotes] = useState<string>("");

  const handleMatchCalculation = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Evaluate filters to find matches in our local scholarships database
    let matches = [...scholarships];
    let customAdvice = "";

    // Specific matching logic
    if (degreeLevel === "Bachelor's") {
      // High school leavers match mostly with Cyprus scheme and Turkish Govt
      matches = scholarships.filter(s => s.degreeType === "Bachelor's" || s.degreeType === "All Levels");
      customAdvice = "Excellent choice. With high-school targets, WAEC results are heavily prioritized. Ensure you secure certified biological copies of your WAEC/NECO scratch card pin for direct verification.";
    } else {
      // Masters and PhD match other options
      matches = scholarships.filter(s => s.degreeType === "Master's" || s.degreeType === "PhD" || s.degreeType === "All Levels");
      
      if (gpaGrade.includes("2:2") || gpaGrade.includes("Below")) {
         // Filter out highly prestigious ones like Erasmus Joint Masters which requires high grades
         matches = matches.filter(s => s.id !== "erasmus-mundus");
         customAdvice = "Your GPA is in the 2:2 tier. While top-tier EU scholarships have higher minimum thresholds, you are highly eligible for the Turkish Government Fellowship and high-discount Cypriot university grants. Focus heavily on an exceptional statement of purpose (SOP) and professional experience to bolster your application.";
      } else {
         customAdvice = "Exceptional credentials! You have an elite academic file. You are fully positioned for the competitive European Erasmus Joint Master's and Chinese Govt CSC Fellowships. We recommend drafting your research proposal early. Our offices can connect you directly with prior Nigerian scholars from these programs.";
      }
    }

    setMatchedResults(matches);
    setAdviceNotes(customAdvice);
    setWasChecked(true);
  };

  return (
    <section id="scholarships" className="py-16 md:py-24 bg-emerald-950 text-white relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/80 via-emerald-950 to-emerald-950 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-700/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-400 font-bold text-xs uppercase tracking-widest block mb-2">
            Funding Opportunities
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-sans text-white tracking-tight">
            International Scholarships for Nigerian Scholars
          </h2>
          <p className="mt-4 text-sm sm:text-base text-emerald-100/80 font-sans">
            Reduce or completely eliminate your tuition burden. We partner with international ministries of education and prestigious global scholarship boards to present fully-funded educational solutions.
          </p>
        </div>

        {/* Master Layout: Grid Form and Catalog */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Interactive GPA Matcher (Span 5) */}
          <div className="lg:col-span-5 bg-white text-gray-900 p-6 sm:p-8 rounded-3xl shadow-xl border border-emerald-800">
            <div className="flex items-center space-x-2.5 mb-6">
              <div className="p-2 bg-emerald-100 rounded-xl text-emerald-700">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-emerald-950 text-lg leading-tight font-sans">
                  Admissions Matcher
                </h3>
                <p className="text-xs text-gray-400 mt-0.5">Find matched global scholarships instantly</p>
              </div>
            </div>

            <form onSubmit={handleMatchCalculation} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-emerald-900 uppercase tracking-wider mb-1.5">Desired Degree Level</label>
                <div className="grid grid-cols-3 gap-2">
                  {["Bachelor's", "Master's", "PhD"].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => { setDegreeLevel(lvl); setWasChecked(false); }}
                      className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all text-center ${
                        degreeLevel === lvl
                          ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                          : "bg-gray-50 border-gray-200 text-gray-700 hover:bg-emerald-50"
                      }`}
                    >
                      {lvl.replace("'s", "")}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-emerald-900 uppercase tracking-wider mb-1">Your Bachelor GPA (or Equivalent)</label>
                <select
                  value={gpaGrade}
                  onChange={(e) => { setGpaGrade(e.target.value); setWasChecked(false); }}
                  className="w-full text-xs font-medium border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50 focus:outline-emerald-600 focus:bg-white"
                >
                  <option value="4.50 - 5.00 / 5.0 (First Class)">First Class (4.50 - 5.00 / 5.0)</option>
                  <option value="4.00 - 4.49 / 5.0 (2:1)">Second Class Upper - Elite (4.00 - 4.49 / 5.0)</option>
                  <option value="3.50 - 3.99 / 5.0 (2:1)">Second Class Upper (3.50 - 3.99 / 5.0)</option>
                  <option value="2.50 - 3.49 / 5.0 (2:2)">Second Class Lower (2.50 - 3.49 / 5.0)</option>
                  <option value="Below 2.50 / 5.0 (3rd Class)">Third Class or lower (Below 2.50 / 5.0)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-emerald-900 uppercase tracking-wider mb-1">WAEC / NECO English Language Grade</label>
                <select
                  value={waecEnglish}
                  onChange={(e) => { setWaecEnglish(e.target.value); setWasChecked(false); }}
                  className="w-full text-xs font-medium border border-gray-200 rounded-xl px-3 py-2.5 bg-gray-50 focus:outline-emerald-600 focus:bg-white"
                >
                  <option value="A1 - B3 (Excellent)">A1 - B3 (Excellent / Distinction)</option>
                  <option value="C4 - C6 (Credit)">C4 - C6 (Standard Credit)</option>
                  <option value="Below C6 (Pass)">Below C6 (Pass / Fail) - requires IELTS</option>
                </select>
              </div>

              <button
                type="submit"
                id="calculate-matches-btn"
                className="w-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-sm py-3 rounded-xl transition-colors shadow flex items-center justify-center space-x-1.5 mt-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Evaluate Opportunities</span>
              </button>
            </form>

            {/* Matcher Results Block */}
            {wasChecked && (
              <div className="mt-6 p-4 bg-emerald-50 rounded-2xl border border-emerald-100 text-emerald-950 space-y-4 animate-fade-in">
                <div>
                  <span className="font-bold text-sm block">Matches Found:</span>
                  <span className="text-[11px] font-semibold text-emerald-800 uppercase tracking-wider">
                    {matchedResults.length} Tailored Scholarship Options
                  </span>
                </div>

                <div className="space-y-2">
                  {matchedResults.map((s) => (
                    <div key={s.id} className="flex items-center justify-between text-xs font-bold bg-white p-2.5 rounded-xl border border-emerald-100">
                      <span className="truncate max-w-[200px] text-gray-800">{s.name}</span>
                      <span className="bg-emerald-600 text-white text-[9px] px-2 py-0.5 rounded-full uppercase">
                        {s.fundingLevel.split(" ")[0]}
                      </span>
                    </div>
                  ))}
                  {matchedResults.length === 0 && (
                    <span className="text-xs text-gray-500 italic block">No exact match. Try requesting custom admissions setup below.</span>
                  )}
                </div>

                <div className="bg-white p-3.5 rounded-xl border border-emerald-100">
                  <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block">Advisory Counsel:</span>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed font-sans">{adviceNotes}</p>
                </div>

                <div className="text-center pt-2">
                  <a
                    href="#contact"
                    className="text-emerald-700 hover:text-emerald-950 font-bold text-xs inline-flex items-center space-x-1 hover:underline"
                  >
                    <span>Request SOP Review & Application Support</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Catalog List (Span 7) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl md:text-2xl font-bold font-sans text-emerald-100 tracking-tight flex items-center space-x-2">
              <Medal className="w-6 h-6 text-emerald-400" />
              <span>Available Government & University Schemes</span>
            </h3>

            <div className="space-y-4" id="scholarships-list">
              {scholarships.map((sch) => (
                <div 
                  key={sch.id}
                  id={`sch-card-${sch.id}`} 
                  className="bg-emerald-900/40 border border-emerald-800 p-5 rounded-2xl flex flex-col sm:flex-row sm:items-start space-y-4 sm:space-y-0 sm:space-x-5 hover:bg-emerald-900/60 transition-colors"
                >
                  <div className="w-12 h-12 bg-emerald-800 rounded-xl text-emerald-400 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div className="space-y-3 flex-1">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="bg-emerald-500 text-white text-[9px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                          {sch.fundingLevel}
                        </span>
                        <span className="text-xs text-emerald-300 font-medium font-mono">
                          🌍 {sch.country}
                        </span>
                      </div>
                      <h4 className="text-base sm:text-lg font-bold font-sans text-white mt-1">
                        {sch.name}
                      </h4>
                    </div>

                    <p className="text-xs text-emerald-100/70 font-sans leading-relaxed">
                      {sch.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-emerald-950/40 p-3 rounded-xl border border-emerald-900/50 text-[11px]">
                      <div>
                        <span className="text-emerald-400 font-semibold block uppercase tracking-wider">Eligible GPA Requirement</span>
                        <span className="font-bold text-white block mt-0.5">{sch.eligibleGPA}</span>
                      </div>
                      <div>
                        <span className="text-emerald-400 font-semibold block uppercase tracking-wider">Next Deadline Date</span>
                        <span className="font-bold text-white block mt-0.5">{sch.deadline}</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block">Core Perks Included:</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-emerald-100/90 font-sans">
                        {sch.perks.map((p, i) => (
                          <div key={i} className="flex items-start space-x-1.5">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span className="leading-tight">{p}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
