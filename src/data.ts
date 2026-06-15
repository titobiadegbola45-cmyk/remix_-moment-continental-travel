import { TourPackage, ScholarshipItem, StudyAbroadPathway, ReviewItem } from "./types";

// Images imported directly from generated assets or clean Fallback URLs
import travelHeroBanner from "./assets/images/travel_hero_banner_1781099086363.png";
import pilgrimageThumb from "./assets/images/pilgrimage_thumb_1781099105889.png";
import studyAbroadThumb from "./assets/images/study_abroad_thumb_1781099120658.png";

export const assets = {
  heroBanner: travelHeroBanner,
  pilgrimageThumb: pilgrimageThumb,
  studyAbroadThumb: studyAbroadThumb,
  // Other high quality travel scene representations via fallback
  meccaSkyline: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80", // Beautiful Grand Mosque
  jerusalemSkyline: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=800&q=80", // Dome of the rock representation
  classroomGroup: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80", // Students studying
  airportDeparture: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80", // Airplane on runway
};

export const tourPackages: TourPackage[] = [
  {
    id: "umrah-ramadan",
    title: "Ramadan Umrah Blessing Package",
    category: "Umrah",
    duration: "14 Days",
    priceNigerianNaira: "₦4,800,000",
    priceEquivalentUSD: "$3,100",
    description: "Experience the ultimate rewards of spending Ramadan in the Holy lands of Makkah and Madinah. Witness Tarawih and Tahajjud in front of the Kaaba. Meticulously configured for your absolute comfort. Your smile is our concern.",
    departureDate: "March 18, 2027",
    departureLocations: ["Ibadan (Office Group)", "Lagos (LOS)", "Abuja (ABV)"],
    inclusionList: [
      "Saudi Tourist/Umrah Visa & Medical Insurance",
      "Direct Roundtrip Flights from Nigeria",
      "Makkah Hotel near Haram boundary",
      "Madinah Hotel near Bab Al-Salam",
      "Iftar & Sahur buffer catering daily",
      "Spiritual guides and daily mentor support",
      "Ziyarah historical tour guide"
    ],
    featuresList: [
      "Includes holy sites of Jabal Thawr, Mount Arafat, and Jabal al-Nour",
      "Your smile is our concern - 100% satisfaction guarantee"
    ],
    imageUrl: assets.meccaSkyline,
    availabilityLeft: 9
  },
  {
    id: "holy-land-israel",
    title: "Israel Holy Land Spiritual Journey",
    category: "Israel",
    duration: "10 Days",
    priceNigerianNaira: "₦4,150,050",
    priceEquivalentUSD: "$2,680",
    description: "Walk in the footprints of Jesus Christ covering Jerusalem, Bethlehem, Nazareth, the Sea of Galilee, and Mount of Olives. A beautifully organized faith journey with verified scholars and pristine coordination.",
    departureDate: "September 05, 2026",
    departureLocations: ["Ibadan (Office Group)", "Lagos (LOS)", "Abuja (ABV)"],
    inclusionList: [
      "Official Israeli Pilgrimage Visa approvals",
      "Direct high-quality flights",
      "Luxury 4-Star hotels in Jerusalem and Tiberias",
      "Breakfast and Diner buffer daily",
      "Re-dedicate vows in Cana of Galilee",
      "Prayers at the Western Wall",
      "Boat ride on the Sea of Galilee",
      "General Visa Advisory & travel insurance coverage"
    ],
    featuresList: [
      "Special baptism opportunity in the Jordan river",
      "Official Pilgrimage certificate issued on completion"
    ],
    imageUrl: assets.jerusalemSkyline,
    availabilityLeft: 18
  },
  {
    id: "holy-land-jordan",
    title: "Jordan Sacred Baptism & Historical Excursion",
    category: "Jordan",
    duration: "8 Days",
    priceNigerianNaira: "₦3,850,000",
    priceEquivalentUSD: "$2,480",
    description: "Discover the Biblical treasures of Jordan. Walk through Mount Nebo where Moses stood, Bethany Beyond the Jordan (real site of Jesus' baptism), Amman, and Petra. A fully secure, certified excursion with professional care.",
    departureDate: "October 12, 2026",
    departureLocations: ["Ibadan (Office Group)", "Lagos (LOS)"],
    inclusionList: [
      "Jordanian Entry Visa & Special Permissions",
      "Return Flight Ticket from Nigeria",
      "Pristine hotel accommodation in Amman and Dead Sea",
      "Daily breakfast & dinner buffets",
      "Expert local and English/Yoruba/Hausa speaking guides",
      "Floating trip on the Dead Sea",
      "Full Travel Insurance coverage"
    ],
    featuresList: [
      "Guided tour to the ancient city of Petra",
      "Your smile is our concern – expert local on-ground backing"
    ],
    imageUrl: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=800&q=80",
    availabilityLeft: 15
  },
  {
    id: "umrah-budget",
    title: "Standard Comfort Umrah Combo",
    category: "Umrah",
    duration: "10 Days",
    priceNigerianNaira: "₦3,100,050",
    priceEquivalentUSD: "$2,000",
    description: "An affordable yet premium Umrah journey for friends and families. Perfect for any off-season spiritual retreat. Enjoy seamless visa processing, direct flights, and extremely dependable guides who navigate the entire holy boundary.",
    departureDate: "November 10, 2026",
    departureLocations: ["Ibadan (Office Group)", "Lagos (LOS)"],
    inclusionList: [
      "Speedy Visa processing (within 72 hours)",
      "Return Flight Ticket included",
      "Lovely clean hotel with free round-the-clock shuttle",
      "Breakfast daily",
      "Guided rituals and ground transport by high-comfort coasters"
    ],
    featuresList: [
      "Best budget value",
      "Dedicated Whatsapp group for instant assistant updates",
      "Your smile is our concern - 24/7 emergency support"
    ],
    imageUrl: "https://images.unsplash.com/photo-1591604021695-0c69b7c05981?auto=format&fit=crop&w=800&q=80",
    availabilityLeft: 22
  }
];

