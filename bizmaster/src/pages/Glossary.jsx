import { useState } from "react";
import { GLOSSARY } from "../data/businessData";

const CATS = ["All", ...new Set(GLOSSARY.map(g => g.category))];
const CAT_COLORS = { Finance: "badge-gold", Marketing: "badge-pink", Legal: "badge-blue", Strategy: "badge-green" };

export default function Glossary() {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [expanded, setExpanded] = useState(null);

  const filtered = GLOSSARY.filter(g => {
    const matchCat = cat === "All" || g.category === cat;
    const matchSearch = !search || g.term.toLowerCase().includes(search.toLowerCase()) || g.definition.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Glossary</h1>
        <p className="page-sub">{GLOSSARY.length} essential business terms</p>
      </div>

      <input className="input" placeholder="🔍 Search terms..." value={search} onChange={e => setSearch(e.target.value)} style={{ marginBottom: 12 }} />

      <div style={{ display: "flex", gap: 8, overflowX: "auto", marginBottom: 20, paddingBottom: 4 }}>
        {CATS.map(c => (
          <button key={c} onClick={() => setCat(c)} style={{
            flexShrink: 0, padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: 700,
            background: cat === c ? "var(--gold)" : "var(--bg3)",
            color: cat === c ? "#07080a" : "var(--text2)",
            border: cat === c ? "none" : "1px solid var(--border)", cursor: "pointer"
          }}>
            {c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">🔍</div>
          <div className="empty-text">No terms match your search.</div>
        </div>
      ) : (
        filtered.map((g, i) => (
          <div key={g.term} className="card" style={{ marginBottom: 8, cursor: "pointer" }} onClick={() => setExpanded(expanded === g.term ? null : g.term)}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: 15, color: "var(--gold2)", marginBottom: 4 }}>{g.term}</div>
                <span className={`badge ${CAT_COLORS[g.category] || "badge-blue"}`}>{g.category}</span>
              </div>
              <div style={{ fontSize: 18, color: "var(--text3)", transform: expanded === g.term ? "rotate(90deg)" : "none", transition: "transform 0.2s" }}>›</div>
            </div>
            {expanded === g.term && (
              <div style={{ marginTop: 12, padding: "12px 14px", background: "var(--bg3)", borderRadius: 10, fontSize: 14, color: "var(--text2)", lineHeight: 1.7, borderLeft: "3px solid var(--gold)" }}>
                {g.definition}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}
