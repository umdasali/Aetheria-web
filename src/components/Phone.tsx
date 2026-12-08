import Image from "next/image";

export function Phone({ src, alt, className = "", priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={`relative aspect-[9/16.6] rounded-[2.4rem] border border-white/15 bg-black p-[7px] shadow-2xl shadow-black/60 ring-1 ring-black ${className}`}>
      <div className="relative h-full w-full overflow-hidden rounded-[1.9rem] bg-neutral-900">
        <Image src={src} alt={alt} fill sizes="280px" priority={priority} className="object-cover object-top" />
        <div className="absolute left-1/2 top-2 h-4 w-14 -translate-x-1/2 rounded-full bg-black/90" />
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-[2.4rem] bg-gradient-to-tr from-white/0 via-white/5 to-white/15" />
    </div>
  );
}