export const scholarships: ScholarshipItem[] = [
  {
    id: "csc-china",
    name: "Chinese Government Scholarship (CSC) - Master's & PhD",
    country: "China",
    fundingLevel: "Fully Funded",
    degreeType: "All Levels",
    eligibleGPA: "3.5 / 5.0 (2:1 minimum)",
    deadline: "February 30, 2027",
    description: "A highly prestigious scholarship set up by the Chinese Ministry of Education. It covers multiple degrees at top-tier Chinese universities. Ideal for Engineering, IT, Medicine, and Business applicants.",
    perks: [
      "100% Tuition Waiver",
      "Free high-standard university dormitory housing",
      "Monthly living allowance: Master's (3,000 RMB/~₦630k), PhD (3,500 RMB/~₦730k)",
      "Comprehensive medical insurance cover"
    ]
  },
  {
    id: "turkey-burslari",
    name: "Turkiye Burslari Scholarships - Undergraduate & PostGrad",
    country: "Turkey",
    fundingLevel: "Fully Funded",
    degreeType: "All Levels",
    eligibleGPA: "70% for Bachelors, 75% for Masters (3.5/5.0 GPA)",
    deadline: "February 20, 2027",
    description: "The official government scholarship of Turkey. It includes university placement directly combined with the scholarship award, removing the stress of chasing admissions separately.",
    perks: [
      "University department placement",
      "Free 1-year intensive Turkish Language Course",
      "Monthly stipend and full-coverage accommodation",
      "One-way return flight ticket to and from Nigeria"
    ]
  },
  {
    id: "cyprus-discount",
    name: "Cyprus International University Academic Scholarship",
    country: "Cyprus",
    fundingLevel: "75% Scholarship",
    degreeType: "Bachelor's",
    eligibleGPA: "WAEC/NECO with minimum 5 credits (B3 average)",
    deadline: "July 15, 2026",
    description: "An instant scholarship scheme for Nigerian high school leavers aiming to study in Europe/Cyprus. Programs are fully certified, in English, and guarantee straightforward visa issuances.",
    perks: [
      "75% off standard tuition fees across all 4-year programs",
      "Priority status for modern student housing",
      "On-campus student placement jobs",
      "Straightforward transfer programs to UK/EU universities"
    ]
  },
  {
    id: "erasmus-mundus",
    name: "Erasmus Mundus Joint Masters Fellowship",
    country: "European Union",
    fundingLevel: "Fully Funded",
    degreeType: "Master's",
    eligibleGPA: "First Class or Strong Second Class Upper",
    deadline: "January 15, 2027",
    description: "A premier European Union master's package. Scholars study in at least 3 different EU countries across 2 years, graduating with dual or joint European degrees.",
    perks: [
      "Full tuition fees and laboratory costs covered",
      "€1,000 monthly stipend for luxury student living in Europe",
      "Annual travel allowance (€3,000) for cross-border transit",
      "Schengen Student mobility visa included"
    ]
  }
];

