import { cookies } from "next/headers";

export const LOCALE_COOKIE = "rupkotha_lang";
export const LOCALES = ["en", "bn"];

export function isSupported(lang) {
  return LOCALES.includes(lang);
}

/**
 * UI dictionaries. User-generated content (profile bios, messages)
 * always stays in the language its author wrote it.
 */
const en = {
  nav: {
    browse: "Browse",
    matches: "Matches",
    interests: "Interests",
    dashboard: "Dashboard",
    admin: "Admin",
    login: "Log in",
    register: "Register Free",
    editProfile: "Edit Profile",
    newProfile: "New Profile",
    signOut: "Sign out",
    menu: "Toggle menu",
  },
  hero: {
    kicker: "🪷 Trusted Bengali Matrimony",
    titleLead: "Where every love story begins as a",
    titleWord: "রূপকথা",
    titleTail: "",
    sub: "Rupkotha Weddings brings together verified Bengali & South Asian profiles — with real compatibility, respectful privacy, and the warmth of a community that understands your values.",
    cta1: "Create your profile — Free",
    cta2: "Browse profiles",
    asBride: "I'm a Bride — see Grooms",
    asGroom: "I'm a Groom — see Brides",
    stats: [
      ["12,500+", "Real profiles"],
      ["8,400+", "Matches made"],
      ["96%", "Family approved"],
    ],
    card1: "3 new interests",
    card1sub: "Waiting for your response",
    matchLabel: "92% match",
  },
  how: {
    kicker: "The journey",
    title: "Three steps to your forever",
    steps: [
      {
        title: "Create your রূপকথা",
        body: "Tell us about yourself in a guided profile — education, family, values and what you seek in a life partner.",
      },
      {
        title: "Discover thoughtful matches",
        body: "Our compatibility scoring weighs faith, community, age, lifestyle and preferences to surface profiles that truly fit.",
      },
      {
        title: "Connect with dignity",
        body: "Send a respectful interest with a personal message. Contact details are revealed only when interest is accepted.",
      },
    ],
  },
  features: {
    kicker: "Why Rupkotha",
    title: "Matrimony, the way it should feel",
    items: [
      ["🛡️", "Human-moderated", "Every profile is reviewed by our team before it appears in search. No bots, no ghosts."],
      ["🔒", "Privacy by default", "Phone numbers and email stay hidden until you accept an interest. You are always in control."],
      ["🪷", "Bengali at heart", "Community, rashi & nakshatra, and a design that feels like home."],
      ["✨", "Compatibility scoring", "See a real compatibility percentage with reasons — not just a photo and a prayer."],
      ["🏠", "Family friendly", "Built for the whole family to browse together — clear details, respectful tone, no clutter."],
      ["💛", "Free to start", "Register, build your profile and send interests for free. Premium only adds visibility."],
    ],
  },
  stories: {
    kicker: "Success stories",
    title: "Their রূপকথা came true",
  },
  cta: {
    title: "Your story deserves a beautiful beginning",
    sub: "Join thousands of Bengali families who found love the respectful way. Registration takes two minutes — and it's free.",
    primary: "Register free today",
    secondary: "I already have an account",
  },
  footer: {
    tagline:
      "A trusted matchmaking home for Bengali & South Asian families — where every love story begins as a রূপকথা.",
    locations: "Kolkata · Dhaka · Siliguri · Everywhere Bengalis bloom",
    explore: "Explore",
    members: "Members",
    safety: "Safety first",
    safetyItems: [
      "Profiles moderated by humans",
      "Contact details stay private",
      "Report suspicious accounts",
      "We never sell your data",
    ],
    browse: "Browse profiles",
    register: "Register free",
    login: "Log in",
    createProfile: "Create profile",
    joinFree: "Join free",
    rights: "Made with love, lots of চা & one too many মিষ্টি.",
    premium: "Premium",
  },
  auth: {
    welcomeBack: "Welcome back",
    loginTitle: "Log in to Rupkotha",
    email: "Email address",
    password: "Password",
    loginBtn: "Log in",
    loggingIn: "Logging in…",
    noAccount: "New here?",
    createAccount: "Create your free profile",
    demo: "Demo accounts",
    demoAdmin: "Admin",
    demoBride: "Bride demo",
    demoGroom: "Groom demo",
    regKicker: "Free forever",
    regTitle: "Start your রূপকথা",
    regSub: "Create an account, then build your matrimonial profile in a few guided steps.",
    fullName: "Full name",
    confirmPassword: "Confirm",
    registerBtn: "Register & build my profile",
    registering: "Creating account…",
    terms: "By registering you agree to keep conversations respectful. Profiles are reviewed before going live.",
    haveAccount: "Already a member?",
    loginLink: "Log in",
  },
  common: {
    view: "View",
    shortlist: "Shortlist",
    saved: "Saved",
    sendInterest: "Send Interest",
    sending: "Sending…",
    loginToConnect: "Log in to connect",
    editProfile: "Edit your profile",
    premium: "Premium",
    verified: "Verified",
    you: "You",
    filters: "Filters",
    reset: "Reset",
    results: "results",
    result: "result",
  },
  browse: {
    kicker: "Find your someone",
    title: "Browse profiles",
    chooserKicker: "Step one · tell us who you are",
    chooserSub: "We'll show you profiles of the opposite gender — just like tradition intends.",
    bride: "I'm a Bride",
    groom: "I'm a Groom",
    brideSub: "Show me grooms",
    groomSub: "Show me brides",
    showing: "Currently showing",
    brides: "brides",
    grooms: "grooms",
    countOne: "verified profile matches your search",
    countMany: "verified profiles match your search",
    filtered: " · filters applied",
    joinCta: "Join free to connect",
    emptyTitle: "No profiles match these filters",
    emptyBody:
      "Try widening the age range or removing a filter or two — your রূপকথা may be one click away.",
    clear: "Clear all filters",
  },
};

