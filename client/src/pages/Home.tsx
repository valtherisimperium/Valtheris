/**
 * Home — Imperial Dark Gothic style
 * Hero section with particle background, org name, tagline, CTA
 * Design: full-screen dark canvas bg, Cinzel heading, red accent, animated entrance
 */
import { Link } from "wouter";
import ParticleBackground from "@/components/ParticleBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const LOGO_URL = "/manus-storage/valtheris-logo-transparent_4b3bb423.png";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#0a0a0a" }}>
      <ParticleBackground />
      <Navbar />

      {/* Hero Section */}
      <section
        className="relative z-10 flex flex-col items-center justify-center text-center"
        style={{ minHeight: "100vh", paddingTop: "48px" }}
      >
        {/* Logo */}
        <img
          src={LOGO_URL}
          alt="Valtheris Imperium"
          className="mb-6"
          style={{
            height: "90px",
            width: "90px",
            objectFit: "contain",
            filter: "drop-shadow(0 0 24px rgba(200,0,0,0.4))",
            animation: "fadeInDown 0.8s cubic-bezier(0.23,1,0.32,1) both",
          }}
        />

        {/* Main Title */}
        <h1
          className="font-cinzel font-black uppercase tracking-widest imperial-glow"
          style={{
            fontSize: "clamp(1.8rem, 6vw, 4rem)",
            color: "#ffffff",
            letterSpacing: "0.2em",
            lineHeight: 1.1,
            animation: "fadeInUp 0.9s 0.1s cubic-bezier(0.23,1,0.32,1) both",
          }}
        >
          VALTHERIS IMPERIUM
        </h1>

        {/* Tagline */}
        <p
          className="font-rajdhani font-medium tracking-widest uppercase mt-3"
          style={{
            fontSize: "clamp(0.85rem, 2vw, 1.1rem)",
            color: "rgba(200,0,0,0.85)",
            letterSpacing: "0.35em",
            animation: "fadeInUp 0.9s 0.2s cubic-bezier(0.23,1,0.32,1) both",
          }}
        >
          HONOR
        </p>

        {/* Divider */}
        <div
          className="my-6"
          style={{
            height: "1px",
            width: "120px",
            background: "linear-gradient(90deg, transparent, rgba(200,0,0,0.7), transparent)",
            animation: "fadeIn 1s 0.3s both",
          }}
        />

        {/* CTA Buttons */}
        <div
          className="flex gap-4 flex-wrap justify-center"
          style={{ animation: "fadeInUp 0.9s 0.35s cubic-bezier(0.23,1,0.32,1) both" }}
        >
          <Link href="/registries/hub">
            <button
              className="font-rajdhani font-semibold tracking-widest text-sm uppercase px-8 py-3 transition-all duration-200 active:scale-95"
              style={{
                border: "1px solid rgba(200,0,0,0.6)",
                color: "#fff",
                background: "rgba(200,0,0,0.15)",
                letterSpacing: "0.18em",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(200,0,0,0.3)";
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(200,0,0,0.9)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 20px rgba(200,0,0,0.25)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(200,0,0,0.15)";
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(200,0,0,0.6)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
              }}
            >
              REGISTRIES
            </button>
          </Link>
          <a
            href="https://www.roblox.com/communities/673988637/Valtheris-Imperium#!/about"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button
              className="font-rajdhani font-semibold tracking-widest text-sm uppercase px-8 py-3 transition-all duration-200 active:scale-95"
              style={{
                border: "1px solid rgba(255,255,255,0.2)",
                color: "rgba(255,255,255,0.75)",
                background: "transparent",
                letterSpacing: "0.18em",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.45)";
                (e.currentTarget as HTMLButtonElement).style.color = "#fff";
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.05)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.2)";
                (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.75)";
                (e.currentTarget as HTMLButtonElement).style.background = "transparent";
              }}
            >
              JOIN US
            </button>
          </a>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          style={{ animation: "fadeIn 1s 1s both" }}
        >
          <div
            style={{
              width: "1px",
              height: "40px",
              background: "linear-gradient(to bottom, rgba(200,0,0,0.6), transparent)",
              animation: "scrollPulse 2s ease-in-out infinite",
            }}
          />
        </div>
      </section>

      {/* About Section */}
      <section
        className="relative z-10 py-24 px-6"
        style={{
          background: "rgba(10,10,10,0.95)",
          borderTop: "1px solid rgba(200,0,0,0.15)",
        }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <p
                className="font-rajdhani font-semibold tracking-widest uppercase text-xs mb-3"
                style={{ color: "rgba(200,0,0,0.8)", letterSpacing: "0.3em" }}
              >
                Who We Are
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {[
                { title: "Structure", desc: "" },
                { title: "Community", desc: "" },
                { title: "Development", desc: "" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-5"
                  style={{
                    border: "1px solid rgba(255,255,255,0.07)",
                    background: "rgba(255,255,255,0.025)",
                    borderLeft: "3px solid rgba(200,0,0,0.5)",
                  }}
                >
                  <h3
                    className="font-cinzel font-semibold mb-2 text-sm tracking-wider"
                    style={{ color: "rgba(255,255,255,0.85)" }}
                  >
                    {item.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.4; transform: scaleY(1); }
          50% { opacity: 1; transform: scaleY(1.3); }
        }
      `}</style>
    </div>
  );
}