export const studyAbroadPathways: StudyAbroadPathway[] = [
  {
    id: "pathway-canada",
    country: "Canada",
    popularUniversities: ["University of Manitoba", "Royal Roads University", "Saskatchewan Polytechnic", "Fanshawe College"],
    intakeSeasons: ["Fall (September)", "Winter (January)", "Spring (May)"],
    visaProcessingDuration: "12 to 16 Weeks",
    averageTuitionNaira: "₦8,500,000 - ₦14,000,000 / year",
    requiredDocuments: [
      "International Passport (with minimum 1-year validity)",
      "University Transcripts & Degree Certificates (for PostGrad)",
      "WAEC or NECO Scratch Card & Result (for Undergrad)",
      "Letter of Intent / Statement of Purpose",
      "Proof of funds (Bank statement of sponsor with substantial balance)",
      "Two academic/professional recommendation letters"
    ],
    highlights: [
      "Eligible for 1 to 3 Year Post-Graduation Work Permit (PGWP)",
      "Excellent pathway toward permanent residency (PR)",
      "Students can work part-time (up to 20-24 hours weekly) during semesters"
    ]
  },
  {
    id: "pathway-uk",
    country: "United Kingdom",
    popularUniversities: ["Coventry University", "University of Hertfordshire", "Teesside University", "University of Bedfordshire"],
    intakeSeasons: ["September Intake", "January Intake"],
    visaProcessingDuration: "3 to 4 Weeks (Super Priority in 24 hrs)",
    averageTuitionNaira: "₦12,000,000 - ₦18,000,000 / year",
    requiredDocuments: [
      "International Passport Booklet",
      "Academic transcript with detailed grade breakdowns",
      "WAEC C6 or higher (satisfies English language requirements for most schools)",
      "CAS Statement (issued after initial tuition deposit of £2k-£4k)",
      "TB test result from designated center in Nigeria",
      "Sponsorship bank statement complying with 28-day rule"
    ],
    highlights: [
      "Includes 2-year Graduate Route visa to work in the UK post-graduation",
      "Super-fast admissions (admissions decision within 5 to 7 days)",
      "One-year Master's programs saving you living costs and study stress"
    ]
  },
  {
    id: "pathway-cyprus",
    country: "North Cyprus (EU Boundary)",
    popularUniversities: ["Eastern Mediterranean University", "Cyprus International University", "Near East University"],
    intakeSeasons: ["Fall (October)", "Spring (February)"],
    visaProcessingDuration: "1 to 2 Weeks (In-house visa processing)",
    averageTuitionNaira: "₦3,200,000 - ₦5,500,000 / year",
    requiredDocuments: [
      "Scanned copy of International Passport bio-page",
      "WAEC / NECO / High School certificate",
      "Passport-sized photograph with white background",
      "Application fee receipt (where applicable)"
    ],
    highlights: [
      "99% Visa success rate for Nigerian students",
      "Extremely affordable tuition fees starting under €2,500 yearly",
      "Beautiful Mediterranean island, low crime, and magnificent climate"
    ]
  },
  {
    id: "pathway-turkey",
    country: "Turkey",
    popularUniversities: ["Uskudar University", "Istanbul Bahcesehir University", "Ankara Bilim University"],
    intakeSeasons: ["Fall (September/October)"],
    visaProcessingDuration: "4 to 6 Weeks",
    averageTuitionNaira: "₦4,000,000 - ₦7,200,000 / year",
    requiredDocuments: [
      "Academic transcripts and high school certificates",
      "Turkish Visa Application Form",
      "Medical fitness certificate from a government hospital in Nigeria",
      "Sponsor's bank guarantees",
      "Acceptance Letter from Turkish University"
    ],
    highlights: [
      "World-class European accredited education standard",
      "Over 60,000 international students from various regions",
      "Affordable cost of living (~$300-$400 monthly total)"
    ]
  }
];

