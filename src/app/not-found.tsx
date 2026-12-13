import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 pb-24 pt-40 text-center">
      <p className="text-sm font-medium uppercase tracking-widest text-brand-soft">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Page not found</h1>
      <p className="mt-4 text-muted">The page you are looking for does not exist or has moved.</p>
      <Link href="/" className="mt-8 rounded-full bg-brand px-6 py-3.5 font-semibold text-bg transition hover:brightness-110">Back to home</Link>
    </div>
  );
}
