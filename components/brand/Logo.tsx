import Link from "next/link";

export function Logo({ dark = false, size = "md" }: { dark?: boolean; size?: "md" | "lg" }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5" aria-label="CivicFind home">
      <span
        className={`relative flex items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-primary-800 text-white shadow-glow transition-transform duration-300 group-hover:scale-105 ${
          size === "lg" ? "h-11 w-11" : "h-9 w-9"
        }`}
        aria-hidden
      >
        <svg viewBox="0 0 24 24" fill="none" className={size === "lg" ? "h-6 w-6" : "h-5 w-5"}>
          {/* tricolor accent */}
          <rect x="7" y="2.5" width="10" height="2.2" rx="1.1" fill="#F28D42" />
          <rect x="7" y="10.5" width="10" height="2.2" rx="1.1" fill="#fff" />
          <rect x="7" y="18.5" width="10" height="2.2" rx="1.1" fill="#17A06E" />
          {/* landmark pediment */}
          <path d="M5 8.5L12 4.5L19 8.5V10H5V8.5Z" fill="currentColor" fillOpacity="0.9" />
          <path d="M6.5 10h3v5h-3v-5Zm4 0h3v5h-3v-5Zm4 0h3v5h-3v-5Z" fill="currentColor" fillOpacity="0.75" />
          <rect x="6" y="15.5" width="12" height="1.6" rx="0.8" fill="currentColor" fillOpacity="0.9" />
        </svg>
        <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-white bg-mint-500" />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`flex items-center gap-1.5 font-display font-extrabold tracking-tight ${dark ? "text-white" : "text-navy-900"} ${size === "lg" ? "text-xl" : "text-lg"}`}>
          <span>Civic<span className="text-primary-600">Pulse</span></span>
          <span className="rounded-md bg-gradient-to-r from-primary-600 to-mint-600 px-1.5 py-0.5 text-[9.5px] font-black uppercase text-white shadow-2xs">
            AI
          </span>
        </span>
        <span className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.12em] ${dark ? "text-white/60" : "text-navy-400"}`}>
          Gov Office Finder 2.0
        </span>
      </span>
    </Link>
  );
}
