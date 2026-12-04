import { hashPassword } from "./password";
import { ageFromDob } from "./format";

/**
 * Builds the initial database object used the first time the app runs.
 * A realistic spread of Bengali / South Asian matrimonial profiles.
 */

const DEMO_PASSWORD_HASH = hashPassword("demo123");
const ADMIN_PASSWORD_HASH = hashPassword("admin123");

let seq = { users: 0, profiles: 0, interests: 0, shortlists: 0, sessions: 0, preferences: 0 };

function uid() {
  return `u_${String(++seq.users).padStart(3, "0")}`;
}
function pid() {
  return `p_${String(++seq.profiles).padStart(3, "0")}`;
}

function P(o) {
  return {
    status: "approved",
    verified: true,
    premium: false,
    country: "India",
    maritalStatus: "Never married",
    diet: "Non-vegetarian",
    familyType: "Nuclear",
    familyValues: "Moderate",
    familyStatus: "Middle class",
    createdAt: new Date(Date.now() - (30 + seq.profiles) * 86400000).toISOString(),
    ...o,
  };
}

const RAW_PROFILES = [
  // ── Women ──────────────────────────────────────────────────────────────
  {
    name: "Ananya Sen",
    gender: "female",
    seeking: "male",
    dob: "1997-04-18",
    height: 160,
    maritalStatus: "Never married",
    religion: "Hindu",
    community: "Brahmin (Bengali)",
    motherTongue: "Bengali",
    rashi: "Mesha",
    nakshatra: "Ashwini",
    city: "Kolkata",
    state: "West Bengal",
    education: "Post graduate",
    educationDetail: "M.Tech, Jadavpur University",
    occupation: "Software Engineer",
    income: "₹20–35 LPA",
    company: "Infosys",
    diet: "Vegetarian",
    familyType: "Nuclear",
    familyValues: "Moderate",
    familyStatus: "Middle class",
    about:
      "Born and raised in North Kolkata, I love Sunday morning walks along the Hooghly and evening adda over cha. Classical music enthusiast — I learn Rabindrasangeet on the side.",
    expectations:
      "Someone kind, grounded and family-oriented who respects both ambition and downtime. Likes to travel at least once a year.",
    phone: "+91 98300 11224",
    premium: true,
    avatarHue: 348,
  },
  {
    name: "Ishita Ghosh",
    gender: "female",
    seeking: "male",
    dob: "1998-11-02",
    height: 157,
    religion: "Hindu",
    community: "Baidya",
    motherTongue: "Bengali",
    rashi: "Vrishchika",
    nakshatra: "Anuradha",
    city: "Durgapur",
    state: "West Bengal",
    education: "Professional",
    educationDetail: "MBBS, MD (Medicine), NRS Medical College",
    occupation: "Doctor",
    income: "₹10–20 LPA",
    company: "Durgapur Steel Plant Hospital",
    diet: "Non-vegetarian",
    familyType: "Joint",
    familyValues: "Traditional",
    familyStatus: "Middle class",
    about:
      "Resident doctor by profession, painter by heart. My weekends are split between watercolours and my grandmother's kitchen — I make a mean shukto.",
    expectations:
      "A doctor or someone who understands hospital hours would be ideal. Must love big joint families and Sunday picnics.",
    phone: "+91 98300 22417",
    verified: true,
    avatarHue: 18,
  },
  {
    name: "Maitreyi Roy",
    gender: "female",
    seeking: "male",
    dob: "1994-07-25",
    height: 163,
    maritalStatus: "Divorced",
    religion: "Hindu",
    community: "Kayastha",
    motherTongue: "Bengali",
    rashi: "Simha",
    nakshatra: "Magha",
    city: "Kolkata",
    state: "West Bengal",
    education: "Doctorate",
    educationDetail: "PhD, Comparative Literature, Presidency University",
    occupation: "Teacher / Professor",
    income: "₹10–20 LPA",
    company: "St. Xavier's College",
    diet: "Eggetarian",
    familyType: "Nuclear",
    familyValues: "Liberal",
    familyStatus: "Upper middle class",
    about:
      "Professor of literature, single mother of a spirited seven-year-old, and a lifelong member of the coffee-house club. I believe every person deserves a second chapter.",
    expectations:
      "An emotionally mature partner who treats my daughter as his own. Intellectual curiosity matters more to me than a big salary.",
    phone: "+91 98300 33591",
    verified: true,
    avatarHue: 300,
  },
  {
    name: "Priyanka Mukherjee",
    gender: "female",
    seeking: "male",
    dob: "2000-02-14",
    height: 155,
    religion: "Hindu",
    community: "Mahishya",
    motherTongue: "Bengali",
    rashi: "Kumbha",
    nakshatra: "Shatabhisha",
    city: "Howrah",
    state: "West Bengal",
    education: "Graduate",
    educationDetail: "B.Com, Howrah Vivekananda Institution",
    occupation: "Banking / Finance",
    income: "₹5–10 LPA",
    company: "State Bank of India",
    diet: "Non-vegetarian",
    familyType: "Joint",
    familyValues: "Traditional",
    familyStatus: "Middle class",
    about:
      "Probationary officer at SBI, trained Bharatanatyam dancer, and the unofficial event planner of every family wedding. I keep my own savings and my mother's recipes in equal order.",
    expectations:
      "Honest, hardworking and close to his parents. Someone who will dance badly at my cousin's wedding with me.",
    phone: "+91 98300 44812",
    avatarHue: 268,
  },
  {
    name: "Nandini Pal",
    gender: "female",
    seeking: "male",
    dob: "1996-09-30",
    height: 159,
    religion: "Hindu",
    community: "Baidya",
    motherTongue: "Bengali",
    rashi: "Kanya",
    nakshatra: "Hasta",
    city: "Siliguri",
    state: "West Bengal",
    education: "Post graduate",
    educationDetail: "MA, English, North Bengal University",
    occupation: "Teacher / Professor",
    income: "₹5–10 LPA",
    company: "Siliguri High School",
    diet: "Vegetarian",
    familyType: "Nuclear",
    familyValues: "Moderate",
    familyStatus: "Middle class",
    about:
      "From the foothills of Kanchenjunga — I teach English literature and grow tomatoes on my terrace. Tea, thunderstorms and Tagore are my three great loves.",
    expectations:
      "Someone patient and warm, ideally based in North Bengal or Kolkata, who wants a calm home and loud laughter.",
    phone: "+91 98300 55173",
    avatarHue: 145,
  },
  {
    name: "Sohini Dutta",
    gender: "female",
    seeking: "male",
    dob: "1999-06-08",
    height: 161,
    religion: "Hindu",
    community: "Brahmin (Bengali)",
    motherTongue: "Bengali",
    rashi: "Mithuna",
    nakshatra: "Mrigashira",
    city: "Guwahati",
    state: "Assam",
    education: "Post graduate",
    educationDetail: "M.Des, NID Ahmedabad",
    occupation: "Designer / Creative",
    income: "₹10–20 LPA",
    company: "Freelance",
    diet: "Non-vegetarian",
    familyType: "Nuclear",
    familyValues: "Liberal",
    familyStatus: "Middle class",
    about:
      "A Bangal by birth and a wanderer by choice — I have lived in five cities and designed for three startups. My sketchbook travels everywhere with me.",
    expectations:
      "A creative, open-minded partner who is comfortable with relocation and with me working independently.",
    phone: "+91 98300 66284",
    verified: true,
    avatarHue: 42,
  },
  {
    name: "Nabila Ahmed",
    gender: "female",
    seeking: "male",
    dob: "1998-12-21",
    height: 158,
    religion: "Muslim",
    community: "Muslim",
    motherTongue: "Bengali",
    city: "Kolkata",
    state: "West Bengal",
    education: "Professional",
    educationDetail: "BA LLB,NUJS Kolkata",
    occupation: "Lawyer",
    income: "₹10–20 LPA",
    company: "Calcutta High Court",
    diet: "Halal",
    familyType: "Nuclear",
    familyValues: "Moderate",
    familyStatus: "Upper middle class",
    about:
      "Litigator at the Calcutta High Court. I argue for a living but concede every argument to my nani's biryani. Passionate about legal aid work for women.",
    expectations:
      "A practicing Muslim, educated and respectful of both faith and career. Kind to animals is non-negotiable — we have three cats.",
    phone: "+91 98300 77395",
    verified: true,
    avatarHue: 210,
  },
  {
    name: "Rituparna Bose",
    gender: "female",
    seeking: "male",
    dob: "1992-05-05",
    height: 165,
    maritalStatus: "Divorced",
    religion: "Hindu",
    community: "Kayastha",
    motherTongue: "Bengali",
    rashi: "Vrishabha",
    nakshatra: "Rohini",
    city: "Delhi",
    state: "Delhi",
    education: "Professional",
    educationDetail: "MBA, IIM Calcutta",
    occupation: "Corporate Executive",
    income: "₹35 LPA+",
    company: "Flipkart",
    diet: "Non-vegetarian",
    familyType: "Nuclear",
    familyValues: "Liberal",
    familyStatus: "Affluent",
    about:
      "Product leader in Delhi, weekend marathoner, and a Bengali who still insists on fish curry twice a week. Divorced and completely at peace with the journey.",
    expectations:
      "An equal partner — ambitious yet kind. I am open to divorcees and to relocating within India for the right person.",
    phone: "+91 98300 88461",
    premium: true,
    verified: true,
    avatarHue: 330,
  },
  {
    name: "Tanushree Chatterjee",
    gender: "female",
    seeking: "male",
    dob: "2001-08-12",
    height: 156,
    religion: "Hindu",
    community: "Sadgop",
    motherTongue: "Bengali",
    rashi: "Simha",
    nakshatra: "Purva Phalguni",
    city: "Krishnanagar",
    state: "West Bengal",
    education: "Post graduate",
    educationDetail: "M.Tech (running), NIT Durgapur",
    occupation: "Student",
    income: "Not disclosed",
    diet: "Vegetarian",
    familyType: "Joint",
    familyValues: "Traditional",
    familyStatus: "Middle class",
    about:
      "Final-year M.Tech student from Nadia district. I rank in my class, sing at every college function, and make excellent luchi on demand.",
    expectations:
      "A family that values education, and a groom who is patient while I finish my degree. Age 24–30 preferred.",
    phone: "+91 98300 99526",
    avatarHue: 175,
  },
  {
    name: "Farhana Rahman",
    gender: "female",
    seeking: "male",
    dob: "1997-03-03",
    height: 162,
    religion: "Muslim",
    community: "Muslim",
    motherTongue: "Bengali",
    city: "Chittagong",
    state: "Chittagong Division",
    country: "Bangladesh",
    education: "Professional",
    educationDetail: "MBBS, Chittagong Medical College",
    occupation: "Doctor",
    income: "Not disclosed",
    company: "Evercare Hospital",
    diet: "Halal",
    familyType: "Joint",
    familyValues: "Traditional",
    familyStatus: "Middle class",
    about:
      "Paediatrician in Chittagong, volunteer at a rural clinic every Eid. I read two novels a week and my mother says I laugh too loudly — she is correct.",
    expectations:
      "A caring, practicing Muslim professional. Family must be okay with me continuing to work after marriage.",
    phone: "+880 1711 223344",
    verified: true,
    avatarHue: 120,
  },

  // ── Men ────────────────────────────────────────────────────────────────
  {
    name: "Arjun Banerjee",
    gender: "male",
    seeking: "female",
    dob: "1995-10-09",
    height: 176,
    religion: "Hindu",
    community: "Brahmin (Bengali)",
    motherTongue: "Bengali",
    rashi: "Tula",
    nakshatra: "Swati",
    city: "Bengaluru",
    state: "Karnataka",
    education: "Post graduate",
    educationDetail: "M.Tech, IIT Kharagpur",
    occupation: "Software Engineer",
    income: "₹35 LPA+",
    company: "Google",
    diet: "Non-vegetarian",
    familyType: "Nuclear",
    familyValues: "Moderate",
    familyStatus: "Upper middle class",
    about:
      "Senior engineer at Google, born in Kolkata, now a Bengaluru transplant. I cook a proper Bengali kitchen in a tiny apartment — begun jhol is my specialty.",
    expectations:
      "An educated, independent partner who is close to her family but not bound by every convention. Loves food, travel and long conversations.",
    phone: "+91 98300 10101",
    premium: true,
    verified: true,
    avatarHue: 225,
  },
  {
    name: "Dev Sarkar",
    gender: "male",
    seeking: "female",
    dob: "1993-12-28",
    height: 172,
    religion: "Hindu",
    community: "Kayastha",
    motherTongue: "Bengali",
    rashi: "Makara",
    nakshatra: "Uttara Ashadha",
    city: "Kolkata",
    state: "West Bengal",
    education: "Post graduate",
    educationDetail: "MA, Political Science; WBCS (West Bengal Civil Service)",
    occupation: "Government Service",
    income: "₹10–20 LPA",
    company: "Government of West Bengal",
    diet: "Non-vegetarian",
    familyType: "Joint",
    familyValues: "Traditional",
    familyStatus: "Middle class",
    about:
      "WBCS officer posted in Bardhaman. Cricket on weekends, my mother's ilish on Sundays, and a well-thumbed copy of Byomkesh in my bag.",
    expectations:
      "A homely, educated girl from a respectable family who values tradition — ideally someone working in West Bengal.",
    phone: "+91 98300 21212",
    verified: true,
    avatarHue: 8,
  },
  {
    name: "Tanmoy Das",
    gender: "male",
    seeking: "female",
    dob: "1996-01-16",
    height: 170,
    religion: "Hindu",
    community: "Mahishya",
    motherTongue: "Bengali",
    rashi: "Makara",
    nakshatra: "Shravana",
    city: "Barasat",
    state: "West Bengal",
    education: "Graduate",
    educationDetail: "B.E., Civil Engineering, MAKAUT",
    occupation: "Engineer",
    income: "₹10–20 LPA",
    company: "Larsen & Toubro",
    diet: "Non-vegetarian",
    familyType: "Joint",
    familyValues: "Moderate",
    familyStatus: "Middle class",
    about:
      "Civil engineer on metro projects across Bengal. I play football for a local club every winter and fix motorcycles for fun.",
    expectations:
      "Someone cheerful who can handle a busy schedule and loves cricket. Family-oriented, with a good sense of humour.",
    phone: "+91 98300 32323",
    avatarHue: 95,
  },
  {
    name: "Ayan Sanyal",
    gender: "male",
    seeking: "female",
    dob: "1998-07-07",
    height: 174,
    religion: "Hindu",
    community: "Kayastha",
    motherTongue: "Bengali",
    rashi: "Karka",
    nakshatra: "Pushya",
    city: "Pune",
    state: "Maharashtra",
    education: "Post graduate",
    educationDetail: "MS, Data Science, Carnegie Mellon",
    occupation: "Researcher",
    income: "₹35 LPA+",
    company: "Zomato",
    diet: "Eggetarian",
    familyType: "Nuclear",
    familyValues: "Liberal",
    familyStatus: "Upper middle class",
    about:
      "Data scientist in Pune, Calcutta boy at heart. I build machine learning models by day and attempt gourmet Bengali fusion by night.",
    expectations:
      "A partner with her own goals and a kind heart. I am open to anyone from Bengal or beyond — ambition is attractive.",
    phone: "+91 98300 43434",
    verified: true,
    avatarHue: 255,
  },
  {
    name: "Sagnik Chatterjee",
    gender: "male",
    seeking: "female",
    dob: "1994-04-22",
    height: 171,
    religion: "Hindu",
    community: "Brahmin (Bengali)",
    motherTongue: "Bengali",
    rashi: "Vrishabha",
    nakshatra: "Krittika",
    city: "Dubai",
    state: "Dubai",
    country: "UAE",
    education: "Professional",
    educationDetail: "CA, ICWAI",
    occupation: "Banking / Finance",
    income: "$100k+",
    company: "Emirates NBD",
    diet: "Non-vegetarian",
    familyType: "Nuclear",
    familyValues: "Moderate",
    familyStatus: "Affluent",
    about:
      "Chartered accountant in Dubai for eight years, sending money home and flying home every Durga Puja. Patient, practical, and an unrepentant football fanatic.",
    expectations:
      "Someone willing to settle in Dubai or Kolkata. I value simplicity, honesty and a close relationship with both families.",
    phone: "+971 50 123 4567",
    premium: true,
    verified: true,
    avatarHue: 30,
  },
  {
    name: "Farhan Rahman",
    gender: "male",
    seeking: "female",
    dob: "1995-08-19",
    height: 173,
    religion: "Muslim",
    community: "Muslim",
    motherTongue: "Bengali",
    city: "Kolkata",
    state: "West Bengal",
    education: "Graduate",
    educationDetail: "BBA, St. Xavier's College Kolkata",
    occupation: "Business Owner",
    income: "₹20–35 LPA",
    company: "Rahman Textiles",
    diet: "Halal",
    familyType: "Joint",
    familyValues: "Traditional",
    familyStatus: "Affluent",
    about:
      "Second-generation textile businessman in Burrabazar. We run a family firm of forty years; I run its e-commerce wing. Reciter of Iqbal at family mehfils.",
    expectations:
      "A practicing Muslim girl from a good family, educated and devout, ready to join a large joint household.",
    phone: "+91 98300 54545",
    verified: true,
    avatarHue: 160,
  },
  {
    name: "Rahul Dey",
    gender: "male",
    seeking: "female",
    dob: "1991-11-11",
    height: 178,
    maritalStatus: "Divorced",
    religion: "Hindu",
    community: "Baidya",
    motherTongue: "Bengali",
    rashi: "Vrishchika",
    nakshatra: "Jyeshtha",
    city: "Delhi",
    state: "Delhi",
    education: "Professional",
    educationDetail: "LLB, Faculty of Law, Delhi University",
    occupation: "Lawyer",
    income: "₹20–35 LPA",
    company: "Independent Practice, Supreme Court",
    diet: "Non-vegetarian",
    familyType: "Nuclear",
    familyValues: "Liberal",
    familyStatus: "Upper middle class",
    about:
      "Supreme Court advocate, divorced in 2022, and finally ready for a fresh start. I run every morning near India Gate and read constitutional history for pleasure.",
    expectations:
      "An independent woman who knows her mind. Divorcees warmly welcome — I care about character, not paperwork.",
    phone: "+91 98300 65656",
    verified: true,
    avatarHue: 195,
  },
  {
    name: "Soumyajit Ghosh",
    gender: "male",
    seeking: "female",
    dob: "1999-09-14",
    height: 169,
    religion: "Hindu",
    community: "Baidya",
    motherTongue: "Bengali",
    rashi: "Kanya",
    nakshatra: "Uttara Phalguni",
    city: "Kolkata",
    state: "West Bengal",
    education: "Professional",
    educationDetail: "MBBS (intern), Medical College Kolkata",
    occupation: "Doctor",
    income: "₹5–10 LPA",
    company: "Medical College Kolkata",
    diet: "Non-vegetarian",
    familyType: "Joint",
    familyValues: "Traditional",
    familyStatus: "Middle class",
    about:
      "Intern at Medical College — sleep-deprived but endlessly optimistic. Third-generation doctor in the family. I play the tabla badly and the guitar worse.",
    expectations:
      "Someone supportive of the medical lifestyle, ideally also in healthcare. My mother will adore whoever adores her cooking.",
    phone: "+91 98300 76767",
    avatarHue: 285,
  },
  {
    name: "Imran Sheikh",
    gender: "male",
    seeking: "female",
    dob: "1996-05-27",
    height: 175,
    religion: "Muslim",
    community: "Muslim",
    motherTongue: "Bengali",
    city: "Sylhet",
    state: "Sylhet Division",
    country: "Bangladesh",
    education: "Post graduate",
    educationDetail: "MBA, IBA Dhaka",
    occupation: "Banking / Finance",
    income: "Not disclosed",
    company: "BRAC Bank",
    diet: "Halal",
    familyType: "Nuclear",
    familyValues: "Moderate",
    familyStatus: "Middle class",
    about:
      "Branch manager in Sylhet, amateur photographer, and the proud owner of too many cameras. I pray five times a day and cook fish so well guests stay for seconds.",
    expectations:
      "A graduate, practicing Muslim woman who values honesty above all. Career support both ways is important to me.",
    phone: "+880 1811 556677",
    verified: true,
    avatarHue: 55,
  },
];

