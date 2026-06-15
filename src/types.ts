/**
 * Types and interfaces for the Nigeria Travel & Tours Agency application
 */

export interface TourPackage {
  id: string;
  title: string;
  category: "Jordan" | "Israel" | "Umrah" | "General";
  duration: string;
  priceNigerianNaira: string;
  priceEquivalentUSD?: string;
  description: string;
  departureDate: string;
  departureLocations: string[];
  inclusionList: string[];
  featuresList: string[];
  imageUrl: string;
  availabilityLeft: number;
}

export interface ScholarshipItem {
  id: string;
  name: string;
  country: string;
  fundingLevel: "Fully Funded" | "75% Scholarship" | "50% Scholarship" | "Tuition Discount";
  degreeType: "Bachelor's" | "Master's" | "PhD" | "All Levels";
  eligibleGPA: string; // Nigerian grade format (e.g., "3.0/5.0" or "Second Class Upper")
  deadline: string;
  description: string;
  perks: string[];
}

export interface StudyAbroadPathway {
  id: string;
  country: string;
  popularUniversities: string[];
  intakeSeasons: string[];
  visaProcessingDuration: string;
  averageTuitionNaira: string;
  requiredDocuments: string[];
  highlights: string[];
}

export interface ReviewItem {
  id: string;
  name: string;
  location: string; // e.g. "Ikeja, Lagos", "Wuse II, Abuja"
  avatarSeed: string;
  rating: number; // 1 to 5
  servicePurchased: string; // e.g., "Umrah 2026", "Canadian Admission Guidance"
  date: string;
  text: string;
}

export interface ChatTurn {
  role: "user" | "model";
  text: string;
  timestamp: string;
}

export interface ContactSubmission {
  fullName: string;
  email: string;
  phoneNumber: string;
  location: string; // Nigerian state/city
  selectedService: string;
  travelDatePreference?: string;
  additionalDetails: string;
}
