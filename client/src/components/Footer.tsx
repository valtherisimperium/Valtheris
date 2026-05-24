/**
 * Footer — Imperial Dark Gothic style
 * 4-column link section with logo, managed-by note
 * Design: very dark bg, subtle red top border, Rajdhani font
 */
const LOGO_URL = "/manus-storage/valtheris-logo-transparent_4b3bb423.png";

const FOOTER_SECTIONS = [
  {
    title: "Contact",
    links: [
      { label: "Recruitment Discord", href: "https://discord.gg/4P2f9xNB5C" },
    ],
  },
  {
    title: "Groups",
    links: [
      { label: "Valtheris Imperium", href: "https://www.roblox.com/communities/673988637/Valtheris-Imperium#!/about" },
    ],
  },
  {
    title: "Places",
    links: [],
  },
  {
    title: "Socials",
    links: [],
  },
];

export default function Footer() {
  return (
    <footer
      className="relative z-10 mt-auto"
      style={{
        background: "rgba(6,6,6,0.98)",
        borderTop: "1px solid rgba(200,0,0,0.2)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Logo + Managed By */}
          <div className="flex flex-col items-center md:items-start gap-3 min-w-[160px]">
            <img
              src={LOGO_URL}
              alt="Valtheris Imperium"
              className="h-14 w-14 object-contain"
              style={{ filter: "brightness(0.9)" }}
            />
            <p
              className="text-center md:text-left font-rajdhani text-xs leading-relaxed"
              style={{ color: "rgba(255,255,255,0.4)", maxWidth: "140px" }}
            >
              Managed by the Systems Department. Contact us to report any issues.
            </p>
          </div>

          {/* Link Columns */}
          <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-6">
            {FOOTER_SECTIONS.map((section) => (
              <div key={section.title}>
                <h4
                  className="font-rajdhani font-semibold tracking-widest text-xs uppercase mb-3"
                  style={{ color: "rgba(255,255,255,0.6)" }}
                >
                  {section.title}
                </h4>
                <ul className="space-y-1.5">
                  {section.links.length > 0 ? (
                    section.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-rajdhani text-sm transition-colors duration-150"
                          style={{ color: "rgba(255,255,255,0.45)" }}
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLAnchorElement).style.color = "rgba(220,50,50,0.9)";
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.45)";
                          }}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))
                  ) : (
                    <li style={{ color: "rgba(255,255,255,0.2)", fontSize: "0.875rem" }}>—</li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-8 pt-4 text-center font-rajdhani text-xs tracking-wider"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.05)",
            color: "rgba(255,255,255,0.2)",
          }}
        >
          We are committed to safe and secure browsing for all. We collect no data whatsoever.
        </div>
      </div>
    </footer>
  );
}
