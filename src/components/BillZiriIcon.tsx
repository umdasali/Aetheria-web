export function BillZiriIcon({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 108 108" role="img" aria-label="BillZiri icon" className="rounded-[22%]">
      <defs>
        <linearGradient id="bz" x1="0" y1="0" x2="108" y2="108" gradientUnits="userSpaceOnUse">
          <stop stopColor="#26B5F6" />
          <stop offset="1" stopColor="#4E4CE6" />
        </linearGradient>
      </defs>
      <rect width="108" height="108" fill="url(#bz)" />
      <circle cx="54" cy="54" r="30" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="2.5" />
      <path d="M43,38 V70 M43,38 H55 A8.5,8.5 0 0 1 55,55 H43 M43,55 H57.5 A7.5,7.5 0 0 1 57.5,70 H43" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="73" cy="31" r="3.5" fill="#fff" />
    </svg>
  );
}
