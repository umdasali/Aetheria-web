export type Faq = { q: string; a: string };
export type AppEntry = {
  slug: string;
  name: string;
  status: "live" | "soon";
  tagline: string;
  summary: string;
  paragraphs: string[];
  features: { title: string; body: string }[];
  chips: string[];
  faqs: Faq[];
  highlights?: { label: string; title: string; body: string; stats?: { value: string; label: string }[] }[];
  limits?: string[];
  playUrl?: string;
  privacyUrl?: string;
  privacyPath?: string;
  accent: string;
  icon: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  schemaCategory: string;
};

export const apps: AppEntry[] = [
  {
    slug: "ziri-browser",
    name: "Ziri Browser",
    status: "live",
    tagline: "Private browser with ad blocking, Tor tabs, a password vault and video player.",
    summary: "Built-in ad and pop-up blocking, Tor tabs, video download and an on-device password manager. No accounts, no ads, no analytics.",
    paragraphs: [
      "Ziri Browser is a fast, private web browser for Android that keeps what you do on your phone, on your phone. There are no accounts, no ads, no analytics and no crash reporting. The developer collects nothing.",
      "It blocks ads, pop-ups and fake alerts, reduces browser fingerprinting, opens Tor tabs right next to your normal tabs, saves videos with a floating button, and remembers your logins in an encrypted on-device password manager.",
    ],
    highlights: [
      {
        label: "Ad blocking",
        title: "Ad blocking, built in",
        body: "Blocks ads, pop-ups, fake \"Verify you are human\" boxes and tab hijacks, and collapses the empty gaps they leave behind. Made with streaming and anime sites in mind.",
      },
      {
        label: "Tor",
        title: "Tor without a separate app",
        body: "Open a Tor tab right next to your normal and private tabs. Bridges are supported for networks that block Tor, and a \"New identity\" option is built in.",
      },
      {
        label: "Video",
        title: "Save videos from the page",
        body: "A small floating button appears when a page has a video you can save. If it is in your way, drag it somewhere else.",
      },
      {
        label: "Performance",
        title: "Benchmarked",
        body: "Ziri Browser runs on Android's built-in WebView and scores well on two widely used browser benchmarks. Results vary by device.",
        stats: [
          { value: "89.08", label: "JetStream 3" },
          { value: "8.15", label: "BrowsingBench" },
        ],
      },
    ],
    features: [
      { title: "Ad, pop-up & tracker blocking", body: "Blocks ads, pop-ups, fake alerts and tab hijacks, and collapses the gaps they leave. See what was blocked on each page, with a per-site switch." },
      { title: "Tor tabs", body: "A Tor tab next to your normal tabs, with bridge support for networks that block Tor and a \"New identity\" option. Slower than normal tabs, by design." },
      { title: "Normal, private & Tor tabs", body: "Switch between all three side by side. Private tabs keep no history, cache or saved logins." },
      { title: "Fingerprint protection", body: "Makes it harder for sites to recognise your device." },
      { title: "HTTPS-first & clean links", body: "Optional HTTPS-only mode, a warning before any insecure page, and tracking parameters such as utm_ and fbclid stripped from links you open." },
      { title: "Password manager", body: "Built in, encrypted with a key in your phone's secure hardware and unlocked by fingerprint, face or screen lock. Never uploaded." },
      { title: "Video download", body: "A floating button appears when a page has a video you can save. Drag it out of the way when you don't need it." },
      { title: "Built-in video player", body: "Swipe to seek, brightness and volume gestures, playback speed, subtitles, audio tracks, sleep timer and picture-in-picture." },
      { title: "Reader mode", body: "Turn any article into a clean page. Pick text size, serif or sans-serif, and light, sepia or dark." },
      { title: "QR scanner & voice search", body: "Scan a QR code or search with your voice, straight from the browser." },
      { title: "Wallpapers & themes", body: "Make it yours with wallpapers, colour themes and light and dark modes." },
      { title: "22 languages", body: "Including right-to-left languages such as Arabic, Urdu and Persian." },
    ],
    limits: [
      "Ad blocking is strong but not total: YouTube ads are not handled yet, and some first-party promos can still appear.",
      "Ziri reduces tracking and fingerprinting, but it cannot make you anonymous on its own.",
      "Tor tabs are slower than normal tabs, and some websites work less well when protections are on.",
      "Sync across devices and page translation are not available yet.",
    ],
    chips: ["Ad & pop-up blocking", "Tor tabs", "Video download", "Reader mode", "Password manager"],
    faqs: [
      { q: "Is Ziri Browser free?", a: "Yes. You can download Ziri Browser free from Google Play. It shows no ads. The Play listing notes optional in-app purchases." },
      { q: "Does Ziri Browser collect my data?", a: "No. There are no accounts, no ads, no analytics and no crash reporting. The developer collects nothing." },
      { q: "Does Ziri Browser block every ad?", a: "No. It blocks ads, pop-ups, fake alerts and tab hijacks, but YouTube ads are not handled yet and some first-party promos can still show. We would rather tell you than overpromise." },
      { q: "Can I use Tor tabs and normal tabs at the same time?", a: "Yes. A Tor tab opens next to your normal and private tabs, so you don't need a separate app. Bridges are supported for networks that block Tor, and a \"New identity\" option is built in." },
      { q: "Can Ziri Browser download videos?", a: "Yes. When a page has a video you can save, a small floating button appears. You can drag it out of the way." },
      { q: "How does Ziri Browser perform?", a: "It scores 89.08 on JetStream 3 and 8.15 on BrowsingBench. It uses Android's built-in WebView engine, so everyday page-loading speed is in line with other browsers built on it." },
      { q: "Does Ziri Browser make me anonymous?", a: "Not on its own. It reduces tracking and fingerprinting, and Tor tabs route traffic through the Tor network, but it cannot make you fully anonymous. Tor tabs are slower, and some sites work less well with protections on." },
      { q: "Where are my saved passwords stored?", a: "Only on your device, encrypted with a key held in your phone's secure hardware. They are never uploaded." },
      { q: "Which Android versions are supported?", a: "Android 10 (API 29) and newer." },
    ],
    playUrl: "https://play.google.com/store/apps/details?id=com.ziribrowser",
    privacyUrl: "https://umdasali.github.io/ziri-browser/privacy.html",
    accent: "#e54c70",
    icon: "/apps/ziri-browser.png",
    seoTitle: "Ziri Browser: Private Android Browser with Ad Blocking & Tor",
    seoDescription:
      "Ziri Browser is a private Android browser with built-in ad and pop-up blocking, Tor tabs with bridge support, video download, an on-device password manager and a built-in video player. No accounts, no analytics.",
    keywords: ["private browser android", "browser with built-in ad blocker", "pop-up blocker browser", "tor tabs android", "browser with video downloader", "browser with password manager", "fingerprint protection browser", "Ziri Browser"],
    schemaCategory: "CommunicationApplication",
  },
  {
    slug: "kryptsafe",
    name: "KryptSafe",
    status: "soon",
    tagline: "A private, encrypted vault for photos, videos and documents.",
    summary: "AES-256-GCM, Argon2id and Android Keystore binding. No internet permission, so nothing can leave your device.",
    paragraphs: [
      "KryptSafe is a private, encrypted vault for photos, videos and documents that works entirely on your device. It was built so that nobody, including its developer, ever has access to your data.",
      "Files you import are encrypted on your phone, and file names, types and dates are encrypted along with the content. KryptSafe requests no internet permission, so it cannot connect to a network.",
    ],
    features: [
      { title: "AES-256-GCM encryption", body: "Photos, videos and documents are encrypted before they are stored in the app's private storage." },
      { title: "Argon2id key derivation", body: "Your PIN or passphrase is never stored. It derives the key that protects your vault." },
      { title: "Android Keystore binding", body: "The wrapped master key is tied to your device, using secure hardware where available." },
      { title: "No internet permission", body: "The app cannot send anything off your device." },
      { title: "Private viewers", body: "A private video player, image viewer, and PDF and text reader. Files are decrypted in memory only while viewed." },
      { title: "Biometric unlock & lockouts", body: "Fingerprint or face unlock through Android, temporary lockouts, and optional erase after repeated wrong attempts." },
    ],
    chips: ["AES-256-GCM", "Argon2id", "No internet", "Biometric unlock"],
    faqs: [
      { q: "When will KryptSafe be available?", a: "KryptSafe is coming soon to Google Play. Email us to be notified at launch." },
      { q: "Can ZiriVerse recover my files if I forget my PIN?", a: "No. Your files are encrypted on your phone and we have no access to them or your PIN, so we cannot recover them." },
      { q: "Does KryptSafe connect to the internet?", a: "No. The app does not request the internet permission, so it cannot send anything off your device." },
    ],
    privacyPath: "/privacy/kryptsafe",
    accent: "#e54c70",
    icon: "/apps/kryptsafe.png",
    seoTitle: "KryptSafe: Encrypted Photo, Video & Document Vault for Android",
    seoDescription:
      "KryptSafe is an offline encrypted vault for Android. AES-256-GCM encryption, Argon2id key derivation, biometric unlock and no internet permission. Coming soon from ZiriVerse.",
    keywords: ["encrypted vault android", "private photo vault", "hide photos videos android", "AES-256 file encryption", "KryptSafe"],
    schemaCategory: "SecurityApplication",
  },
  {
    slug: "billziri",
    name: "BillZiri",
    status: "soon",
    tagline: "GST invoicing for Indian freelancers and small shops.",
    summary: "Offline-first billing: CGST/SGST or IGST, PDF invoices on WhatsApp, payments, expenses and encrypted backups.",
    paragraphs: [
      "BillZiri is an offline-first invoicing app for freelancers and small businesses in India. Create GST invoices, share them as PDFs and keep track of what you are owed, all on your phone.",
      "There are no accounts and no servers. Your business data stays on your device, and optional backups are encrypted with a password only you know.",
    ],
    features: [
      { title: "GST-ready invoices", body: "CGST/SGST or IGST chosen from state codes, with HSN/SAC codes, GST rates, discounts and round-off." },
      { title: "PDF, WhatsApp & print", body: "Share invoices as PDFs over WhatsApp or email, or print them." },
      { title: "Customers & items", body: "Keep reusable customers and items with rates and tax details." },
      { title: "Payments & expenses", body: "Track payments, expenses and an optional daily reminder for overdue invoices." },
      { title: "Sales summary", body: "Simple monthly and per-customer summaries." },
      { title: "Encrypted backup & app lock", body: "Password-encrypted backup files and an optional lock using your phone's screen lock." },
    ],
    chips: ["CGST / SGST / IGST", "PDF invoices", "Offline-first", "Encrypted backup"],
    faqs: [
      { q: "When will BillZiri be available?", a: "BillZiri is coming soon to Google Play. Email us to be notified at launch." },
      { q: "Does BillZiri need an account or internet?", a: "No. It works offline with no account. Your business data stays on your phone." },
      { q: "Is BillZiri tax advice?", a: "No. It helps you prepare invoices and summaries, but it is not a substitute for professional tax advice. Please check your GST filings with a qualified accountant." },
    ],
    privacyPath: "/privacy/billziri",
    accent: "#e54c70",
    icon: "/apps/billziri.png",
    seoTitle: "BillZiri: Offline GST Invoice & Billing App for India",
    seoDescription:
      "BillZiri is an offline-first GST invoice and billing app for Indian freelancers and small shops. CGST/SGST/IGST, PDF invoices, WhatsApp sharing and encrypted backups. Coming soon.",
    keywords: ["GST invoice app", "billing app India", "invoice generator android", "offline invoicing app", "BillZiri"],
    schemaCategory: "BusinessApplication",
  },
];

