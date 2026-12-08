import Image from "next/image";
import { Phone } from "@/components/Phone";
import { Reveal } from "@/components/Reveal";
import { Spotlight } from "@/components/Spotlight";
import { BillZiriIcon } from "@/components/BillZiriIcon";
import { liveGame, screenshots, PLAY_DEV_URL, CONTACT_EMAIL } from "@/lib/apps";

const BROWSER_URL = "https://play.google.com/store/apps/details?id=com.ziribrowser";

const chips = [
  "Ad & tracker blocking", "Tor tabs", "AES-256-GCM vault", "GST invoicing", "Password manager", "No accounts",
  "Offline-first", "Reader view", "Picture-in-picture", "Argon2id", "22 languages", "Encrypted backups",
];

const stats = [
  ["0", "ads"], ["0", "trackers"], ["0", "accounts needed"], ["22", "languages"],
];

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="transition group-hover:translate-x-1">
      <path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      {/* NAV */}
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <nav className="glass mx-auto flex max-w-3xl items-center justify-between rounded-full py-2 pl-5 pr-2">
          <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-teal to-indigo text-sm font-bold text-black">Z</span>
            ZiriVerse
          </a>
          <div className="hidden items-center gap-6 text-sm text-muted sm:flex">
            <a href="#apps" className="transition hover:text-ink">Apps</a>
            <a href="#showcase" className="transition hover:text-ink">Showcase</a>
            <a href="#principles" className="transition hover:text-ink">Principles</a>
          </div>
          <a href={PLAY_DEV_URL} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-bg transition hover:bg-white">
            Google Play
          </a>
        </nav>
      </header>

      <main id="top" className="flex-1">
        {/* HERO */}
        <section className="relative isolate overflow-hidden pb-28 pt-32 sm:pt-40">
          <div aria-hidden className="grid-bg absolute inset-0 -z-10" />
          <div aria-hidden className="animate-drift absolute -left-32 top-0 -z-10 size-[520px] rounded-full bg-teal/25 blur-[120px]" />
          <div aria-hidden className="animate-drift absolute -right-24 top-24 -z-10 size-[480px] rounded-full bg-indigo/25 blur-[120px] [animation-delay:-6s]" />
          <div aria-hidden className="absolute bottom-0 left-1/3 -z-10 size-[360px] rounded-full bg-gold/10 blur-[120px]" />

          <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Reveal>
                <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-muted">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal opacity-70" />
                    <span className="relative inline-flex size-2 rounded-full bg-teal" />
                  </span>
                  Ziri Browser is live on Google Play
                </span>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="mt-6 text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl">
                  Apps that keep <span className="text-gradient">your life</span> yours.
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                  ZiriVerse builds simple, secure Android apps. Browse, protect your media and manage billing &mdash; no accounts, no ads, no tracking.
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div className="mt-9 flex flex-wrap gap-3">
                  <a href={BROWSER_URL} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-bg shadow-lg shadow-teal/20 transition hover:bg-white">
                    Get Ziri Browser <Arrow />
                  </a>
                  <a href="#apps" className="glass inline-flex items-center rounded-full px-6 py-3.5 font-semibold transition hover:bg-white/10">
                    See all apps
                  </a>
                </div>
              </Reveal>
              <Reveal delay={0.32}>
                <dl className="mt-14 grid max-w-md grid-cols-4 gap-4">
                  {stats.map(([n, l]) => (
                    <div key={l}>
                      <dt className="text-3xl font-semibold tracking-tight">{n}</dt>
                      <dd className="text-xs text-muted">{l}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            {/* phones */}
            <div className="relative mx-auto h-[560px] w-full max-w-[480px] sm:h-[680px]" aria-hidden={false}>
              <div aria-hidden className="absolute inset-x-10 bottom-0 top-10 rounded-full bg-gradient-to-b from-teal/30 to-indigo/30 blur-3xl" />
              <div className="absolute left-0 top-16 w-[42%] -rotate-[8deg]">
                <Phone src={screenshots[2].src} alt={screenshots[2].alt} className="animate-float [animation-delay:-2s]" />
              </div>
              <div className="absolute left-1/2 top-0 z-10 w-[48%] -translate-x-1/2">
                <Phone src={screenshots[0].src} alt={screenshots[0].alt} priority className="animate-float" />
              </div>
              <div className="absolute right-0 top-20 w-[42%] rotate-[8deg]">
                <Phone src={screenshots[4].src} alt={screenshots[4].alt} className="animate-float [animation-delay:-4s]" />
              </div>
              </div>
          </div>
        </section>

        {/* MARQUEE */}
        <section aria-label="Highlights" className="overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
          <div className="animate-marquee flex w-max gap-3">
            {[...chips, ...chips].map((c, i) => (
              <span key={i} aria-hidden={i >= chips.length} className="glass whitespace-nowrap rounded-full px-5 py-2 text-sm text-muted">
                {c}
              </span>
            ))}
          </div>
        </section>

        {/* APPS BENTO */}
        <section id="apps" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-28">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-widest text-teal">The apps</p>
            <h2 className="mt-3 max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">One live today. Two more on the way.</h2>
          </Reveal>

          <div className="mt-14 grid gap-5 lg:grid-cols-6">
            {/* Ziri Browser */}
            <Reveal className="lg:col-span-4">
              <Spotlight glow="rgb(45 212 191 / 0.2)" className="glass h-full rounded-[2rem] p-8 sm:p-10">
                <div className="grid items-center gap-8 sm:grid-cols-[1fr_200px]">
                  <div>
                    <div className="flex items-center gap-4">
                      <Image src="/apps/ziri-browser.png" alt="" width={64} height={64} className="rounded-2xl shadow-lg shadow-teal/30" />
                      <div>
                        <h3 className="text-2xl font-semibold">Ziri Browser</h3>
                        <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                          <span className="size-1.5 rounded-full bg-emerald-400" /> Live on Google Play
                        </span>
                      </div>
                    </div>
                    <p className="mt-6 text-lg font-medium leading-snug">Private browser with ad blocking, Tor tabs, a password vault and video player.</p>
                    <p className="mt-3 leading-relaxed text-muted">No accounts, no ads, no analytics. What you do on your phone stays on your phone.</p>
                    <ul className="mt-5 flex flex-wrap gap-2 text-xs text-muted">
                      {["Tracker blocking", "Tor tabs", "HTTPS-first", "Reader view", "PiP video"].map((f) => (
                        <li key={f} className="rounded-full border border-line px-3 py-1">{f}</li>
                      ))}
                    </ul>
                    <div className="mt-7 flex flex-wrap items-center gap-5">
                      <a href={BROWSER_URL} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-black transition hover:brightness-110">
                        Download <Arrow />
                      </a>
                      <a href="https://umdasali.github.io/ziri-browser/privacy.html" target="_blank" rel="noopener noreferrer" className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
                        Privacy policy
                      </a>
                    </div>
                  </div>
                  <Phone src={screenshots[3].src} alt={screenshots[3].alt} className="mx-auto hidden w-[200px] [--r:4deg] sm:block" />
                </div>
              </Spotlight>
            </Reveal>

            {/* KryptSafe */}
            <Reveal delay={0.08} className="lg:col-span-2">
              <Spotlight glow="rgb(245 184 46 / 0.2)" className="glass h-full rounded-[2rem] p-8">
                <Image src="/apps/kryptsafe.png" alt="" width={64} height={64} className="rounded-2xl shadow-lg shadow-gold/30" />
                <span className="mt-5 inline-block rounded-full bg-gold/15 px-2.5 py-0.5 text-xs font-medium text-gold">Coming soon</span>
                <h3 className="mt-3 text-2xl font-semibold">KryptSafe</h3>
                <p className="mt-2 font-medium leading-snug">A private, encrypted vault for photos, videos and documents.</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">AES-256-GCM, Argon2id and Android Keystore binding. No internet permission &mdash; it can&apos;t send a byte off your device.</p>
                <a href={`mailto:${CONTACT_EMAIL}?subject=Notify me: KryptSafe`} className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold">
                  Notify me <Arrow />
                </a>
              </Spotlight>
            </Reveal>

            {/* BillZiri */}
            <Reveal delay={0.12} className="lg:col-span-3">
              <Spotlight glow="rgb(124 124 255 / 0.22)" className="glass h-full rounded-[2rem] p-8">
                <div className="flex items-center gap-4">
                  <BillZiriIcon size={64} />
                  <div>
                    <h3 className="text-2xl font-semibold">BillZiri</h3>
                    <span className="mt-1 inline-block rounded-full bg-indigo/20 px-2.5 py-0.5 text-xs font-medium text-indigo">Coming soon</span>
                  </div>
                </div>
                <p className="mt-6 font-medium">GST invoicing for Indian freelancers and small shops.</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">Create CGST/SGST or IGST invoices, share PDFs on WhatsApp, track payments and expenses, and keep encrypted backups. Offline-first.</p>
                <a href={`mailto:${CONTACT_EMAIL}?subject=Notify me: BillZiri`} className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-indigo">
                  Notify me <Arrow />
                </a>
              </Spotlight>
            </Reveal>

            {/* Aetheria */}
            <Reveal delay={0.16} className="lg:col-span-3">
              <a href={liveGame.url} target="_blank" rel="noopener noreferrer" className="group block h-full">
                <Spotlight glow="rgb(255 255 255 / 0.1)" className="glass flex h-full flex-col justify-between rounded-[2rem] p-8">
                  <div className="flex items-center gap-4">
                    <Image src={liveGame.icon} alt="" width={64} height={64} className="rounded-2xl" />
                    <div>
                      <h3 className="text-2xl font-semibold">Aetheria</h3>
                      <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                        <span className="size-1.5 rounded-full bg-emerald-400" /> Live on Google Play
                      </span>
                    </div>
                  </div>
                  <p className="mt-6 text-muted">Legends Unbound &mdash; also from ZiriVerse.</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">View on Google Play <Arrow /></span>
                </Spotlight>
              </a>
            </Reveal>
          </div>
        </section>

        {/* SHOWCASE */}
        <section id="showcase" className="relative scroll-mt-24 overflow-hidden border-y border-line bg-surface py-28">
          <div aria-hidden className="absolute left-1/2 top-0 -z-0 h-64 w-[700px] -translate-x-1/2 rounded-full bg-teal/10 blur-[100px]" />
          <div className="relative mx-auto max-w-6xl px-5">
            <Reveal>
              <p className="text-sm font-medium uppercase tracking-widest text-teal">Ziri Browser</p>
              <h2 className="mt-3 max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">Fast. Private. Beautiful.</h2>
              <p className="mt-4 max-w-2xl text-lg text-muted">
                Fingerprint protection, an on-device password manager, reader view and a full-featured video player &mdash; in 22 languages.
              </p>
            </Reveal>
          </div>
          <div className="relative mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-8 [scrollbar-width:none] sm:px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))]">
            {screenshots.map((s, i) => (
              <Phone key={s.src} src={s.src} alt={s.alt} className={`w-[230px] shrink-0 snap-center sm:w-[260px] ${i % 2 ? "mt-8" : ""}`} />
            ))}
          </div>
        </section>

        {/* PRINCIPLES */}
        <section id="principles" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-28">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-widest text-teal">How we build</p>
            <h2 className="mt-3 max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">Privacy isn&apos;t a feature. It&apos;s the default.</h2>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "No accounts", "Install and use. Nothing to sign up for or log into."],
              ["02", "No ads or tracking", "No advertising, analytics or crash-reporting SDKs."],
              ["03", "Data stays on device", "We run no servers that receive your files, passwords or invoices."],
              ["04", "Honest about limits", "We say plainly what each app can and can't do."],
            ].map(([n, t, d], i) => (
              <Reveal key={n} delay={i * 0.07}>
                <div className="glass h-full rounded-3xl p-6">
                  <span className="font-mono text-sm text-teal">{n}</span>
                  <h3 className="mt-6 text-lg font-semibold">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-5 pb-28">
          <Reveal>
            <div className="relative isolate overflow-hidden rounded-[2.5rem] border border-line bg-gradient-to-br from-teal/20 via-surface to-indigo/20 p-10 text-center sm:p-16">
              <div aria-hidden className="grid-bg absolute inset-0 -z-10 opacity-60" />
              <h2 className="mx-auto max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">Questions, feedback, or ideas?</h2>
              <p className="mx-auto mt-4 max-w-lg text-muted">We read every message. Say hello, report a bug, or tell us what to build next.</p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-semibold text-bg transition hover:bg-white">
                {CONTACT_EMAIL} <Arrow />
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm text-muted">
          <p>&copy; 2026 ZiriVerse. Google Play is a trademark of Google LLC.</p>
          <div className="flex gap-6">
            <a href={PLAY_DEV_URL} target="_blank" rel="noopener noreferrer" className="transition hover:text-ink">Google Play</a>
            <a href="https://umdasali.github.io/ziri-browser/privacy.html" target="_blank" rel="noopener noreferrer" className="transition hover:text-ink">Privacy</a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="transition hover:text-ink">Contact</a>
          </div>
        </div>
      </footer>
    </>
  );
}
