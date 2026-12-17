import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "@/components/Phone";
import { Reveal } from "@/components/Reveal";
import { Spotlight } from "@/components/Spotlight";
import { Faq } from "@/components/Faq";
import { Arrow } from "@/components/Arrow";
import { JsonLd } from "@/components/JsonLd";
import { apps, homeFaqs, liveGame, screenshots } from "@/lib/apps";
import { faqLd, graph, organizationLd, websiteLd } from "@/lib/schema";
import { CONTACT_EMAIL, SITE_DESCRIPTION } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "ZiriVerse: Private, Secure Android Apps (Ziri Browser, KryptSafe, BillZiri)" },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

const chips = ["Ad & pop-up blocking", "Tor tabs", "Video download", "AES-256-GCM vault", "GST invoicing", "Password manager", "No accounts", "Offline-first", "Reader mode", "QR & voice search", "Argon2id", "22 languages", "Encrypted backups"];
const stats = [["0", "ads"], ["0", "trackers"], ["0", "accounts needed"], ["22", "languages"]];
const principles = [
  ["01", "No accounts", "Install and use. Nothing to sign up for or log into."],
  ["02", "No ads or tracking", "No advertising, analytics or crash-reporting SDKs."],
  ["03", "Data stays on device", "We run no servers that receive your files, passwords or invoices."],
  ["04", "Honest about limits", "We say plainly what each app can and can't do."],
];

const [browser, kryptsafe, billziri] = apps;

