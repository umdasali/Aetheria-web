import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";

const TITLE = "Account Deletion: Aetheria: Legends Unbound";

// Intentionally hidden: reachable by direct URL (e.g. from the Play Console data-safety form),
// but not linked anywhere, not in the sitemap, and marked noindex/nofollow (also via X-Robots-Tag).
export const metadata: Metadata = {
  title: TITLE,
  description: "How to delete your Aetheria: Legends Unbound cloud account and what data is removed.",
  alternates: { canonical: "/account-deletion" },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
  openGraph: { title: TITLE, url: "/account-deletion" },
};

const steps = [
  { title: "Open Aetheria", body: "Launch the game and make sure you are signed in to your cloud account." },
  { title: "Go to Settings", body: "Tap the Settings icon (⚙) in the main menu, usually found in the top-right corner of the Home screen." },
  { title: "Cloud → Delete Account", body: "Scroll to the Cloud section and tap Delete Account. A confirmation dialog will appear. Tap Confirm Delete to proceed." },
];

const deleted = [
  "Your authentication record (email, password hash)",
  "All cloud-saved game data (heroes, currencies, story progress, tower progress)",
  "Your leaderboard entry and display name",
  "Any account-linked settings or preferences",
];

const notDeleted = [
  "Locally stored data on your device (uninstall the app to remove this)",
  "Anonymous crash-report data already sent to our diagnostics provider (Sentry)",
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 text-lg font-bold text-brand-soft">
      <span aria-hidden className="h-5 w-[3px] rounded bg-brand-soft" />
      {children}
    </h2>
  );
}

export default function AccountDeletionPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-28 sm:pt-36">
      <div className="glass rounded-[1.75rem] p-6 shadow-2xl shadow-black/40 sm:p-10">
        <header className="border-b border-line pb-7">
          <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">Account Deletion</h1>
          <p className="mt-2 text-sm text-muted">Aetheria: Legends Unbound · Ziriverse · Last updated: 21 June 2026</p>
        </header>

        <div role="note" className="mt-7 flex gap-3 rounded-2xl border border-red-400/30 bg-red-500/10 p-4">
          <span aria-hidden className="text-lg leading-6">⚠</span>
          <p className="text-sm leading-relaxed text-red-200">
            <strong>Deletion is permanent and immediate.</strong> Once your account is deleted, all cloud data is erased and cannot be recovered. Make sure you want to proceed.
          </p>
        </div>

        <p className="mt-7 leading-relaxed text-muted">
          If you have a cloud account in Aetheria: Legends Unbound, you can delete it at any time, either from within the app or by contacting us. This page explains both methods and tells you exactly what data is removed.
        </p>

        <section className="mt-9" aria-labelledby="m1">
          <div id="m1"><SectionTitle>Method 1: Delete from Within the App</SectionTitle></div>
          <ol className="mt-5 space-y-6">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-brand font-bold text-bg">{i + 1}</span>
                <div className="pt-1.5">
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 rounded-xl border border-brand/30 bg-brand/10 px-4 py-3 text-sm font-semibold text-brand-soft">
            Settings → Cloud → Delete Account → Confirm Delete
          </p>
        </section>

        <section className="mt-10" aria-labelledby="m2">
          <div id="m2"><SectionTitle>Method 2: Request Deletion by Email</SectionTitle></div>
          <p className="mt-4 leading-relaxed text-muted">
            If you cannot access the app, you can request account deletion by emailing us. We will delete your account within <strong className="text-ink">7 business days</strong> of receiving your request.
          </p>
          <div className="mt-4 rounded-2xl border border-line bg-white/[0.03] p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-muted">Email</p>
            <a href={`mailto:${CONTACT_EMAIL}?subject=Account%20Deletion%20Request`} className="mt-2 inline-block break-all text-base font-semibold text-brand-soft underline underline-offset-4">
              {CONTACT_EMAIL}
            </a>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Subject line: <span className="text-ink/80">Account Deletion Request</span><br />
              Include: the email address associated with your account.
            </p>
          </div>
        </section>

        <section className="mt-10" aria-labelledby="del">
          <div id="del"><SectionTitle>What Gets Deleted</SectionTitle></div>
          <ul className="mt-4 space-y-3">
            {deleted.map((t) => (
              <li key={t} className="flex gap-3">
                <span aria-hidden className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-red-400/30 bg-red-500/10 text-[11px] font-black text-red-300">✕</span>
                <span className="text-sm leading-relaxed text-muted">{t}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8" aria-labelledby="kept">
          <div id="kept"><SectionTitle>What Is NOT Deleted</SectionTitle></div>
          <ul className="mt-4 space-y-3">
            {notDeleted.map((t) => (
              <li key={t} className="flex gap-3">
                <span aria-hidden className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-emerald-400/30 bg-emerald-500/10 text-[10px] font-black text-emerald-300">i</span>
                <span className="text-sm leading-relaxed text-muted">{t}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-9 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-5">
          <h2 className="text-sm font-bold text-emerald-300">Deletion Timeline</h2>
          <p className="mt-1 text-sm leading-relaxed text-emerald-200">
            In-app deletion is <strong>immediate and irreversible</strong>. Email-based requests are processed within <strong>7 business days</strong>. You will receive a confirmation email once deletion is complete.
          </p>
        </div>

        <footer className="mt-10 border-t border-line pt-6 text-sm">
          <Link href="/" className="text-muted transition hover:text-ink">← Back to Home</Link>
        </footer>
      </div>
    </div>
  );
}
