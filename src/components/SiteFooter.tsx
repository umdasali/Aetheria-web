import Link from "next/link";
import { apps } from "@/lib/apps";
import { CONTACT_EMAIL, PLAY_DEV_URL, SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="text-lg font-semibold">{SITE_NAME}</p>
          <p className="mt-2 max-w-xs text-sm text-muted">Simple, secure Android apps. No accounts, no ads, no tracking.</p>
        </div>
        <nav aria-label="Apps">
          <p className="text-sm font-semibold">Apps</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {apps.map((a) => (
              <li key={a.slug}>
                <Link href={`/apps/${a.slug}`} className="inline-block py-1 transition hover:text-ink">{a.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <p className="text-sm font-semibold">Company</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><Link href="/privacy" className="inline-block py-1 transition hover:text-ink">Privacy</Link></li>
            <li><a href={`mailto:${CONTACT_EMAIL}`} className="inline-block py-1 transition hover:text-ink">Contact</a></li>
          </ul>
        </nav>
        <nav aria-label="Elsewhere">
          <p className="text-sm font-semibold">Elsewhere</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><a href={PLAY_DEV_URL} target="_blank" rel="noopener noreferrer" className="inline-block py-1 transition hover:text-ink">Google Play</a></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-muted">&copy; 2026 {SITE_NAME}. Google Play is a trademark of Google LLC.</p>
      </div>
    </footer>
  );
}