/** Plausible partner preferences so seeded profiles participate in matching. */
function makePrefs(p) {
  const age = ageFromDob(p.dob) ?? 28;
  const female = p.gender === "female";
  return {
    ageMin: female ? Math.max(24, age - 4) : Math.max(22, age - 5),
    ageMax: female ? age + 8 : age + 7,
    heightMin: female ? 163 : 150,
    heightMax: female ? 188 : 178,
    religions: p.religion ? [p.religion] : [],
    communities: [],
    cities: [],
    educationLevels: ["Graduate", "Post graduate", "Professional", "Doctorate"],
    diets: [],
    maritalStatuses:
      p.maritalStatus === "Never married"
        ? ["Never married"]
        : ["Never married", "Divorced", "Widowed"],
    seeking: p.seeking || (female ? "male" : "female"),
  };
}

export function buildSeed() {
  seq = { users: 0, profiles: 0, interests: 0, shortlists: 0, sessions: 0, preferences: 0 };

  const users = [
    {
      id: uid(),
      email: "admin@rupkotha.com",
      passwordHash: ADMIN_PASSWORD_HASH,
      role: "admin",
      profileId: null,
      active: true,
      createdAt: new Date(Date.now() - 120 * 86400000).toISOString(),
    },
    {
      id: uid(),
      email: "priyanka@example.com",
      passwordHash: DEMO_PASSWORD_HASH,
      role: "user",
      profileId: null, // patched below
      active: true,
      createdAt: new Date(Date.now() - 60 * 86400000).toISOString(),
    },
    {
      id: uid(),
      email: "arjun@example.com",
      passwordHash: DEMO_PASSWORD_HASH,
      role: "user",
      profileId: null,
      active: true,
      createdAt: new Date(Date.now() - 55 * 86400000).toISOString(),
    },
  ];

  const profiles = [];
  const emailTaken = new Set(users.map((u) => u.email));

  RAW_PROFILES.forEach((raw, i) => {
    const id = pid();
    const base = raw.name.toLowerCase().replace(/[^a-z ]/g, "").split(" ");
    let email = `${base[0]}.${base[base.length - 1]}@example.com`;
    let n = 2;
    while (emailTaken.has(email)) email = `${base[0]}.${base[base.length - 1]}${n++}@example.com`;
    emailTaken.add(email);

    const user = {
      id: uid(),
      email,
      passwordHash: DEMO_PASSWORD_HASH,
      role: "user",
      profileId: id,
      active: true,
      createdAt: new Date(Date.now() - (90 - i) * 86400000).toISOString(),
    };

    profiles.push(P({ id, userId: user.id, email, ...raw }));
    users.push(user);
  });

  // Point the two demo logins at their real profiles
  function linkDemo(loginEmail, profileName) {
    const p = profiles.find((pr) => pr.name === profileName);
    const u = users.find((us) => us.email === loginEmail);
    if (p && u) {
      u.profileId = p.id;
      p.userId = u.id;
    }
  }
  linkDemo("priyanka@example.com", "Priyanka Mukherjee");
  linkDemo("arjun@example.com", "Arjun Banerjee");

  // A profile still waiting for admin approval (shows the moderation queue)
  const pendingId = pid();
  const pendingUser = {
    id: uid(),
    email: "ritwik.mondal@example.com",
    passwordHash: DEMO_PASSWORD_HASH,
    role: "user",
    profileId: pendingId,
    active: true,
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
  };
  profiles.push(
    P({
      id: pendingId,
      userId: pendingUser.id,
      email: pendingUser.email,
      name: "Ritwik Mondal",
      gender: "male",
      seeking: "female",
      dob: "1997-02-09",
      height: 171,
      religion: "Hindu",
      community: "Namasudra",
      motherTongue: "Bengali",
      city: "Berhampore",
      state: "West Bengal",
      education: "Graduate",
      educationDetail: "B.Sc, Murshidabad College",
      occupation: "Government Service",
      income: "₹5–10 LPA",
      company: "Postal Department",
      diet: "Non-vegetarian",
      about:
        "Postal officer in Murshidabad, village cricket captain, and a very patient man. Looking for a simple, God-fearing life partner.",
      expectations:
        "A homely girl from a good family who values simplicity and faith.",
      phone: "+91 98300 87878",
      status: "pending",
      verified: false,
      createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    })
  );
  users.push(pendingUser);

  // ── Demo interactions ─────────────────────────────────────────────────
  const byName = (n) => profiles.find((p) => p.name === n);

  const interests = [
    {
      id: `i_${String(++seq.interests).padStart(3, "0")}`,
      fromProfileId: byName("Ananya Sen").id,
      toProfileId: byName("Arjun Banerjee").id,
      message:
        "Hi Arjun! Loved your profile — fellow KGP-ian here. Would be glad to talk.",
      status: "pending",
      createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
      respondedAt: null,
    },
    {
      id: `i_${String(++seq.interests).padStart(3, "0")}`,
      fromProfileId: byName("Arjun Banerjee").id,
      toProfileId: byName("Maitreyi Roy").id,
      message:
        "Hello Maitreyi, your profile resonated with me deeply. I'd love to know you more.",
      status: "pending",
      createdAt: new Date(Date.now() - 5 * 86400000).toISOString(),
      respondedAt: null,
    },
    {
      id: `i_${String(++seq.interests).padStart(3, "0")}`,
      fromProfileId: byName("Nandini Pal").id,
      toProfileId: byName("Dev Sarkar").id,
      message: "Namaskar! Your WBCS journey is inspiring. Shall we talk?",
      status: "accepted",
      createdAt: new Date(Date.now() - 9 * 86400000).toISOString(),
      respondedAt: new Date(Date.now() - 8 * 86400000).toISOString(),
    },
    {
      id: `i_${String(++seq.interests).padStart(3, "0")}`,
      fromProfileId: byName("Priyanka Mukherjee").id,
      toProfileId: byName("Ayan Sanyal").id,
      message: "Hi Ayan! Data science + Bengali fusion cooking sounds perfect :)",
      status: "declined",
      createdAt: new Date(Date.now() - 14 * 86400000).toISOString(),
      respondedAt: new Date(Date.now() - 13 * 86400000).toISOString(),
    },
  ];

  const shortlists = [
    {
      id: `s_${String(++seq.shortlists).padStart(3, "0")}`,
      profileId: byName("Arjun Banerjee").id,
      targetProfileId: byName("Ishita Ghosh").id,
      createdAt: new Date(Date.now() - 6 * 86400000).toISOString(),
    },
    {
      id: `s_${String(++seq.shortlists).padStart(3, "0")}`,
      profileId: byName("Arjun Banerjee").id,
      targetProfileId: byName("Rituparna Bose").id,
      createdAt: new Date(Date.now() - 4 * 86400000).toISOString(),
    },
    {
      id: `s_${String(++seq.shortlists).padStart(3, "0")}`,
      profileId: byName("Priyanka Mukherjee").id,
      targetProfileId: byName("Dev Sarkar").id,
      createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
    },
  ];

  // Demo report so the admin moderation console has one out of the box
  const reports = [
    {
      id: "r_001",
      reporterProfileId: byName("Priyanka Mukherjee").id,
      profileId: byName("Ritwik Mondal").id,
      reason: "Fake or duplicate profile",
      details:
        "The submitted Aadhaar details don't seem to match the stated name — please verify.",
      status: "open",
      createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
      resolvedAt: null,
    },
  ];

  // Every seeded profile gets partner preferences (drives /matches & scoring)
  for (const p of profiles) {
    if (!p.partnerPrefs) p.partnerPrefs = makePrefs(p);
  }

  return {
    users,
    profiles,
    interests,
    shortlists,
    reports,
    sessions: [],
    seq: { ...seq, reports: 1 },
  };
}
