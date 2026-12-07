/** Static option lists for the Rupkotha Weddings forms & filters. */

export const GENDERS = [
  { value: "female", label: "Female" },
  { value: "male", label: "Male" },
];

export const SEEKING_OPTIONS = [
  { value: "male", label: "Groom" },
  { value: "female", label: "Bride" },
  { value: "both", label: "Both" },
];

export const MARITAL_STATUSES = [
  "Never married",
  "Divorced",
  "Widowed",
];

export const RELIGIONS = [
  "Hindu",
  "Muslim",
  "Christian",
  "Sikh",
  "Buddhist",
  "Jain",
  "Other",
];

/** Bengali-centric communities with a few universal options. */
export const COMMUNITIES = [
  "Brahmin (Bengali)",
  "Kayastha",
  "Baidya",
  "Mahishya",
  "Namasudra",
  "Sadgop",
  "Ghoti",
  "Bangal",
  "Muslim",
  "Christian",
  "Sikh",
  "Others",
  "Prefer not to say",
];

export const MOTHER_TONGUES = [
  "Bengali",
  "Hindi",
  "Urdu",
  "Maithili",
  "Odia",
  "Assamese",
  "Nepali",
  "English",
];

export const CITIES = [
  "Kolkata",
  "Howrah",
  "Siliguri",
  "Durgapur",
  "Asansol",
  "Barasat",
  "Malda",
  "Krishnanagar",
  "Bardhaman",
  "Shantipur",
  "Ranaghat",
  "Raniganj",
  "Berhampore",
  "Darjeeling",
  "Kharagpur",
  "Midnapore",
  "Cooch Behar",
  "Bankura",
  "Purulia",
  "Dhaka",
  "Chittagong",
  "Sylhet",
  "Delhi",
  "Mumbai",
  "Bengaluru",
  "Hyderabad",
  "Chennai",
  "Pune",
  "Guwahati",
  "Patna",
  "Ranchi",
  "Agartala",
  "New York",
  "London",
  "Dubai",
  "Toronto",
  "Singapore",
  "Sydney",
];

export const STATES = [
  "West Bengal",
  "Delhi",
  "Maharashtra",
  "Karnataka",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "Gujarat",
  "Bihar",
  "Jharkhand",
  "Assam",
  "Tripura",
  "Odisha",
  "Kerala",
  "Rajasthan",
  "Punjab",
  "Haryana",
  "Madhya Pradesh",
  "Rajshahi Division",
  "Dhaka Division",
  "Chittagong Division",
  "Sylhet Division",
  "California",
  "New York State",
  "Texas",
  "Ontario",
  "Queensland",
  "New South Wales",
];

export const COUNTRIES = [
  "India",
  "Bangladesh",
  "United States",
  "United Kingdom",
  "UAE",
  "Canada",
  "Australia",
  "Singapore",
];

export const EDUCATION_LEVELS = [
  "Below graduate",
  "Graduate",
  "Post graduate",
  "Doctorate",
  "Professional",
];

export const OCCUPATIONS = [
  "Software Engineer",
  "Doctor",
  "Teacher / Professor",
  "Government Service",
  "Private Employee",
  "Pharmacist",
  "Banking / Finance",
  "Engineer",
  "Lawyer",
  "Business Owner",
  "Designer / Creative",
  "Researcher",
  "Corporate Executive",
  "Student",
  "Homemaker",
  "Other",
];

export const INCOMES = [
  "Not disclosed",
  "₹5–10 LPA",
  "₹10–20 LPA",
  "₹20–35 LPA",
  "₹35 LPA+",
  "$60k–100k",
  "$100k+",
];

export const DIETS = [
  "Non-vegetarian",
  "Vegetarian",
  "Eggetarian",
  "Vegan",
];

export const FAMILY_TYPES = ["Nuclear", "Joint"];

export const FAMILY_VALUES = ["Traditional", "Moderate", "Liberal"];

export const FAMILY_STATUS = [
  "Middle class",
  "Upper middle class",
  "Affluent",
  "Working class",
];

export const RASHIS = [
  "Mesha",
  "Vrishabha",
  "Mithuna",
  "Karka",
  "Simha",
  "Kanya",
  "Tula",
  "Vrishchika",
  "Dhanu",
  "Makara",
  "Kumbha",
  "Meena",
];

export const NAKSHATRAS = [
  "Ashwini",
  "Bharani",
  "Krittika",
  "Rohini",
  "Mrigashira",
  "Ardra",
  "Punarvasu",
  "Pushya",
  "Ashlesha",
  "Magha",
  "Purva Phalguni",
  "Uttara Phalguni",
  "Hasta",
  "Chitra",
  "Swati",
  "Vishakha",
  "Anuradha",
  "Jyeshtha",
  "Mula",
  "Purva Ashadha",
  "Uttara Ashadha",
  "Shravana",
  "Dhanishta",
  "Shatabhisha",
  "Purva Bhadrapada",
  "Uttara Bhadrapada",
  "Revati",
];

// A short, practical list — long cm-by-cm dropdowns are hard to scan.
export const COMMON_HEIGHTS_CM = [150, 155, 160, 165, 170, 175, 180, 185, 190];

/** Concise height options for <select>, labelled in feet/inches. */
export function heightOptions(minCm = 150, maxCm = 190) {
  return COMMON_HEIGHTS_CM.filter((cm) => cm >= minCm && cm <= maxCm).map((cm) => {
    const totalIn = Math.round(cm / 2.54);
    const ft = Math.floor(totalIn / 12);
    const inch = totalIn % 12;
    return { value: cm, label: `${ft}' ${inch}"` };
  });
}
