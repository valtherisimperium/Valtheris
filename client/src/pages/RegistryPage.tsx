/**
 * RegistryPage — Imperial Dark Gothic style
 * Generic registry page with search + data table
 * Design: dark bg, red-accented table headers, search input with red focus ring
 */
import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import ParticleBackground from "@/components/ParticleBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export interface RegistryEntry {
  username: string;
  userId: string;
  category: string;
  issuedBy: string;
  issuedDate: string;
  reason: string;
  deepBan?: boolean;
}

interface RegistryPageProps {
  title: string;
  appealLabel?: string;
  entries: RegistryEntry[];
  columns?: string[];
}

const DEFAULT_COLUMNS = ["Username", "User ID", "Category", "Issued By", "Issued Date", "Reason"];

// Empty registry data
export const BLACKLIST_DATA: RegistryEntry[] = [];

export const SUSPENSIONS_DATA: RegistryEntry[] = [];

export const AUDITLOG_DATA: RegistryEntry[] = [];

export const GLOBALBANS_DATA: RegistryEntry[] = [];

export const GROUPBANS_DATA: RegistryEntry[] = [];

export default function RegistryPage({ title, appealLabel, entries, columns = DEFAULT_COLUMNS }: RegistryPageProps) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search.trim()) return entries;
    const q = search.toLowerCase();
    return entries.filter(
      (e) =>
        e.username.toLowerCase().includes(q) ||
        e.userId.toLowerCase().includes(q)
    );
  }, [search, entries]);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#0a0a0a" }}>
      <ParticleBackground />
      <Navbar />

      <main className="flex-1 relative z-10 pt-20 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Title */}
          <div className="text-center py-8">
            <h1
              className="font-cinzel font-bold tracking-widest text-4xl mb-2"
              style={{ color: "#fff", letterSpacing: "0.1em" }}
            >
              {title}
            </h1>
          </div>

          {/* Appeal Button */}
          {appealLabel && (
            <div className="flex justify-center mb-8">
              <button
                className="px-6 py-2 font-rajdhani font-semibold tracking-wider uppercase text-sm transition-all duration-200"
                style={{
                  border: "1px solid rgba(200,0,0,0.5)",
                  color: "rgba(255,255,255,0.8)",
                  background: "transparent",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(200,0,0,0.15)";
                  (e.currentTarget as HTMLButtonElement).style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                  (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.8)";
                }}
              >
                {appealLabel}
              </button>
            </div>
          )}

          {/* Search Input */}
          <div className="mb-8 flex justify-center">
            <div className="relative w-full max-w-2xl">
              <Search
                size={18}
                style={{
                  position: "absolute",
                  left: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "rgba(255,255,255,0.4)",
                  pointerEvents: "none",
                }}
              />
              <input
                type="text"
                placeholder="Search by Username or ID"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 font-rajdhani text-sm"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(200,0,0,0.3)",
                  color: "#fff",
                  outline: "none",
                  transition: "all 200ms",
                }}
                onFocus={(e) => {
                  (e.currentTarget as HTMLInputElement).style.background = "rgba(255,255,255,0.08)";
                  (e.currentTarget as HTMLInputElement).style.borderColor = "rgba(200,0,0,0.6)";
                  (e.currentTarget as HTMLInputElement).style.boxShadow = "0 0 12px rgba(200,0,0,0.2)";
                }}
                onBlur={(e) => {
                  (e.currentTarget as HTMLInputElement).style.background = "rgba(255,255,255,0.05)";
                  (e.currentTarget as HTMLInputElement).style.borderColor = "rgba(200,0,0,0.3)";
                  (e.currentTarget as HTMLInputElement).style.boxShadow = "none";
                }}
              />
            </div>
          </div>

          {/* Data Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr style={{ borderBottom: "2px solid rgba(200,0,0,0.4)" }}>
                  {columns.map((col) => (
                    <th
                      key={col}
                      className="px-4 py-3 text-left font-rajdhani font-semibold tracking-wider text-xs uppercase"
                      style={{ color: "rgba(200,0,0,0.9)" }}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={columns.length}
                      className="px-4 py-8 text-center font-rajdhani text-sm"
                      style={{ color: "rgba(255,255,255,0.5)" }}
                    >
                      No entries found
                    </td>
                  </tr>
                ) : (
                  filtered.map((entry, idx) => (
                    <tr
                      key={idx}
                      style={{
                        borderBottom: "1px solid rgba(200,0,0,0.15)",
                        transition: "background 200ms",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLTableRowElement).style.background = "rgba(200,0,0,0.08)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLTableRowElement).style.background = "transparent";
                      }}
                    >
                      {columns.map((col) => {
                        const key = col.toLowerCase().replace(/\s+/g, "");
                        let value = "";

                        if (key === "username") value = entry.username;
                        else if (key === "userid") value = entry.userId;
                        else if (key === "category") value = entry.category;
                        else if (key === "issuedby") value = entry.issuedBy;
                        else if (key === "issueddate") value = entry.issuedDate;
                        else if (key === "reason") value = entry.reason;
                        else if (key === "deepbl") value = entry.deepBan ? "●" : "";

                        return (
                          <td
                            key={key}
                            className="px-4 py-3 font-rajdhani text-sm"
                            style={{ color: "rgba(255,255,255,0.75)" }}
                          >
                            {key === "category" ? (
                              <span style={{ color: "rgba(200,0,0,0.8)" }}>{value}</span>
                            ) : (
                              value
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Entry Count */}
          <div className="text-right mt-6 font-rajdhani text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
            {filtered.length} / {entries.length} entries
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
