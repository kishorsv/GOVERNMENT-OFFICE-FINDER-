import { ExternalLink, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Logo } from "../brand/Logo";
import { Disclaimer } from "../ui/Disclaimer";

export function Footer() {
  return (
    <footer className="mt-auto bg-navy-950 text-white">
      <div className="container-civic py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              Find the right government service. Find the right office. Independent civic information, intelligently
              connected.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-[11px] font-semibold text-white/75">
              <ShieldCheck className="h-3.5 w-3.5 text-mint-400" aria-hidden /> Independent Civic Information Platform
            </p>
          </div>

          <FooterCol
            title="Explore"
            links={[
              { label: "Home", href: "/" },
              { label: "Find Offices", href: "/offices" },
              { label: "Government Services", href: "/services" },
              { label: "Departments", href: "/departments" },
              { label: "Map", href: "/map" }
            ]}
          />
          <FooterCol
            title="Resources"
            links={[
              { label: "Government Updates", href: "/updates" },
              { label: "AI Assistant", href: "/ai" },
              { label: "Where Should I Go?", href: "/where-should-i-go" },
              { label: "Emergency Services", href: "/emergency" },
              { label: "My CivicFind", href: "/dashboard" }
            ]}
          />
          <FooterCol
            title="Platform"
            links={[
              { label: "About", href: "/about" },
              { label: "Accessibility", href: "/accessibility" },
              { label: "Privacy", href: "/privacy" },
              { label: "Terms", href: "/terms" }
            ]}
          />
        </div>

        <div className="mt-12 grid gap-6 border-t border-white/10 pt-8 lg:grid-cols-2">
          <Disclaimer compact />
          <div className="text-sm leading-relaxed text-white/55">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/70">Verification & sources</h4>
            <p className="mt-2">
              Every office, service and update on CivicFind carries a verification status — Verified, Needs Review, or
              Unverified — with the source, source organisation and last-verified date shown. Nothing is presented as
              official without a chain back to a government source.
            </p>
            <a
              href="https://www.india.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-mint-400 hover:text-mint-300"
            >
              National Portal of India <ExternalLink className="h-3 w-3" aria-hidden />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} CivicFind. Not a government website.</p>
          <p>Government information may change — always verify through official sources.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h4 className="text-xs font-bold uppercase tracking-widest text-white/70">{title}</h4>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className="text-sm text-white/60 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
