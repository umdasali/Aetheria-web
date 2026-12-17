import Image from "next/image";

export function Phone({
  src, alt, className = "", priority = false, eager = false, sizes = "260px",
}: { src: string; alt: string; className?: string; priority?: boolean; eager?: boolean; sizes?: string }) {
  return (
    <div className={`relative aspect-[9/16.6] rounded-[2.2rem] border border-white/15 bg-black p-[6px] shadow-2xl shadow-black/60 ${className}`}>
      <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] bg-neutral-900">
        <Image src={src} alt={alt} fill sizes={sizes} quality={70} priority={priority} loading={eager ? "eager" : undefined} className="object-cover object-top" />
        <div aria-hidden className="absolute left-1/2 top-2 h-3.5 w-12 -translate-x-1/2 rounded-full bg-black/90" />
      </div>
    </div>
  );
}
