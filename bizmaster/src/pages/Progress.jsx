import { useApp } from "../context/AppContext";
import { MODULES } from "../data/businessData";

const ACHIEVEMENTS = [
  { id: "first_lesson", emoji: "🎯", title: "First Step", desc: "Complete your first lesson", check: (s) => s.completedLessons.length >= 1 },
  { id: "five_lessons", emoji: "📚", title: "Bookworm", desc: "Complete 5 lessons", check: (s) => s.completedLessons.length >= 5 },
  { id: "all_lessons", emoji: "🏆", title: "Master", desc: "Complete all lessons", check: (s) => s.completedLessons.length >= MODULES.reduce((a,m) => a+m.lessons.length, 0) },
  { id: "sim_played", emoji: "🎮", title: "Decision Maker", desc: "Play your first simulation", check: (s) => s.simResults.length >= 1 },
  { id: "all_sims", emoji: "👑", title: "CEO Mindset", desc: "Complete all simulations", check: (s) => s.simResults.length >= 4 },
  { id: "level5", emoji: "⭐", title: "Rising Star", desc: "Reach Level 5", check: (s) => s.level >= 5 },
  { id: "level10", emoji: "🌟", title: "Business Legend", desc: "Reach Level 10", check: (s) => s.level >= 10 },
  { id: "xp500", emoji: "💰", title: "XP Millionaire", desc: "Earn 500 XP", check: (s) => s.xp >= 500 },
  { id: "quiz_perfect", emoji: "🧠", title: "Perfect Mind", desc: "Score 100% on any quiz", check: (s) => Object.values(s.completedQuizzes).some(q => q.score === q.total) },
  { id: "module_done", emoji: "🎖️", title: "Module Master", desc: "Complete an entire module", check: (s) => MODULES.some(m => m.lessons.every(l => s.completedLessons.includes(l.id))) },
  { id: "notes_saved", emoji: "📝", title: "Note Taker", desc: "Save notes on 3 lessons", check: (s) => Object.keys(s.notes).length >= 3 },
  { id: "early_bird", emoji: "🌅", title: "Entrepreneur", desc: "Start your journey", check: (s) => s.xp >= 1 },
];

export default function Progress() {
  const state = useApp();
  const { xp, level, levelProgress, completedLessons, completedQuizzes, simResults, notes } = state;
  const totalLessons = MODULES.reduce((a, m) => a + m.lessons.length, 0);
  const totalQuizzes = Object.keys(completedQuizzes).length;
  const avgScore = totalQuizzes > 0
    ? Math.round(Object.values(completedQuizzes).reduce((a, q) => a + (q.score / q.total) * 100, 0) / totalQuizzes)
    : 0;

  const earned = ACHIEVEMENTS.filter(a => a.check(state));
  const notEarned = ACHIEVEMENTS.filter(a => !a.check(state));

  const getLevelTitle = (l) => {
    if (l < 2) return "Intern";
    if (l < 4) return "Startup Founder";
    if (l < 6) return "CEO";
    if (l < 9) return "Tycoon";
    return "Business Legend";
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Your Progress</h1>
        <p className="page-sub">Track your business mastery journey</p>
      </div>

      {/* Level Card */}
      <div className="card card-gold xp-glow" style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 11, color: "var(--gold)", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>Level {level}</div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 32, color: "var(--gold2)", lineHeight: 1.1 }}>{getLevelTitle(level)}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 28, color: "var(--gold2)" }}>{xp.toLocaleString()}</div>
            <div style={{ fontSize: 11, color: "var(--text3)" }}>Total XP</div>
          </div>
        </div>
        <div style={{ marginTop: 16 }}>
          <div style={{ fontSize: 12, color: "var(--text2)", marginBottom: 6, display: "flex", justifyContent: "space-between" }}>
            <span>Progress to Level {level + 1}</span>
            <span style={{ color: "var(--gold)" }}>{levelProgress}%</span>
          </div>
          <div className="progress-bar"><div className="progress-fill" style={{ width: `${levelProgress}%` }} /></div>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
        <StatCard emoji="📚" value={completedLessons.length} total={totalLessons} label="Lessons Done" color="var(--gold2)" />
        <StatCard emoji="🎮" value={simResults.length} total={4} label="Sims Played" color="var(--cyan)" />
        <StatCard emoji="🧠" value={avgScore} label="Avg Quiz %" suffix="%" color="var(--green)" />
        <StatCard emoji="📝" value={Object.keys(notes).length} label="Notes Saved" color="var(--purple)" />
      </div>

      {/* Module Progress */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-title">Module Completion</div>
        {MODULES.map(m => {
          const done = m.lessons.filter(l => completedLessons.includes(l.id)).length;
          const pct = Math.round((done / m.lessons.length) * 100);
          return (
            <div key={m.id} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 18 }}>{m.emoji}</span>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{m.title}</span>
                </div>
                <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: pct === 100 ? "var(--green)" : "var(--text3)" }}>
                  {pct === 100 ? "✓" : `${done}/${m.lessons.length}`}
                </span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${pct}%`, background: m.color }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Achievements Earned */}
      {earned.length > 0 && (
        <div className="card" style={{ marginBottom: 16 }}>
          <div className="card-title">🏆 Achievements Earned ({earned.length})</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {earned.map(a => (
              <div key={a.id} style={{ background: "rgba(201,162,39,0.08)", border: "1px solid rgba(201,162,39,0.25)", borderRadius: 12, padding: "12px 10px", textAlign: "center" }}>
                <div style={{ fontSize: 28, marginBottom: 6 }}>{a.emoji}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "var(--gold2)", marginBottom: 3 }}>{a.title}</div>
                <div style={{ fontSize: 10, color: "var(--text3)", lineHeight: 1.4 }}>{a.desc}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Locked Achievements */}
      {notEarned.length > 0 && (
        <div className="card">
          <div className="card-title">🔒 Locked Achievements ({notEarned.length})</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {notEarned.map(a => (
              <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 12, opacity: 0.4 }}>
                <div style={{ fontSize: 22 }}>{a.emoji}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{a.title}</div>
                  <div style={{ fontSize: 11, color: "var(--text3)" }}>{a.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ emoji, value, total, label, color, suffix = "" }) {
  const pct = total ? Math.round((value / total) * 100) : null;
  return (
    <div className="card" style={{ textAlign: "center" }}>
      <div style={{ fontSize: 24, marginBottom: 6 }}>{emoji}</div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 28, color, fontWeight: 700 }}>
        {value}{suffix}
        {total && <span style={{ fontSize: 14, color: "var(--text3)" }}>/{total}</span>}
      </div>
      <div style={{ fontSize: 10, color: "var(--text3)", fontWeight: 700, letterSpacing: 0.5, textTransform: "uppercase", marginTop: 4 }}>{label}</div>
      {pct !== null && (
        <div style={{ marginTop: 8, height: 3, background: "var(--bg4)", borderRadius: 2, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${pct}%`, background: color, borderRadius: 2 }} />
        </div>
      )}
    </div>
  );
}
