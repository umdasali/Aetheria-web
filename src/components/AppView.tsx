import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { apps, getApp, screenshots } from "@/lib/apps";
import { Phone } from "@/components/Phone";
import { Faq } from "@/components/Faq";
import { Arrow } from "@/components/Arrow";
import { JsonLd } from "@/components/JsonLd";
import { appLd, breadcrumbLd, faqLd, graph } from "@/lib/schema";
import { CONTACT_EMAIL } from "@/lib/site";

export function appMetadata(slug: string): Metadata {
  const app = getApp(slug);
  if (!app) return {};
  const url = `/apps/${app.slug}`;
  return {
    title: { absolute: app.seoTitle },
    description: app.seoDescription,
    keywords: app.keywords,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title: app.seoTitle, description: app.seoDescription, siteName: "ZiriVerse", images: [{ url: `/og/${app.slug}.png`, width: 1200, height: 630, alt: `${app.name} by ZiriVerse` }] },
    twitter: { card: "summary_large_image", title: app.seoTitle, description: app.seoDescription, images: [`/og/${app.slug}.png`] },
  };
}

export function AppView({ slug }: { slug: string }) {
  const app = getApp(slug);
  if (!app) notFound();
  const live = app.status === "live";
  const others = apps.filter((a) => a.slug !== app.slug);

  return (
    <>
      <JsonLd
        data={graph(
          appLd(app),
          breadcrumbLd([{ name: "ZiriVerse", path: "/" }, { name: "Apps", path: "/#apps" }, { name: app.name, path: `/apps/${app.slug}` }]),
          faqLd(app.faqs),
        )}
      />
      <article>
        <header className="relative isolate overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-40">
          <div aria-hidden className="grid-bg absolute inset-0 -z-10" />
          <div aria-hidden className="absolute -top-10 left-1/2 -z-10 size-72 -translate-x-1/2 rounded-full blur-[100px] sm:size-[520px]" style={{ background: `${app.accent}33` }} />
          <div className="mx-auto max-w-6xl px-5">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link href="/" className="hover:text-ink">ZiriVerse</Link></li>
                <li aria-hidden>/</li>
                <li><Link href="/#apps" className="hover:text-ink">Apps</Link></li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-ink">{app.name}</li>
              </ol>
            </nav>
            <div className={`grid items-center gap-12 ${app.slug === "ziri-browser" ? "lg:grid-cols-[1.2fr_0.8fr]" : ""}`}>
              <div>
                <Image src={app.icon} alt={`${app.name} app icon`} width={88} height={88} priority className="rounded-[1.4rem] shadow-xl" style={{ boxShadow: "0 10px 40px rgb(0 0 0 / .45)" }} />
                <span className="mt-6 inline-block rounded-full px-3 py-1 text-xs font-medium" style={{ background: live ? "rgb(52 211 153 / .15)" : `${app.accent}26`, color: live ? "#6ee7b7" : "var(--brand-soft)" }}>
                  {live ? "Live on Google Play" : "Coming soon"}
                </span>
                <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-6xl">{app.name}</h1>
                <p className="mt-4 max-w-2xl text-balance text-lg text-muted sm:text-xl">{app.tagline}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {live && app.playUrl ? (
                    <a href={app.playUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold text-bg transition hover:brightness-110">Get it on Google Play <Arrow /></a>
                  ) : (
                    <a href={`mailto:${CONTACT_EMAIL}?subject=Notify me: ${app.name}`} className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold text-bg transition hover:brightness-110">Notify me at launch <Arrow /></a>
                  )}
                  {app.privacyPath && (
                    <Link href={app.privacyPath} className="glass inline-flex items-center rounded-full px-6 py-3.5 font-semibold transition hover:bg-white/10">Privacy policy</Link>
                  )}
                  {app.privacyUrl && (
                    <a href={app.privacyUrl} target="_blank" rel="noopener noreferrer" className="glass inline-flex items-center rounded-full px-6 py-3.5 font-semibold transition hover:bg-white/10">Privacy policy</a>
                  )}
                </div>
              </div>
              {app.slug === "ziri-browser" && (
                <div className="relative mx-auto flex w-full max-w-[420px] justify-center gap-4">
                  <Phone src={screenshots[0].src} alt={screenshots[0].alt} priority sizes="(min-width:1024px) 220px, 42vw" className="w-[46%]" />
                  <Phone src={screenshots[2].src} alt={screenshots[2].alt} sizes="(min-width:1024px) 220px, 42vw" eager className="mt-10 w-[46%]" />
                </div>
              )}
            </div>
          </div>
        </header>

        <section className="mx-auto max-w-3xl px-5 py-12 sm:py-16" aria-labelledby="about">
          <h2 id="about" className="text-2xl font-semibold tracking-tight sm:text-3xl">About {app.name}</h2>
          {app.paragraphs.map((p) => <p key={p} className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{p}</p>)}
        </section>

        {app.highlights && (
          <section className="mx-auto max-w-6xl px-5 pb-16 sm:pb-24" aria-labelledby="why">
            <h2 id="why" className="text-2xl font-semibold tracking-tight sm:text-3xl">Why {app.name}</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {app.highlights.map((h) => (
                <li key={h.title} className="glass rounded-3xl p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-widest text-brand-soft">{h.label}</p>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight">{h.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{h.body}</p>
                  {h.stats && (
                    <dl className="mt-6 grid grid-cols-2 gap-3">
                      {h.stats.map((st) => (
                        <div key={st.label} className="rounded-2xl border border-line bg-white/[0.03] p-4">
                          <dd className="text-3xl font-semibold tabular-nums tracking-tight">{st.value}</dd>
                          <dt className="mt-1 text-xs text-muted">{st.label}</dt>
                        </div>
                      ))}
                    </dl>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mx-auto max-w-6xl px-5 pb-16 sm:pb-24" aria-labelledby="features">
          <h2 id="features" className="text-2xl font-semibold tracking-tight sm:text-3xl">Features</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {app.features.map((f) => (
              <li key={f.title} className="glass rounded-3xl p-6">
                <h3 className="font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {app.limits && (
          <section className="mx-auto max-w-3xl px-5 pb-16 sm:pb-24" aria-labelledby="limits">
            <div className="glass rounded-3xl p-6 sm:p-8">
              <h2 id="limits" className="text-xl font-semibold tracking-tight">Honest about limits</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-brand-soft">
                {app.limits.map((l) => <li key={l}>{l}</li>)}
              </ul>
            </div>
          </section>
        )}

        {app.slug === "ziri-browser" && (
          <section className="border-y border-line bg-surface py-16 sm:py-20" aria-labelledby="shots">
            <div className="mx-auto max-w-6xl px-5"><h2 id="shots" className="text-2xl font-semibold tracking-tight sm:text-3xl">Screenshots</h2></div>
            <div className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))]">
              {screenshots.map((s) => <Phone key={s.src} src={s.src} alt={s.alt} sizes="240px" className="w-[210px] shrink-0 snap-center sm:w-[240px]" />)}
            </div>
          </section>
        )}

        <section className="mx-auto max-w-3xl px-5 py-16 sm:py-24" aria-labelledby="faq">
          <h2 id="faq" className="mb-8 text-2xl font-semibold tracking-tight sm:text-3xl">{app.name} FAQ</h2>
          <Faq items={app.faqs} />
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-20" aria-labelledby="more">
          <h2 id="more" className="text-2xl font-semibold tracking-tight">More from ZiriVerse</h2>
          <ul className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/apps/${o.slug}`} className="group glass flex items-center gap-4 rounded-3xl p-5 transition hover:bg-white/5">
                  <Image src={o.icon} alt="" width={56} height={56} className="rounded-2xl" />
                  <div className="min-w-0"><p className="font-semibold">{o.name}</p><p className="truncate text-sm text-muted">{o.tagline}</p></div>
                  <span className="ml-auto text-muted"><Arrow /></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </>
  );
}
