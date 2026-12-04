import { Playfair_Display, Inter, Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LangProvider } from "@/components/LangProvider";
import { getCurrentContext } from "@/lib/auth";
import { getLang, getT } from "@/lib/i18n";

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const bengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  variable: "--font-noto-bengali",
  weight: ["400", "600"],
  display: "swap",
});

export async function generateMetadata() {
  const bn = (await getLang()) === "bn";
  return {
    title: {
      default: bn
        ? "রূপকথা উেডিংস — বিশ্বস্ত বাঙালি ম্যাচমেকিং"
        : "Rupkotha Weddings — Bengali Matrimony, Made with Love",
      template: "%s · Rupkotha Weddings",
    },
    description: bn
      ? "রূপকথা উেডিংস — বাঙালি ও দক্ষিণ এশীয় ম্যাচমেকিং। প্রোফাইল তৈরি করুন, প্রমাণিত ম্যাচ খুঁজুন এবং শুরু করুন নিজের রূপকথা।"
      : "Rupkotha Weddings is a trusted Bengali & South Asian matrimonial community. Create your profile, discover verified matches, and begin your own রূপকথা.",
    keywords: [
      "Bengali matrimony",
      "Bengali marriage",
      "Rupkotha",
      "South Asian matrimonial",
      "Bangla wedding",
      "বাঙালি বিয়ে",
      "পাত্র পাত্রী খোঁজ",
    ],
  };
}

export default async function RootLayout({ children }) {
  const { user, isAdmin } = await getCurrentContext();
  const lang = await getLang();
  const t = await getT();

  return (
    <html lang={lang} className={`${display.variable} ${sans.variable} ${bengali.variable}`}>
      <body className="flex min-h-screen flex-col">
        <LangProvider lang={lang} t={t}>
          <Navbar
            user={user ? { id: user.id, email: user.email, role: user.role } : null}
            isAdmin={isAdmin}
            t={t}
            lang={lang}
          />
          <main className="flex-1">{children}</main>
          <Footer t={t} />
        </LangProvider>
      </body>
    </html>
  );
}
