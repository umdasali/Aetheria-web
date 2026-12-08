import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { apps } from "@/lib/apps";
import { breadcrumbLd, graph } from "@/lib/schema";
import { BROWSER_PRIVACY_URL, CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy at ZiriVerse",
  description: "ZiriVerse apps have no accounts, no ads, no analytics and no tracking. Read how Ziri Browser, KryptSafe and BillZiri handle your data.",
  alternates: { canonical: "/privacy" },
};

const rows: Record<string, string> = {
  "ziri-browser": "No accounts, ads, analytics or crash reporting. Passwords are encrypted on-device and never uploaded. Camera, microphone and location are used only when a website asks and you allow it.",
  kryptsafe: "Requests no internet permission. Files and their names are encrypted on-device. Your PIN is never stored and we cannot recover your files.",
  billziri: "No accounts or servers. Business data stays on your phone. Optional backups are encrypted with a password only you know. Purchases are handled by Google Play.",
};

export default function Privacy() {
  return (
    <>
      <JsonLd data={graph(breadcrumbLd([{ name: "ZiriVerse", path: "/" }, { name: "Privacy", path: "/privacy" }]))} />
      <div className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:pt-40">
        <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">Privacy at ZiriVerse</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          Our apps are built so that we never have access to your data. None of them has accounts, advertising, analytics or crash-reporting SDKs, and we run no servers that receive your files, passwords or invoices.
        </p>
        <ul className="mt-10 space-y-4">
          {apps.map((a) => (
            <li key={a.slug} className="glass rounded-3xl p-6">
              <h2 className="text-xl font-semibold"><Link href={`/apps/${a.slug}`} className="hover:underline">{a.name}</Link></h2>
              <p className="mt-2 leading-relaxed text-muted">{rows[a.slug]}</p>
              {a.privacyUrl ? (
                <a href={a.privacyUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block py-1 text-sm font-semibold text-teal hover:underline">Read the full {a.name} privacy policy</a>
              ) : (
                <p className="mt-3 text-sm text-muted">Full policy will be published at launch.</p>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-10 text-muted">
          Questions? Email <a href={`mailto:${CONTACT_EMAIL}`} className="text-ink underline underline-offset-4">{CONTACT_EMAIL}</a>.
        </p>
        <p className="sr-only"><a href={BROWSER_PRIVACY_URL}>Ziri Browser privacy policy</a></p>
      </div>
    </>
  );
}
