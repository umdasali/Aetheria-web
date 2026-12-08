export const PLAY_DEV_URL =
  "https://play.google.com/store/apps/dev?id=8760359777522446671";
export const CONTACT_EMAIL = "ziriverse@gmail.com";

export type AppEntry = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  status: "live" | "soon";
  playUrl?: string;
  accent: string;
  icon?: string;
  features: string[];
  privacyUrl?: string;
};

export const apps: AppEntry[] = [
  {
    slug: "ziri-browser",
    name: "Ziri Browser",
    tagline: "Private browser with ad blocking, Tor tabs, a password vault and video player.",
    description:
      "A fast, private browser for Android. No accounts, no ads, no analytics and no crash reporting. What you do on your phone stays on your phone.",
    status: "live",
    playUrl: "https://play.google.com/store/apps/details?id=com.ziribrowser",
    accent: "#0f9488",
    icon: "/apps/ziri-browser.png",
    privacyUrl: "https://umdasali.github.io/ziri-browser/privacy.html",
    features: ["Ad & tracker blocking", "Tor tabs", "Password manager", "Built-in video player"],
  },
  {
    slug: "kryptsafe",
    name: "KryptSafe",
    tagline: "A private, encrypted vault for photos, videos and documents.",
    description:
      "AES-256-GCM encryption, Argon2id key derivation and Android Keystore binding. KryptSafe requests no internet permission, so it cannot send anything off your device.",
    status: "soon",
    accent: "#d4a017",
    icon: "/apps/kryptsafe.png",
    features: ["AES-256-GCM encryption", "No internet permission", "Private video & image viewer", "PDF & text reader"],
  },
  {
    slug: "billziri",
    name: "BillZiri",
    tagline: "GST invoicing for Indian freelancers and small shops.",
    description:
      "Offline-first billing: create GST invoices with CGST/SGST or IGST, share PDFs on WhatsApp, track payments and expenses, and keep encrypted backups. Your business data stays on your phone.",
    status: "soon",
    accent: "#3b7cf5",
    features: ["CGST / SGST / IGST", "PDF invoices & sharing", "Customers, items & payments", "Encrypted backup"],
  },
];

export const liveGame = {
  name: "Aetheria: Legends Unbound",
  url: "https://play.google.com/store/apps/details?id=aetheria_legends.unbound",
  icon: "https://play-lh.googleusercontent.com/8IHWvcdJcjU__sXUjWgsKlp653ynESu5x5Hc_3H9NfeffjDL5XVxTScbO81mQYcLhYyKUfz6AN0HKnfnxy0ekgQ=s256",
};

export const screenshots = [
  { src: "/apps/browser-01-home.jpg", alt: "Ziri Browser home screen" },
  { src: "/apps/browser-02-modern-site.jpg", alt: "Ziri Browser loading a modern site" },
  { src: "/apps/browser-03-reader-view.jpg", alt: "Ziri Browser reader view" },
  { src: "/apps/browser-04-menu-features.jpg", alt: "Ziri Browser menu and features" },
  { src: "/apps/browser-05-themes.jpg", alt: "Ziri Browser colour themes" },
];
