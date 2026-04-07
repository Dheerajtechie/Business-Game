import { useApp } from "../context/AppContext";
import { MODULES } from "../data/businessData";

const QUOTES = [
  "Business is not just about making money. It's about making a difference. — Ratan Tata",
  "If you don't build your dream, someone will hire you to build theirs. — Tony Gaskins",
  "The biggest risk is not taking any risk. — Mark Zuckerberg",
  "Pursue excellence, and success will follow. — 3 Idiots (Chatur's nemesis said it right)",
  "Dhanda karo, naukri nahi. — Every successful Indian entrepreneur",
];

export default function Home({ onGoLearn }) {
  const { xp, level, levelProgress, completedLessons } = useApp();
  const quote = QUOTES[new Date().getDay() % QUOTES.length];
  const totalLessons = MODULES.reduce((s, m) => s + m.lessons.length, 0);
  const done = completedLessons.length;
  const pct = Math.round((done / totalLessons) * 100);

  const getLevelTitle = (l) => {
    if (l < 2) return "Intern";
    if (l < 4) return "Startup Founder";
    if (l < 6) return "CEO";
    if (l < 9) return "Tycoon";
    return "Business Legend";
  };

  return (
    <div className="page" style={{ paddingTop: 24 }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 12, color: "var(--gold)", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>
          Welcome Back
        </div>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 36, lineHeight: 1.1 }}>
          Dheeraj's<br />
          <span style={{ color: "var(--gold2)" }}>Business Academy</span>
        </h1>
      </div>

      {/* XP Card */}
      <div className="card card-gold xp-glow" style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 11, color: "var(--gold)", fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase" }}>Level {level}</div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 28, color: "var(--gold2)", lineHeight: 1.1 }}>{getLevelTitle(level)}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 24, color: "var(--gold2)" }}>{xp.toLocaleString()}</div>
            <div style={{ fontSize: 11, color: "var(--text3)" }}>XP Total</div>
          </div>
        </div>
        <div style={{ fontSize: 11, color: "var(--text2)", marginBottom: 6, display: "flex", justifyContent: "space-between" }}>
          <span>Level {level} Progress</span>
          <span style={{ color: "var(--gold)" }}>{levelProgress}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${levelProgress}%` }} />
        </div>
      </div>

      {/* Overall Progress */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Course Progress</div>
          <span className="badge badge-gold">{pct}% complete</span>
        </div>
        <div style={{ fontSize: 13, color: "var(--text2)", marginBottom: 8 }}>{done} of {totalLessons} lessons done</div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>

      {/* Quote */}
      <div style={{ background: "var(--bg3)", border: "1px solid var(--border2)", borderRadius: 12, padding: "14px 16px", marginBottom: 20 }}>
        <div style={{ fontSize: 10, color: "var(--gold)", fontWeight: 700, letterSpacing: 1.5, marginBottom: 6 }}>TODAY'S WISDOM</div>
        <div style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.7, fontStyle: "italic" }}>"{quote}"</div>
      </div>

      {/* Quick Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
        <MiniStat label="Lessons" value={done} icon="📚" />
        <MiniStat label="Modules" value={MODULES.filter(m => m.lessons.some(l => completedLessons.includes(l.id))).length} icon="🎯" />
        <MiniStat label="Level" value={level} icon="⭐" />
      </div>

      {/* Module Grid */}
      <div style={{ marginBottom: 10 }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: "var(--text3)", textTransform: "uppercase", marginBottom: 14 }}>
          All Modules
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {MODULES.map(m => {
            const mDone = m.lessons.filter(l => completedLessons.includes(l.id)).length;
            const mPct = Math.round((mDone / m.lessons.length) * 100);
            return (
              <button key={m.id} onClick={() => onGoLearn(m.id)} style={{
                background: "var(--bg2)", border: `1px solid var(--border)`,
                borderRadius: 14, padding: "14px 12px", cursor: "pointer",
                textAlign: "left", transition: "all 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = m.color}
              onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
              >
                <div style={{ fontSize: 26, marginBottom: 8 }}>{m.emoji}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "var(--text)", marginBottom: 4, lineHeight: 1.3 }}>{m.title}</div>
                <div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 8 }}>{m.lessons.length} lessons</div>
                <div style={{ height: 3, background: "var(--bg4)", borderRadius: 2, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${mPct}%`, background: m.color, borderRadius: 2, transition: "width 0.5s" }} />
                </div>
                {mPct === 100 && <div style={{ fontSize: 10, color: m.color, marginTop: 4, fontWeight: 700 }}>✓ Complete</div>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function MiniStat({ label, value, icon }) {
  return (
    <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 12, padding: "12px 10px", textAlign: "center" }}>
      <div style={{ fontSize: 20, marginBottom: 4 }}>{icon}</div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 22, color: "var(--text)", fontWeight: 700 }}>{value}</div>
      <div style={{ fontSize: 10, color: "var(--text3)", fontWeight: 600, letterSpacing: 0.5, textTransform: "uppercase" }}>{label}</div>
    </div>
  );
}
