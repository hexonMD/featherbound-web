"use client";
import { useState } from "react";

type Item = { slug: string; common: string; image: string; price: number; regions: ("na" | "eu")[] };

const PAGE_SIZE = 24;
const REGIONS = [
  ["all", "All birds"],
  ["na", "North America"],
  ["eu", "Europe"],
  ["row", "Rest of world"],
] as const;

export default function StoreGrid({ items }: { items: Item[] }) {
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [q, setQ] = useState("");
  const [region, setRegion] = useState<"all" | "na" | "eu" | "row">("all");
  const query = q.trim().toLowerCase();
  const byRegion =
    region === "all"
      ? items
      : region === "row"
        ? items.filter((i) => i.regions.length === 0)
        : items.filter((i) => i.regions.includes(region));
  const shown = query ? byRegion.filter((i) => i.common.toLowerCase().includes(query)) : byRegion;

  return (
    <>
      {/* Location filter — narrow the ~10k plates to a region so it's browsable, not just searchable. */}
      <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
        {REGIONS.map(([key, label]) => (
          <button
            key={key}
            aria-pressed={region === key}
            onClick={() => {
              setRegion(key);
              setLimit(PAGE_SIZE);
            }}
            style={{
              padding: "6px 13px",
              borderRadius: 20,
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "inherit",
              border: region === key ? "1px solid var(--accent)" : "1px solid var(--hairline)",
              background: region === key ? "var(--accent)" : "transparent",
              color: region === key ? "#fff" : "var(--ink-2)",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <input
        value={q}
        type="search"
        onChange={(e) => {
          setQ(e.target.value);
          setLimit(PAGE_SIZE);
        }}
        placeholder={`Search ${items.length.toLocaleString()} birds…`}
        aria-label="Search birds"
        style={{
          width: "100%",
          maxWidth: 440,
          padding: "12px 16px",
          borderRadius: 12,
          border: "1px solid var(--hairline)",
          fontSize: 16,
          fontFamily: "inherit",
          background: "var(--surface, #fff)",
          color: "var(--ink)",
        }}
      />
      <div role="status" style={{ color: "var(--ink-2)", fontSize: 13, margin: "8px 0 20px" }}>
        {shown.length.toLocaleString()} {shown.length === 1 ? "bird" : "birds"}
      </div>

      <div className="prints">
        {shown.slice(0, limit).map((i) => (
          <a key={i.slug} className="print" href={`/print/${i.slug}`}>
            <div className="frame">
              <img src={i.image} alt={i.common} loading="lazy" />
            </div>
            <div className="meta">
              <div className="name">{i.common}</div>
              <div className="price">from ${i.price}</div>
            </div>
          </a>
        ))}
      </div>

      {shown.length > limit && (
        <button className="more-prints" onClick={() => setLimit((n) => n + PAGE_SIZE)}>
          Show {Math.min(PAGE_SIZE, shown.length - limit)} more
        </button>
      )}
      {shown.length === 0 && (
        <p style={{ color: "var(--ink-2)", fontSize: 14, marginTop: 22 }}>
          No bird matches “{q}”. Try a different name.
        </p>
      )}
    </>
  );
}
