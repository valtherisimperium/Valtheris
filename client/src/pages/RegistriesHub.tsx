/**
 * RegistriesHub — Imperial Dark Gothic style
 * Hub page with registry navigation cards
 * Design: dark bg with particle canvas, centered card grid, red accent borders
 */
import { Link } from "wouter";
import ParticleBackground from "@/components/ParticleBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const REGISTRIES = [
  {
    label: "BLACKLISTS",
    href: "/registries/blacklist",
    description: "Permanently banned individuals",
  },
  {
    label: "SUSPENSIONS",
    href: "/registries/suspensions",
    description: "Temporarily suspended members",
  },
  {
    label: "AUDIT LOG",
    href: "/registries/auditlog",
    description: "Administrative action records",
  },
  {
    label: "GLOBAL BANS",
    href: "/registries/globalbans",
    description: "Empire-wide ban registry",
  },
  {
    label: "GROUP BANS",
    href: "/registries/groupbans",
    description: "Group-specific ban records",
  },
];

export default function RegistriesHub() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#0a0a0a" }}>
      <ParticleBackground />
      <Navbar />

      <main className="flex-1 relative z-10 flex flex-col items-center justify-center pt-24 pb-16 px-4">
        {/* Title */}
        <div className="text-center mb-12">
          <h1
            className="font-cinzel font-bold tracking-widest uppercase mb-2"
            style={{
              fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
              color: "#fff",
              letterSpacing: "0.25em",
            }}
          >
            REDIRECT TO
          </h1>
          <div
            className="mx-auto"
            style={{
              height: "2px",
              width: "80px",
              background: "linear-gradient(90deg, transparent, rgba(200,0,0,0.8), transparent)",
            }}
          />
        </div>

        {/* Registry Cards */}
        <div className="w-full max-w-4xl">
          {/* Top row: 3 cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            {REGISTRIES.slice(0, 3).map((reg) => (
              <RegistryCard key={reg.label} {...reg} />
            ))}
          </div>
          {/* Bottom row: 2 cards centered */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
            {REGISTRIES.slice(3).map((reg) => (
              <RegistryCard key={reg.label} {...reg} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function RegistryCard({
  label,
  href,
  description,
}: {
  label: string;
  href: string;
  description: string;
}) {
  return (
    <Link href={href}>
      <div
        className="registry-card rounded-sm flex flex-col items-center justify-center py-10 px-6 gap-2 select-none"
        style={{ minHeight: "120px" }}
      >
        <span
          className="font-cinzel font-semibold tracking-widest text-sm uppercase text-center"
          style={{ color: "rgba(255,255,255,0.88)", letterSpacing: "0.18em" }}
        >
          {label}
        </span>
        <span
          className="font-rajdhani text-xs text-center"
          style={{ color: "rgba(255,255,255,0.35)" }}
        >
          {description}
        </span>
      </div>
    </Link>
  );
}