export const reviewsList: ReviewItem[] = [
  {
    id: "rev-1",
    name: "Al-haji Mustapha Adeniyi",
    location: "Bodija, Ibadan",
    avatarSeed: "Mustapha",
    rating: 5,
    servicePurchased: "Jordan & Israel Holy Land Package",
    date: "July 24, 2025",
    text: "Subhanallah! Moment Continental Travels is the true definition of integrity. Our pilgrimage was serene, with incredibly detailed planning. The hotels were close to the holy sites and holy steps. I am planning another trip with my family soon!"
  },
  {
    id: "rev-2",
    name: "Amara Nwachukwu",
    location: "Saskatoon, Canada",
    avatarSeed: "Amara",
    rating: 5,
    servicePurchased: "Advisory & Global Visa Consultancy",
    date: "April 02, 2026",
    text: "After being rejected twice because of poor SOP structures, a close friend recommended Moment Continental Travels. Their counselors modified my Letter of Intent, corrected the financial proofs structure, and double-checked my documents. Under 4 weeks, my student visa was approved! God bless this amazing team."
  },
  {
    id: "rev-3",
    name: "Pastor Joseph Ogunlere",
    location: "Ring Road, Ibadan",
    avatarSeed: "Joseph",
    rating: 5,
    servicePurchased: "Jordan & Israel Christian Tour",
    date: "November 18, 2025",
    text: "Getting baptized in the real waters of the Jordan River was a spiritual high point of my lifetime. The coordination by the Moment Continental Travels team on the Holy Land Pilgrimage was superb. Right from the flight booking to the hotel and Israel guide briefings, everything was top tier. Highly recommended."
  },
  {
    id: "rev-4",
    name: "Fatima Umar",
    location: "Oluyole, Ibadan",
    avatarSeed: "Fatima",
    rating: 4,
    servicePurchased: "Ramadan Umrah Package",
    date: "May 10, 2026",
    text: "Excellent service and deep spiritual guidance. The scholars provided wonderful insights during daily lectures. The hotel in Madinah was perfect and their motto is indeed true: 'your smile is our concern'."
  },
  {
    id: "rev-5",
    name: "Tobi Adebayo",
    location: "Coventry, United Kingdom",
    avatarSeed: "Tobi",
    rating: 5,
    servicePurchased: "Global Education Admission Support",
    date: "September 12, 2025",
    text: "I was extremely confused about the 28-day financial rule for UK visa application. The advisory team at Moment Continental Travels walked me through CAS generation and the visa file setup. Everything went perfectly on the first try. Highly professional group!"
  }
];
