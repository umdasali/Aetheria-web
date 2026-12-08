import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "ZiriVerse — simple, secure apps", template: "%s | ZiriVerse" },
  description:
    "ZiriVerse builds simple, secure Android apps: Ziri Browser, plus KryptSafe and BillZiri coming soon. No accounts, no ads, no tracking.",
  keywords: ["ZiriVerse", "Ziri Browser", "KryptSafe", "BillZiri", "private browser", "Android apps"],
  openGraph: {
    title: "ZiriVerse — simple, secure apps",
    description: "Private, offline-first Android apps. Browse, protect your media and manage billing.",
    type: "website",
    images: ["/apps/ziri-browser-feature.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#06080d",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-dvh flex flex-col">{children}</body>
    </html>
  );
}
