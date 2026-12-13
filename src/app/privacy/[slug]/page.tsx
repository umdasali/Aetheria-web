import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { getPolicy, policies, type Block } from "@/lib/policies";
import { breadcrumbLd, graph } from "@/lib/schema";
import { abs, CONTACT_EMAIL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return policies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPolicy((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/privacy/${p.slug}` },
    openGraph: { type: "article", url: `/privacy/${p.slug}`, title: p.title, description: p.description, images: [{ url: `/og/${p.slug}.png`, width: 1200, height: 630, alt: p.title }] },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: [`/og/${p.slug}.png`] },
  };
}

function Email({ text }: { text: string }) {
  const parts = text.split(CONTACT_EMAIL);
  return (
    <>
      {parts.map((t, i) => (
        <span key={i}>
          {t}
          {i < parts.length - 1 && <a href={`mailto:${CONTACT_EMAIL}`} className="text-ink underline underline-offset-4">{CONTACT_EMAIL}</a>}
        </span>
      ))}
    </>
  );
}

/** Renders **bold** segments and auto-links the contact email. */
function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((t, i) =>
        t.startsWith("**") ? <strong key={i} className="font-semibold text-ink">{t.slice(2, -2)}</strong> : <Email key={i} text={t} />,
      )}
    </>
  );
}

function Render({ b }: { b: Block }) {
  if ("p" in b) return <p className="mt-3 leading-relaxed text-muted"><Inline text={b.p} /></p>;
  if ("ul" in b)
    return (
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-brand-soft">
        {b.ul.map((li) => <li key={li}><Inline text={li} /></li>)}
      </ul>
    );
  return (
    <div className="mt-4 overflow-hidden rounded-2xl border border-line">
      <table className="w-full border-collapse text-left text-sm max-sm:block">
        <thead className="bg-white/5 max-sm:hidden">
          <tr>{b.table.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-line max-sm:block">
          {b.table.rows.map(([a, c]) => (
            <tr key={a} className="align-top max-sm:block max-sm:p-4">
              <th scope="row" className="w-1/3 px-4 py-3 font-medium max-sm:block max-sm:w-auto max-sm:p-0 max-sm:text-base">{a}</th>
              <td className="px-4 py-3 leading-relaxed text-muted max-sm:mt-1.5 max-sm:block max-sm:p-0">{c}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function PolicyPage({ params }: Props) {
  const p = getPolicy((await params).slug);
  if (!p) notFound();
  return (
    <>
      <JsonLd
        data={graph(
          { "@type": "WebPage", "@id": abs(`/privacy/${p.slug}#page`), url: abs(`/privacy/${p.slug}`), name: p.title, description: p.description, dateModified: p.isoUpdated, inLanguage: "en", isPartOf: { "@id": abs("/#website") } },
          breadcrumbLd([{ name: "ZiriVerse", path: "/" }, { name: "Privacy", path: "/privacy" }, { name: p.appName, path: `/privacy/${p.slug}` }]),
        )}
      />
      <article className="mx-auto max-w-3xl px-5 pb-24 pt-28 sm:pt-36">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-ink">ZiriVerse</Link></li>
            <li aria-hidden>/</li>
            <li><Link href="/privacy" className="hover:text-ink">Privacy</Link></li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ink">{p.appName}</li>
          </ol>
        </nav>
        <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">{p.title}</h1>
        <p className="mt-4 text-sm text-muted">
          {p.dateLine ?? `Effective ${p.effective}`}
          {p.meta && <><br />{p.meta}</>}
        </p>
        <p className="mt-8 text-lg leading-relaxed text-muted"><Inline text={p.intro} /></p>

        {p.summary && (
          <aside className="glass mt-8 rounded-3xl p-6" aria-labelledby="short">
            <h2 id="short" className="text-lg font-semibold">In short</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-brand-soft">
              {p.summary.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </aside>
        )}

        {p.sections.map((s) => (
          <section key={s.h} className="mt-10 border-t border-line pt-8">
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{s.h}</h2>
            {s.blocks.map((b, i) => <Render key={i} b={b} />)}
          </section>
        ))}
      </article>
    </>
  );
}