const bn = {
  nav: {
    browse: "ব্রাউজ",
    matches: "ম্যাচ",
    interests: "ইন্টারেস্ট",
    dashboard: "ড্যাশবোর্ড",
    admin: "অ্যাডমিন",
    login: "লগ ইন",
    register: "ফ্রি রেজিস্টার",
    editProfile: "প্রোফাইল সম্পাদনা",
    newProfile: "নতুন প্রোফাইল",
    signOut: "সাইন আউট",
    menu: "মেনু",
  },
  hero: {
    kicker: "🪷 বিশ্বস্ত বাঙালি ম্যাচমেকিং",
    titleLead: "যেখানে প্রতিটি প্রেমের গল্প শুরু হয় একটি",
    titleWord: "রূপকথা",
    titleTail: "দিয়ে",
    sub: "রূপকথা উেডিংস বাঙালি ও দক্ষিণ এশীয় প্রমাণিত প্রোফাইল একত্র করে — প্রকৃত মিল, সম্মানজনক গোপনীয়তা, এবং এমন একটি উষ্ণতা যা আপনার মূল্যবোধকে বোঝে।",
    cta1: "প্রোফাইল তৈরি করুন — ফ্রি",
    cta2: "প্রোফাইল দেখুন",
    asBride: "আমি বায়া — বর দেখুন",
    asGroom: "আমি বর — বায়া দেখুন",
    stats: [
      ["12,500+", "প্রকৃত প্রোফাইল"],
      ["8,400+", "ম্যাচ হয়েছে"],
      ["96%", "পরিবার অনুমোদিত"],
    ],
    card1: "৩টি নতুন ইন্টারেস্ট",
    card1sub: "আপনার উত্তর অপেক্ষায়",
    matchLabel: "৯২% ম্যাচ",
  },
  how: {
    kicker: "যাত্রা",
    title: "চিরকালের জন্য তিন ধাপ",
    steps: [
      {
        title: "আপনার রূপকথা তৈরি করুন",
        body: "নিজের সম্পর্কে বলুন — শিক্ষা, পরিবার, মূল্যবোধ এবং জীবনসঙ্গী হিসেবে আপনি কাকে খুঁজছেন।",
      },
      {
        title: "চিন্তাশীল ম্যাচ খুঁজুন",
        body: "আমাদের সামঞ্জস্য স্কোর ধর্ম, সম্প্রদায়, বয়স, জীবনযাত্রা ও পছন্দ বিবেচনা করে প্রকৃত মিলগুলো সামনে আনে।",
      },
      {
        title: "সম্মানের সাথে যোগাযোগ",
        body: "ব্যক্তিগত বার্তা সহ শ্রদ্ধাশীল ইন্টারেস্ট পাঠান। ইন্টারেস্ট গৃহীত হলে যোগাযোগের তথ্য উভয় পক্ষের কাছে খোলে।",
      },
    ],
  },
  features: {
    kicker: "কেন রূপকথা",
    title: "ম্যাচমেকিং যেভাবে অনুভব হওয়া উচিত",
    items: [
      ["🛡️", "মানুষের নজরদারি", "সার্চে আসার আগে প্রতিটি প্রোফাইল আমাদের টিম পর্যালোচনা করে। কোনো বট নেই।"],
      ["🔒", "ডিফল্টভাবে গোপনীয়তা", "ইন্টারেস্ট গৃহীত না হওয়া পর্যন্ত ফোন ও ইমেইল লুকানো থাকে। নিয়ন্ত্রণ সবসময় আপনার হাতে।"],
      ["🪷", "হৃদয় থেকে বাঙালি", "সম্প্রদায়, রাশি ও নক্ষত্র — এবং এমন নকশা যা বাড়ির মনে করায়।"],
      ["✨", "সামঞ্জস্য স্কোরিং", "শুধু ছবি ও প্রার্থনা নয় — কারণসহ প্রকৃত মিলের শতাংশ দেখুন।"],
      ["🏠", "পরিবার-বান্ধব", "পুরো পরিবার একসাথে দেখতে পারে — স্পষ্ট তথ্য, শালীন ভাষা, অসংগতিপূর্ণ কোনো জায়গা নেই।"],
      ["💛", "শুরু করা ফ্রি", "রেজিস্টার, প্রোফাইল ও ইন্টারেস্ট — সব বিনামূল্যে। প্রিমিয়াম শুধু দৃশ্যমানতা বাড়ায়।"],
    ],
  },
  stories: {
    kicker: "সফলতার গল্প",
    title: "তাদের রূপকথা সত্যি হয়েছে",
  },
  cta: {
    title: "আপনার গল্পের জন্য একটি সুন্দর সূচনা যোগ্য",
    sub: "হাজারো বাঙালি পরিবার সম্মানজনকভাবে ভালোবাসা পেয়েছে। রেজিস্ট্রেশন মাত্র দুই মিনিট — এবং সম্পূর্ণ ফ্রি।",
    primary: "আজই ফ্রি রেজিস্টার করুন",
    secondary: "আমার অ্যাকাউন্ট আছে",
  },
  footer: {
    tagline:
      "বাঙালি ও দক্ষিণ এশীয় পরিবারের জন্য একটি বিশ্বস্ত ম্যাচমেকিং ঠিকানা — যেখানে প্রতিটি প্রেমের গল্প শুরু হয় এক রূপকথা দিয়ে।",
    locations: "কলকাতা · ঢাকা · শিলিগুড়ি · যেখানে বাঙালি ফোটে",
    explore: "খুঁজুন",
    members: "সদস্য",
    safety: "নিরাপত্তা প্রথমে",
    safetyItems: [
      "মানুষের নজরদারিত প্রোফাইল",
      "যোগাযোগের তথ্য ব্যক্তিগত",
      "সন্দেহজনক অ্যাকাউন্ট জানান",
      "আমরা কখনো তথ্য বিক্রি করি না",
    ],
    browse: "প্রোফাইল দেখুন",
    register: "ফ্রি রেজিস্টার",
    login: "লগ ইন",
    createProfile: "প্রোফাইল তৈরি",
    joinFree: "ফ্রি যোগ দিন",
    rights: "প্রচুর চা ও একটু বেশি মিষ্টি নিয়ে ভালোবাসা দিয়ে তৈরি।",
    premium: "প্রিমিয়াম",
  },
  auth: {
    welcomeBack: "ফিরে আসায় স্বাগতম",
    loginTitle: "রূপকথায় ফিরে আসুন",
    email: "ইমেইল ঠিকানা",
    password: "পাসওয়ার্ড",
    loginBtn: "লগ ইন",
    loggingIn: "লগ ইন হচ্ছে…",
    noAccount: "নতুন সদস্য?",
    createAccount: "ফ্রি প্রোফাইল তৈরি করুন",
    demo: "ডেমো অ্যাকাউন্ট",
    demoAdmin: "অ্যাডমিন",
    demoBride: "বায়া ডেমো",
    demoGroom: "বর ডেমো",
    regKicker: "চিরকাল ফ্রি",
    regTitle: "আপনার রূপকথা শুরু করুন",
    regSub: "একটি অ্যাকাউন্ট খুলুন, তারপর কয়েকটি ধাপে আপনার পাত্র-পাত্রী প্রোফাইল তৈরি করুন।",
    fullName: "পুরো নাম",
    confirmPassword: "আবার লিখুন",
    registerBtn: "রেজিস্টার ও প্রোফাইল তৈরি",
    registering: "অ্যাকাউন্ট তৈরি হচ্ছে…",
    terms: "রেজিস্টার করলে আপনি সম্মানজনক আলাপচারিতার অঙ্গীকার করছেন। প্রোফাইল লাইভ হওয়ার আগে পর্যালোচনা করা হয়।",
    haveAccount: "আগে থেকেই সদস্য?",
    loginLink: "লগ ইন",
  },
  common: {
    view: "দেখুন",
    shortlist: "শর্টলিস্ট",
    saved: "সংরক্ষিত",
    sendInterest: "ইন্টারেস্ট পাঠান",
    sending: "পাঠানো হচ্ছে…",
    loginToConnect: "যোগাযোগ করতে লগ ইন",
    editProfile: "প্রোফাইল সম্পাদনা",
    premium: "প্রিমিয়াম",
    verified: "যাচাইকৃত",
    you: "আপনি",
    filters: "ফিল্টার",
    reset: "রিসেট",
    results: "টি ফলাফল",
    result: "টি ফলাফল",
  },
  browse: {
    kicker: "আপনারজন খুঁজুন",
    title: "প্রোফাইল ব্রাউজ করুন",
    chooserKicker: "প্রথম ধাপ · আপনি কে তা জানান",
    chooserSub: "আমরা আপনাকে বিপরীত লিঙ্গের প্রোফাইল দেখাব — ঐতিহ্যের মতোই।",
    bride: "আমি বায়া",
    groom: "আমি বর",
    brideSub: "আমাকে বর দেখান",
    groomSub: "আমাকে বায়া দেখান",
    showing: "বর্তমানে দেখাচ্ছে",
    brides: "বায়া",
    grooms: "বর",
    countOne: "টি যাচাইকৃত প্রোফাইল আপনার অনুসন্ধানে মিলেছে",
    countMany: "টি যাচাইকৃত প্রোফাইল আপনার অনুসন্ধানে মিলেছে",
    filtered: " · ফিল্টার প্রয়োগ করা হয়েছে",
    joinCta: "যোগাযোগ করতে ফ্রি যোগ দিন",
    emptyTitle: "এই ফিল্টারে কোনো প্রোফাইল মেলেনি",
    emptyBody: "বয়সের পরিসীমা বাড়ান বা একটু ফিল্টার সরিয়ে দেখুন — আপনার রূপকথা হয়তো এক ক্লিক দূরে।",
    clear: "সব ফিল্টার মুছুন",
  },
};

export const DICTIONARIES = { en, bn };

/** Server helper: current UI language from the cookie (default "en"). */
export async function getLang() {
  const jar = await cookies();
  const value = jar.get(LOCALE_COOKIE)?.value;
  return isSupported(value) ? value : "en";
}

/** Server helper: dictionary for the current language. */
export async function getT() {
  return DICTIONARIES[await getLang()];
}
