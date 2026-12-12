import Link from "next/link";
import Image from "next/image";
import { MobileMenu } from "./MobileMenu";
import { PLAY_DEV_URL, SITE_NAME } from "@/lib/site";

const links = [
  { href: "/#apps", label: "Apps" },
  { href: "/#showcase", label: "Showcase" },
  { href: "/#faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy" },
];

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-4">
      <div className="relative mx-auto max-w-3xl">
        <div className="glass flex items-center justify-between rounded-full py-1.5 pl-4 pr-1.5 sm:pl-5">
          <Link href="/" className="flex items-center gap-2 py-1 font-semibold tracking-tight" aria-label={`${SITE_NAME} home`}>
            <Image src="/icons/v2/icon-192.png" alt="" width={28} height={28} className="rounded-lg" priority />
            {SITE_NAME}
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-6 text-sm text-muted sm:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="py-2 transition hover:text-ink">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <a href={PLAY_DEV_URL} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-bg transition hover:bg-white">
              Google Play
            </a>
            <MobileMenu links={links} />
          </div>
        </div>
      </div>
    </header>
  );
}