export const getApp = (slug: string) => apps.find((a) => a.slug === slug);

export const liveGame = {
  name: "Aetheria: Legends Unbound",
  url: "https://play.google.com/store/apps/details?id=aetheria_legends.unbound",
  icon: "https://play-lh.googleusercontent.com/8IHWvcdJcjU__sXUjWgsKlp653ynESu5x5Hc_3H9NfeffjDL5XVxTScbO81mQYcLhYyKUfz6AN0HKnfnxy0ekgQ=s256",
};

export const screenshots = [
  { src: "/apps/browser-01-home.jpg", alt: "Ziri Browser home screen with search bar and quick-access tiles" },
  { src: "/apps/browser-02-modern-site.jpg", alt: "Ziri Browser loading a modern website" },
  { src: "/apps/browser-03-reader-view.jpg", alt: "Ziri Browser reader view with a clean, distraction-free article" },
  { src: "/apps/browser-04-menu-features.jpg", alt: "Ziri Browser menu showing ad blocking, reader view and downloads" },
  { src: "/apps/browser-05-themes.jpg", alt: "Ziri Browser colour themes and appearance settings" },
];

export const homeFaqs: Faq[] = [
  { q: "What is ZiriVerse?", a: "ZiriVerse is an independent Android app developer building simple, secure apps with no accounts, no ads and no tracking: Ziri Browser, KryptSafe and BillZiri." },
  { q: "Where can I download ZiriVerse apps?", a: "On Google Play. Ziri Browser and Aetheria: Legends Unbound are available now; KryptSafe and BillZiri are coming soon." },
  { q: "Do ZiriVerse apps collect my data?", a: "Our utility apps (Ziri Browser, KryptSafe and BillZiri) collect nothing: no accounts, advertising, analytics or crash reporting, and no servers receive your files, passwords or invoices. Aetheria: Legends Unbound is an online game with an optional cloud account and anonymous crash reports; its privacy policy explains exactly what is stored." },
  { q: "How do I contact ZiriVerse?", a: "Email ziriverse@gmail.com for support, bug reports or feedback." },
];
