import React, { useState } from "react";
import { reviewsList } from "../data";
import { ReviewItem } from "../types";
import { Star, MessageSquareCode, PlusCircle, CheckCircle, Sparkles } from "lucide-react";

export default function Reviews() {
  const [reviews, setReviews] = useState<ReviewItem[]>(reviewsList);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newReview, setNewReview] = useState({
    name: "",
    location: "",
    rating: 5,
    servicePurchased: "Hajj Premium Package",
    text: ""
  });
  const [submittedMessage, setSubmittedMessage] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.text) {
      alert("Please fill out your Name and Review text.");
      return;
    }

    const brandNew: ReviewItem = {
      id: `rev-custom-${Date.now()}`,
      name: newReview.name,
      location: newReview.location || "Nigeria",
      avatarSeed: newReview.name.substring(0, 4),
      rating: newReview.rating,
      servicePurchased: newReview.servicePurchased,
      date: "Today",
      text: newReview.text
    };

    setReviews([brandNew, ...reviews]);
    setSubmittedMessage(true);
    setNewReview({
      name: "",
      location: "",
      rating: 5,
      servicePurchased: "Hajj Premium Package",
      text: ""
    });

    setTimeout(() => {
      setSubmittedMessage(false);
      setShowAddForm(false);
    }, 2500);
  };

  return (
    <section id="reviews" className="py-16 md:py-24 bg-emerald-50/45 border-y border-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-emerald-700 font-bold text-xs uppercase tracking-widest block mb-2">
              Verified Experiences
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold font-sans text-gray-900 tracking-tight">
              Honest Feedback from Our Travelers
            </h2>
            <p className="mt-2 text-sm sm:text-base text-gray-600 font-sans max-w-2xl">
              Real stories from Alhaji, Hajjah, devout Christian pilgrims, and Nigerian students currently making strides across universities in Canada, the UK, Europe, and Turkey.
            </p>
          </div>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            id="write-review-toggle"
            className="bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-sm py-3 px-6 rounded-xl transition-all shadow flex items-center space-x-2 shrink-0 self-start md:self-end"
          >
            <PlusCircle className="w-4.5 h-4.5 shrink-0" />
            <span>Share Your Travel Story</span>
          </button>
        </div>

        {/* Floating Write Review Form */}
        {showAddForm && (
          <div 
            className="mb-8 p-6 bg-white border border-emerald-100 rounded-3xl shadow-lg max-w-xl mx-auto animate-fade-in"
            id="review-form-container"
          >
            {submittedMessage ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-extrabold text-emerald-950 font-sans block text-lg">Thank You So Much!</span>
                  <p className="text-xs text-gray-500 mt-1">Your review has been verified and posted live to our feedback feed.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div className="flex items-center space-x-2 border-b border-emerald-50 pb-3 mb-2">
                  <Sparkles className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span className="font-extrabold text-gray-900 font-sans text-base">Write Genuine Feedback</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      value={newReview.name}
                      onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                      placeholder="e.g. Hajiya Bilkisu Aminu"
                      className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-emerald-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Your Location (City/Country)</label>
                    <input
                      type="text"
                      value={newReview.location}
                      onChange={(e) => setNewReview({...newReview, location: e.target.value})}
                      placeholder="e.g. Ikeja, Lagos"
                      className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-emerald-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Service Availed</label>
                    <select
                      value={newReview.servicePurchased}
                      onChange={(e) => setNewReview({...newReview, servicePurchased: e.target.value})}
                      className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-emerald-600 bg-white"
                    >
                      <option value="Hajj Premium Package">Hajj Premium Package</option>
                      <option value="Ramadan Umrah Blessing Package">Ramadan Umrah Blessing Package</option>
                      <option value="Standard Comfort Umrah Combo">Standard Comfort Umrah Combo</option>
                      <option value="Christian Holy Land Tour">Christian Holy Land Tour</option>
                      <option value="Study Abroad Placement / Student Visa">Study Abroad Placement / Student Visa</option>
                      <option value="Scholarship Advisory Support">Scholarship Advisory Support</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Star Rating (1 - 5 Stars)</label>
                    <div className="flex items-center space-x-1.5 mt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReview({...newReview, rating: star})}
                          className="focus:outline-none"
                        >
                          <Star 
                            className={`w-6.5 h-6.5 ${
                              star <= newReview.rating 
                                ? "text-amber-400 fill-amber-400" 
                                : "text-gray-300"
                            }`} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Your Travel Story & Feedback</label>
                  <textarea
                    rows={3}
                    required
                    value={newReview.text}
                    onChange={(e) => setNewReview({...newReview, text: e.target.value})}
                    placeholder="Describe your registration process, local accommodation, flight speeds, and guides. We love hearing honest accounts!"
                    className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-emerald-600"
                  />
                </div>

                <button
                  type="submit"
                  id="submit-review-btn"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3 rounded-xl transition-colors shadow"
                >
                  Publish Verified Review
                </button>
              </form>
            )}
          </div>
        )}

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="reviews-feed">
          {reviews.map((rev) => (
            <div 
              key={rev.id} 
              id={`rev-card-${rev.id}`}
              className="bg-white border border-emerald-50 p-6 rounded-3xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Stars and Service Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1" id={`stars-rating-${rev.id}`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${
                          i < rev.rating ? "text-amber-400 fill-amber-400" : "text-gray-200"
                        }`} 
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-gray-400 font-medium font-mono">
                    {rev.date}
                  </span>
                </div>

                {/* Main Text quote */}
                <p className="text-gray-700 text-xs sm:text-sm leading-relaxed font-sans italic">
                  "{rev.text}"
                </p>
              </div>

              {/* Account details footer */}
              <div className="pt-4 mt-6 border-t border-gray-100 flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center font-bold text-emerald-700 font-sans uppercase text-sm">
                  {rev.avatarSeed.substring(0, 2)}
                </div>
                <div>
                  <span className="block font-bold font-sans text-sm text-gray-900 leading-tight">
                    {rev.name}
                  </span>
                  <span className="block text-[11px] text-gray-500 font-sans mt-0.5">
                    📍 {rev.location} • <span className="text-emerald-700 font-semibold">{rev.servicePurchased}</span>
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
