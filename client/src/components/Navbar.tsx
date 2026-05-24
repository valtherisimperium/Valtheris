/**
 * Navbar — Imperial Dark Gothic style
 * Fixed top navigation with logo, org name, and dropdown menus
 * Design: dark bg with subtle red border-bottom, Cinzel font for org name
 */
import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ChevronDown } from "lucide-react";

const LOGO_URL = "/manus-storage/valtheris-logo-transparent_4b3bb423.png";

interface DropdownItem {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href?: string;
  dropdown?: DropdownItem[];
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Registries",
    dropdown: [
      { label: "Hub", href: "/registries/hub" },
      { label: "Blacklists", href: "/registries/blacklist" },
      { label: "Suspensions", href: "/registries/suspensions" },
      { label: "Audit Log", href: "/registries/auditlog" },
      { label: "Global Bans", href: "/registries/globalbans" },
      { label: "Group Bans", href: "/registries/groupbans" },
    ],
  },
  {
    label: "About",
    dropdown: [
      { label: "Organization", href: "/about/organization" },
      { label: "Contact", href: "/about/contact" },
    ],
  },
];

function DropdownMenu({ items, isOpen }: { items: DropdownItem[]; isOpen: boolean }) {
  return (
    <div
      className="absolute top-full left-0 mt-0 min-w-[200px] z-50 overflow-hidden"
      style={{
        background: "rgba(10,10,10,0.98)",
        border: "1px solid rgba(200,0,0,0.3)",
        borderTop: "none",
        boxShadow: "0 8px 32px rgba(0,0,0,0.8)",
        opacity: isOpen ? 1 : 0,
        maxHeight: isOpen ? "500px" : "0px",
        transform: isOpen ? "scaleY(1)" : "scaleY(0.95)",
        transformOrigin: "top",
        transition: "all 200ms cubic-bezier(0.23,1,0.32,1)",
        pointerEvents: isOpen ? "auto" : "none",
        visibility: isOpen ? "visible" : "hidden",
      }}
    >
      {items.map((item) => (
        <Link key={item.href} href={item.href}>
          <div
            className="px-4 py-3 text-sm font-rajdhani font-medium tracking-wider uppercase transition-all duration-150 cursor-pointer"
            style={{ 
              color: "rgba(255,255,255,0.8)",
              borderLeft: "3px solid transparent"
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.background = "rgba(200,0,0,0.2)";
              (e.currentTarget as HTMLDivElement).style.color = "#fff";
              (e.currentTarget as HTMLDivElement).style.borderLeftColor = "rgba(200,0,0,0.8)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.background = "transparent";
              (e.currentTarget as HTMLDivElement).style.color = "rgba(255,255,255,0.8)";
              (e.currentTarget as HTMLDivElement).style.borderLeftColor = "transparent";
            }}
          >
            {item.label}
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [location] = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setOpenMenu(null);
  }, [location]);

  const toggleMenu = (label: string) => {
    setOpenMenu(openMenu === label ? null : label);
  };

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 flex items-center h-12"
      style={{
        background: "rgba(8,8,8,0.98)",
        borderBottom: "1px solid rgba(200,0,0,0.2)",
        backdropFilter: "blur(8px)",
      }}
    >
      {/* Logo + Name */}
      <Link href="/">
        <div className="flex items-center gap-2.5 px-4 h-full" style={{ minWidth: 0 }}>
          <img
            src={LOGO_URL}
            alt="Valtheris Imperium Logo"
            className="h-7 w-7 object-contain"
            style={{ filter: "brightness(1.1)" }}
          />
          <span
            className="font-cinzel font-semibold tracking-widest text-sm whitespace-nowrap"
            style={{ color: "rgba(255,255,255,0.9)", letterSpacing: "0.15em" }}
          >
            VALTHERIS IMPERIUM
          </span>
        </div>
      </Link>

      {/* Divider */}
      <div className="h-5 w-px mx-2" style={{ background: "rgba(255,255,255,0.1)" }} />

      {/* Nav Items */}
      <div className="flex items-center h-full">
        {NAV_ITEMS.map((item) => {
          const isOpen = openMenu === item.label;
          const isActive = item.href
            ? location === item.href
            : item.dropdown?.some((d) => location === d.href);

          if (item.dropdown) {
            return (
              <div
                key={item.label}
                className="relative h-full flex items-center"
                ref={dropdownRef}
              >
                <button
                  className="flex items-center gap-1 px-4 h-full font-rajdhani font-semibold tracking-widest text-sm uppercase transition-all duration-150"
                  style={{
                    color: isOpen || isActive ? "#fff" : "rgba(255,255,255,0.65)",
                    borderBottom: (isOpen || isActive) ? "2px solid rgba(200,0,0,0.8)" : "2px solid transparent",
                    background: isOpen ? "rgba(200,0,0,0.1)" : "transparent",
                  }}
                  onClick={() => toggleMenu(item.label)}
                  onMouseEnter={(e) => {
                    if (!isOpen) {
                      (e.currentTarget as HTMLButtonElement).style.color = "#fff";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isOpen) {
                      (e.currentTarget as HTMLButtonElement).style.color = isActive ? "#fff" : "rgba(255,255,255,0.65)";
                    }
                  }}
                >
                  {item.label}
                  <ChevronDown
                    size={13}
                    style={{
                      transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)",
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  />
                </button>
                <DropdownMenu 
                  items={item.dropdown} 
                  isOpen={isOpen}
                />
              </div>
            );
          }

          return (
            <Link key={item.label} href={item.href!}>
              <div
                className="flex items-center px-4 h-full font-rajdhani font-semibold tracking-widest text-sm uppercase transition-all duration-150"
                style={{
                  color: isActive ? "#fff" : "rgba(255,255,255,0.65)",
                  borderBottom: isActive ? "2px solid rgba(200,0,0,0.8)" : "2px solid transparent",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.color = isActive ? "#fff" : "rgba(255,255,255,0.65)";
                }}
              >
                {item.label}
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