export default function Home() {
  return (
    <>
      <JsonLd data={graph(organizationLd, websiteLd, faqLd(homeFaqs))} />

      {/* HERO */}
      <section className="relative isolate overflow-hidden pb-20 pt-28 sm:pb-28 sm:pt-40">
        <div aria-hidden className="grid-bg absolute inset-0 -z-10" />
        <div aria-hidden className="absolute -left-24 top-0 -z-10 size-72 rounded-full bg-brand/25 blur-[90px] sm:-left-32 sm:size-[520px] sm:blur-[120px]" />
        <div aria-hidden className="absolute -right-24 top-24 -z-10 size-72 rounded-full bg-brand-deep/30 blur-[90px] sm:-right-24 sm:size-[480px] sm:blur-[120px]" />

        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-muted">
              <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-70" /><span className="relative inline-flex size-2 rounded-full bg-brand" /></span>
              Ziri Browser is live on Google Play
            </p>
            <h1 className="mt-6 text-balance text-[2.6rem] font-semibold leading-[1.04] tracking-tight sm:text-7xl">
              Apps that keep <span className="text-gradient">your life</span> yours.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              ZiriVerse builds simple, secure Android apps. Browse, protect your media and manage billing, with no accounts, no ads and no tracking.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={browser.playUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold text-bg shadow-lg shadow-brand/25 transition hover:brightness-110">
                Get Ziri Browser <Arrow />
              </a>
              <Link href="/#apps" className="glass inline-flex items-center rounded-full px-6 py-3.5 font-semibold transition hover:bg-white/10">
                See all apps
              </Link>
            </div>
            <dl className="mt-12 grid max-w-md grid-cols-4 gap-3 sm:mt-14 sm:gap-4">
              {stats.map(([n, l]) => (
                <div key={l}>
                  <dt className="text-2xl font-semibold tracking-tight sm:text-3xl">{n}</dt>
                  <dd className="text-xs text-muted">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto h-[420px] w-full max-w-[400px] min-[420px]:h-[520px] min-[420px]:max-w-[440px] sm:h-[620px] sm:max-w-[480px]">
            <div aria-hidden className="absolute inset-x-10 bottom-0 top-10 rounded-full bg-gradient-to-b from-brand/25 to-brand-deep/25 blur-3xl" />
            <div className="absolute left-0 top-14 w-[42%] -rotate-[8deg]">
              <Phone src={screenshots[2].src} alt={screenshots[2].alt} sizes="(min-width:1024px) 210px, 40vw" eager className="animate-float [animation-delay:-2s]" />
            </div>
            <div className="absolute left-1/2 top-0 z-10 w-[48%] -translate-x-1/2">
              <Phone src={screenshots[0].src} alt={screenshots[0].alt} sizes="(min-width:1024px) 240px, 46vw" priority className="animate-float" />
            </div>
            <div className="absolute right-0 top-20 w-[42%] rotate-[8deg]">
              <Phone src={screenshots[4].src} alt={screenshots[4].alt} sizes="(min-width:1024px) 210px, 40vw" eager className="animate-float [animation-delay:-4s]" />
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section aria-label="Highlights" className="overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <ul className="animate-marquee flex w-max gap-3">
          {[...chips, ...chips].map((c, i) => (
            <li key={i} aria-hidden={i >= chips.length} className="glass whitespace-nowrap rounded-full px-5 py-2 text-sm text-muted">{c}</li>
          ))}
        </ul>
      </section>

      {/* APPS */}
      <section id="apps" className="cv mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:py-28">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-brand-soft">The apps</p>
          <h2 className="mt-3 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-5xl">One live today. Two more on the way.</h2>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:mt-14 lg:grid-cols-6">
          <Reveal className="lg:col-span-4">
            <Spotlight glow="rgb(229 76 112 / 0.2)" className="glass h-full rounded-[2rem] p-6 sm:p-10">
              <article className="grid items-center gap-8 sm:grid-cols-[1fr_200px]">
                <div>
                  <div className="flex items-center gap-4">
                    <Image src={browser.icon} alt="Ziri Browser app icon" width={64} height={64} className="rounded-2xl shadow-lg shadow-black/40" />
                    <div>
                      <h3 className="text-2xl font-semibold"><Link href={`/apps/${browser.slug}`} className="hover:underline">{browser.name}</Link></h3>
                      <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300"><span className="size-1.5 rounded-full bg-emerald-400" /> Live on Google Play</span>
                    </div>
                  </div>
                  <p className="mt-6 text-lg font-medium leading-snug">{browser.tagline}</p>
                  <p className="mt-3 leading-relaxed text-muted">{browser.summary}</p>
                  <ul className="mt-5 flex flex-wrap gap-2 text-xs text-muted">
                    {browser.chips.map((f) => <li key={f} className="rounded-full border border-line px-3 py-1">{f}</li>)}
                  </ul>
                  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <a href={browser.playUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-bg transition hover:brightness-110">Download <Arrow /></a>
                    <Link href={`/apps/${browser.slug}`} className="py-2 text-sm text-muted underline-offset-4 hover:text-ink hover:underline">Learn more<span className="sr-only"> about {browser.name}</span></Link>
                  </div>
                </div>
                <Phone src={screenshots[3].src} alt={screenshots[3].alt} sizes="200px" className="mx-auto hidden w-[200px] sm:block" />
              </article>
            </Spotlight>
          </Reveal>

          {[kryptsafe, billziri].map((a, i) => (
            <Reveal key={a.slug} delay={0.08 + i * 0.04} className={i === 0 ? "lg:col-span-2" : "lg:col-span-3"}>
              <Spotlight glow={`${a.accent}33`} className="glass h-full rounded-[2rem] p-6 sm:p-8">
                <article>
                  <Image src={a.icon} alt={`${a.name} app icon`} width={64} height={64} className="rounded-2xl" />
                  <span className="mt-5 inline-block rounded-full px-2.5 py-0.5 text-xs font-medium" style={{ background: `${a.accent}26`, color: "var(--brand-soft)" }}>Coming soon</span>
                  <h3 className="mt-3 text-2xl font-semibold"><Link href={`/apps/${a.slug}`} className="hover:underline">{a.name}</Link></h3>
                  <p className="mt-2 font-medium leading-snug">{a.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{a.summary}</p>
                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold" style={{ color: "var(--brand-soft)" }}>
                    <Link href={`/apps/${a.slug}`} className="group inline-flex items-center gap-2 py-2">Learn more<span className="sr-only"> about {a.name}</span> <Arrow /></Link>
                    <a href={`mailto:${CONTACT_EMAIL}?subject=Notify me: ${a.name}`} className="py-2 underline-offset-4 hover:underline">Notify me<span className="sr-only"> when {a.name} launches</span></a>
                  </div>
                </article>
              </Spotlight>
            </Reveal>
          ))}

          <Reveal delay={0.16} className="lg:col-span-6">
            <a href={liveGame.url} target="_blank" rel="noopener noreferrer" className="group glass flex items-center gap-4 rounded-[2rem] p-5 transition hover:bg-white/5 sm:p-6">
              <Image src={liveGame.icon} alt="Aetheria: Legends Unbound app icon" width={56} height={56} className="rounded-2xl" />
              <div className="min-w-0">
                <p className="font-semibold">{liveGame.name}</p>
                <p className="text-sm text-muted">Also from ZiriVerse. Live on Google Play.</p>
              </div>
              <span className="ml-auto text-muted"><Arrow /></span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* SHOWCASE */}
      <section id="showcase" className="cv relative scroll-mt-24 overflow-hidden border-y border-line bg-surface py-20 sm:py-28">
        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-widest text-brand-soft">Ziri Browser</p>
            <h2 className="mt-3 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-5xl">Fast. Private. Beautiful.</h2>
            <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">Built-in ad and pop-up blocking, Tor tabs next to your normal tabs, video download, an on-device password manager and a full-featured video player, in 22 languages.</p>
          </Reveal>
        </div>
        <div className="relative mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-8 [scrollbar-width:none] sm:mt-14 sm:gap-6 sm:px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))]">
          {screenshots.map((s, i) => (
            <Phone key={s.src} src={s.src} alt={s.alt} sizes="(min-width:640px) 260px, 220px" className={`w-[220px] shrink-0 snap-center sm:w-[260px] ${i % 2 ? "mt-6 sm:mt-8" : ""}`} />
          ))}
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="cv mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-brand-soft">How we build</p>
          <h2 className="mt-3 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-5xl">Privacy isn&apos;t a feature. It&apos;s the default.</h2>
        </Reveal>
        <ul className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {principles.map(([n, t, d], i) => (
            <li key={n}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="glass h-full rounded-3xl p-6">
                  <span className="text-sm font-medium tabular-nums text-brand-soft">{n}</span>
                  <h3 className="mt-5 text-lg font-semibold">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section id="faq" className="cv mx-auto max-w-3xl scroll-mt-24 px-5 pb-20 sm:pb-28">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-brand-soft">FAQ</p>
          <h2 className="mt-3 mb-8 text-balance text-3xl font-semibold tracking-tight sm:text-5xl">Common questions</h2>
          <Faq items={homeFaqs} />
        </Reveal>
      </section>

      {/* CTA */}
      <section className="cv mx-auto max-w-6xl px-5 pb-20 sm:pb-28">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-brand/20 via-surface to-brand-deep/20 p-8 text-center sm:rounded-[2.5rem] sm:p-16">
            <div aria-hidden className="grid-bg absolute inset-0 -z-10 opacity-60" />
            <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-5xl">Questions, feedback, or ideas?</h2>
            <p className="mx-auto mt-4 max-w-lg text-muted">We read every message. Say hello, report a bug, or tell us what to build next.</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="group mt-8 inline-flex max-w-full items-center gap-2 break-all rounded-full bg-brand px-6 py-3.5 font-semibold text-bg transition hover:brightness-110">{CONTACT_EMAIL} <Arrow /></a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
