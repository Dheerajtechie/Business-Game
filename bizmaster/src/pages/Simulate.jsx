import { useState } from "react";
import { BUSINESS_SIMULATION } from "../data/businessData";
import { useApp } from "../context/AppContext";

export default function Simulate() {
  const { simResults, addSimResult } = useApp();
  const [currentScenario, setCurrentScenario] = useState(null);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [xpFlash, setXpFlash] = useState(false);

  const scenarios = BUSINESS_SIMULATION.scenarios;

  function openScenario(s) {
    setCurrentScenario(s);
    setSelectedChoice(null);
    setRevealed(false);
  }

  function chooseOption(choice) {
    if (revealed) return;
    setSelectedChoice(choice);
  }

  function reveal() {
    if (!selectedChoice || !currentScenario) return;
    addSimResult(currentScenario.id, selectedChoice.id, selectedChoice.impact);
    setRevealed(true);
    setXpFlash(true);
    setTimeout(() => setXpFlash(false), 2500);
  }

  function wasPlayed(scenarioId) {
    return simResults.some(r => r.scenarioId === scenarioId);
  }

  function getChoiceClass(choice) {
    if (!revealed) return "";
    const lesson = choice.impact.lesson;
    if (choice.id === selectedChoice?.id) {
      if (choice.impact.money > 0 || choice.impact.customers > 10) return "selected-win";
      if (choice.impact.money < -100000 || choice.impact.customers <= 0) return "selected-bad";
      return "selected-ok";
    }
    return "";
  }

  // List view
  if (!currentScenario) {
    return (
      <div className="page">
        <div className="page-header">
          <h1 className="page-title">Business Simulator</h1>
          <p className="page-sub">Make real decisions. Learn the consequences.</p>
        </div>

        <div className="card card-gold" style={{ marginBottom: 20, textAlign: "center", padding: 20 }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>🎮</div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "var(--gold2)", marginBottom: 8 }}>{BUSINESS_SIMULATION.title}</div>
          <div style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.6 }}>{BUSINESS_SIMULATION.description}</div>
          <div style={{ marginTop: 12, fontSize: 12, color: "var(--gold)" }}>+150 XP per scenario</div>
        </div>

        {scenarios.map((s, idx) => {
          const played = wasPlayed(s.id);
          const result = simResults.find(r => r.scenarioId === s.id);
          return (
            <button key={s.id} onClick={() => openScenario(s)} style={{
              width: "100%", display: "flex", alignItems: "center", gap: 14,
              background: "var(--bg2)", border: `1px solid ${played ? "rgba(201,162,39,0.3)" : "var(--border)"}`,
              borderRadius: 14, padding: "14px 16px", marginBottom: 10,
              cursor: "pointer", textAlign: "left",
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                background: played ? "rgba(201,162,39,0.1)" : "var(--bg4)",
                border: `1px solid ${played ? "rgba(201,162,39,0.3)" : "var(--border2)"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "var(--font-mono)", fontSize: 18, fontWeight: 700,
                color: played ? "var(--gold2)" : "var(--text3)"
              }}>
                {played ? "✓" : idx + 1}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 3 }}>{s.title}</div>
                <div style={{ fontSize: 12, color: "var(--text2)", marginBottom: 4 }}>{s.description.slice(0, 60)}...</div>
                <span className={`badge ${played ? "badge-gold" : "badge-blue"}`}>
                  {played ? "Played · Replay" : "Play →"}
                </span>
              </div>
            </button>
          );
        })}

        {simResults.length > 0 && (
          <div className="card" style={{ marginTop: 10 }}>
            <div className="card-title">Your Decision History</div>
            {simResults.slice(-5).reverse().map((r, i) => {
              const scenario = scenarios.find(s => s.id === r.scenarioId);
              const choice = scenario?.choices.find(c => c.id === r.choiceId);
              return (
                <div key={i} style={{ padding: "10px 0", borderBottom: i < simResults.length-1 ? "1px solid var(--border)" : "none" }}>
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 3 }}>{scenario?.title}</div>
                  <div style={{ fontSize: 12, color: "var(--text3)" }}>
                    Choice: {choice?.text.slice(0, 50)}...
                  </div>
                  <div style={{ fontSize: 11, color: "var(--gold)", marginTop: 4 }}>
                    {new Date(r.date).toLocaleDateString("en-IN")}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // Scenario view
  return (
    <div className="page">
      {xpFlash && (
        <div style={{ position: "fixed", top: 60, right: 20, background: "var(--gold)", color: "#07080a", fontWeight: 800, padding: "8px 16px", borderRadius: 20, fontSize: 14, zIndex: 999 }}>
          +150 XP 🎯
        </div>
      )}

      <button onClick={() => setCurrentScenario(null)} style={{ background: "none", border: "none", color: "var(--gold)", fontSize: 14, fontWeight: 600, cursor: "pointer", marginBottom: 16 }}>
        ← All Scenarios
      </button>

      <div className="card card-gold" style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 11, color: "var(--gold)", fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 }}>
          Scenario · Stage: {currentScenario.stage}
        </div>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 24, marginBottom: 12, lineHeight: 1.2 }}>{currentScenario.title}</h2>
        <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.7, marginBottom: 12 }}>{currentScenario.description}</p>
        <div style={{ background: "rgba(201,162,39,0.06)", border: "1px solid rgba(201,162,39,0.15)", borderRadius: 10, padding: "12px 14px" }}>
          <div style={{ fontSize: 11, color: "var(--gold)", fontWeight: 700, letterSpacing: 1, marginBottom: 6 }}>THE SITUATION</div>
          <p style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.6 }}>{currentScenario.situation}</p>
        </div>
      </div>

      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, color: "var(--text3)", textTransform: "uppercase", marginBottom: 12 }}>
        What do you do?
      </div>

      {currentScenario.choices.map(choice => (
        <div key={choice.id} className={`choice-card ${selectedChoice?.id === choice.id && !revealed ? "selected-ok" : ""} ${revealed ? getChoiceClass(choice) : ""}`}
          onClick={() => chooseOption(choice)}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
            <div style={{
              width: 30, height: 30, borderRadius: "50%", flexShrink: 0,
              background: selectedChoice?.id === choice.id ? "var(--gold3)" : "var(--bg4)",
              border: `2px solid ${selectedChoice?.id === choice.id ? "var(--gold)" : "var(--border2)"}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 700,
              color: selectedChoice?.id === choice.id ? "var(--gold2)" : "var(--text3)"
            }}>
              {choice.id}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.5, marginBottom: revealed ? 10 : 0 }}>{choice.text}</div>
              {revealed && (
                <div style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.7, marginTop: 8 }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
                    <ImpactBadge label="Money" value={choice.impact.money} format="currency" />
                    <ImpactBadge label="Customers" value={choice.impact.customers} />
                    <ImpactBadge label="Reputation" value={choice.impact.reputation} />
                    <ImpactBadge label="Time (days)" value={choice.impact.time} />
                  </div>
                  <div style={{ background: "var(--bg3)", borderRadius: 10, padding: "12px 14px", borderLeft: "3px solid var(--gold)", fontSize: 13, color: "var(--text2)", lineHeight: 1.7 }}>
                    💡 {choice.impact.lesson}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}

      {!revealed ? (
        <button className="btn btn-gold btn-block" onClick={reveal} style={{ marginTop: 10 }} disabled={!selectedChoice}>
          {selectedChoice ? "See What Happens →" : "Choose an Option First"}
        </button>
      ) : (
        <button className="btn btn-ghost btn-block" onClick={() => setCurrentScenario(null)} style={{ marginTop: 10 }}>
          ← Back to All Scenarios
        </button>
      )}
    </div>
  );
}

function ImpactBadge({ label, value, format }) {
  if (value === 0) return null;
  const positive = value > 0;
  let display = positive ? `+${value}` : `${value}`;
  if (format === "currency") {
    const abs = Math.abs(value);
    display = (positive ? "+" : "-") + "₹" + (abs >= 100000 ? `${(abs/100000).toFixed(1)}L` : `${(abs/1000).toFixed(0)}K`);
  }
  return (
    <span style={{
      padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700,
      background: positive ? "rgba(34,197,94,0.1)" : "rgba(239,68,68,0.1)",
      color: positive ? "var(--green)" : "var(--red)"
    }}>
      {label}: {display}
    </span>
  );
}
