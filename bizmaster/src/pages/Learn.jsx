import { useState, useEffect } from "react";
import { MODULES } from "../data/businessData";
import { useApp } from "../context/AppContext";

function renderContent(text) {
  const lines = text.split('\n');
  return lines.map((line, i) => {
    if (!line.trim()) return <br key={i} />;
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <p key={i} style={{ marginBottom: 2 }}>
        {parts.map((part, j) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={j} style={{ color: "var(--text)", fontWeight: 700 }}>{part.slice(2,-2)}</strong>;
          }
          return part;
        })}
      </p>
    );
  });
}

export default function Learn({ initialModule }) {
  const { completedLessons, completedQuizzes, completeLesson, submitQuiz, saveNote, notes } = useApp();
  const [selectedModule, setSelectedModule] = useState(initialModule || null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [view, setView] = useState("modules"); // modules | lessons | content | quiz
  const [quizState, setQuizState] = useState({ answers: {}, submitted: false });
  const [noteText, setNoteText] = useState("");
  const [showNote, setShowNote] = useState(false);
  const [xpFlash, setXpFlash] = useState(null);

  useEffect(() => {
    if (initialModule) {
      const mod = MODULES.find(m => m.id === initialModule);
      if (mod) { setSelectedModule(mod); setView("lessons"); }
    }
  }, [initialModule]);

  function openModule(mod) {
    setSelectedModule(mod);
    setView("lessons");
    setSelectedLesson(null);
  }

  function openLesson(lesson) {
    setSelectedLesson(lesson);
    setQuizState({ answers: {}, submitted: false });
    setNoteText(notes[lesson.id] || "");
    setView("content");
  }

  function startQuiz() {
    setQuizState({ answers: {}, submitted: false });
    setView("quiz");
  }

  function selectAnswer(qIdx, optIdx) {
    if (quizState.submitted) return;
    setQuizState(s => ({ ...s, answers: { ...s.answers, [qIdx]: optIdx } }));
  }

  function submitQuizHandler() {
    if (!selectedLesson) return;
    const { answers } = quizState;
    let score = 0;
    selectedLesson.quiz.forEach((q, i) => { if (answers[i] === q.correct) score++; });
    submitQuiz(selectedLesson.id, score, selectedLesson.quiz.length);
    setQuizState(s => ({ ...s, submitted: true, score, total: selectedLesson.quiz.length }));
    flashXp(Math.round((score / selectedLesson.quiz.length) * 100));
  }

  function markComplete() {
    if (!selectedLesson) return;
    completeLesson(selectedLesson.id);
    flashXp(50);
  }

  function flashXp(amount) {
    setXpFlash(`+${amount} XP`);
    setTimeout(() => setXpFlash(null), 2000);
  }

  // Modules list
  if (view === "modules") {
    return (
      <div className="page">
        <div className="page-header">
          <h1 className="page-title">Learn</h1>
          <p className="page-sub">Master every aspect of Indian business</p>
        </div>
        {MODULES.map(m => {
          const done = m.lessons.filter(l => completedLessons.includes(l.id)).length;
          const pct = Math.round((done / m.lessons.length) * 100);
          return (
            <button key={m.id} onClick={() => openModule(m)} style={{
              width: "100%", display: "flex", alignItems: "center", gap: 14,
              background: "var(--bg2)", border: "1px solid var(--border)",
              borderRadius: 14, padding: "14px 16px", marginBottom: 10,
              cursor: "pointer", textAlign: "left", transition: "all 0.2s",
            }}>
              <div style={{
                width: 50, height: 50, borderRadius: 12, flexShrink: 0,
                background: `${m.color}18`, border: `1px solid ${m.color}40`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24
              }}>{m.emoji}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 3 }}>{m.title}</div>
                <div style={{ fontSize: 12, color: "var(--text2)", marginBottom: 8 }}>{m.description}</div>
                <div style={{ height: 4, background: "var(--bg4)", borderRadius: 2, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${pct}%`, background: m.color, borderRadius: 2, transition: "width 0.5s" }} />
                </div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ fontSize: 12, color: pct === 100 ? "var(--green)" : "var(--text3)", fontWeight: 700 }}>
                  {pct === 100 ? "✓" : `${done}/${m.lessons.length}`}
                </div>
                <div style={{ fontSize: 10, color: "var(--gold)", marginTop: 4 }}>+{m.xpReward} XP</div>
              </div>
            </button>
          );
        })}
      </div>
    );
  }

  // Lessons list
  if (view === "lessons" && selectedModule) {
    return (
      <div className="page">
        <button onClick={() => setView("modules")} style={{ background: "none", border: "none", color: "var(--gold)", fontSize: 14, fontWeight: 600, cursor: "pointer", marginBottom: 16, display: "flex", alignItems: "center", gap: 6 }}>
          ← Back to Modules
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <div style={{ fontSize: 36 }}>{selectedModule.emoji}</div>
          <div>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: 28 }}>{selectedModule.title}</h1>
            <p style={{ fontSize: 13, color: "var(--text2)" }}>{selectedModule.lessons.length} lessons · +{selectedModule.xpReward} XP</p>
          </div>
        </div>
        {selectedModule.lessons.map((lesson, idx) => {
          const done = completedLessons.includes(lesson.id);
          const quizResult = completedQuizzes[lesson.id];
          return (
            <button key={lesson.id} onClick={() => openLesson(lesson)} style={{
              width: "100%", display: "flex", alignItems: "center", gap: 14,
              background: "var(--bg2)", border: `1px solid ${done ? "rgba(34,197,94,0.2)" : "var(--border)"}`,
              borderRadius: 12, padding: "14px 16px", marginBottom: 10,
              cursor: "pointer", textAlign: "left",
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: "50%", flexShrink: 0,
                background: done ? "rgba(34,197,94,0.1)" : "var(--bg4)",
                border: `2px solid ${done ? "var(--green)" : "var(--border2)"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 13, fontWeight: 700, color: done ? "var(--green)" : "var(--text3)"
              }}>
                {done ? "✓" : idx + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 3 }}>{lesson.title}</div>
                <div style={{ fontSize: 12, color: "var(--text3)" }}>
                  {lesson.quiz.length} quiz questions
                  {quizResult && <span style={{ color: "var(--gold)", marginLeft: 8 }}>• {quizResult.score}/{quizResult.total} quiz</span>}
                </div>
              </div>
              <div style={{ color: "var(--text3)", fontSize: 18 }}>›</div>
            </button>
          );
        })}
      </div>
    );
  }

  // Lesson content
  if (view === "content" && selectedLesson) {
    const isDone = completedLessons.includes(selectedLesson.id);
    return (
      <div className="page">
        {xpFlash && (
          <div style={{ position: "fixed", top: 60, right: 20, background: "var(--gold)", color: "#07080a", fontWeight: 800, padding: "8px 16px", borderRadius: 20, fontSize: 14, zIndex: 999, animation: "fadeIn 0.3s" }}>
            {xpFlash}
          </div>
        )}
        <button onClick={() => setView("lessons")} style={{ background: "none", border: "none", color: "var(--gold)", fontSize: 14, fontWeight: 600, cursor: "pointer", marginBottom: 16, display: "flex", alignItems: "center", gap: 6 }}>
          ← {selectedModule?.title}
        </button>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 26, marginBottom: 6, lineHeight: 1.2 }}>{selectedLesson.title}</h1>
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          <span className="badge badge-gold">+50 XP</span>
          {isDone && <span className="badge badge-green">✓ Complete</span>}
        </div>

        {/* Content */}
        <div className="card" style={{ marginBottom: 12 }}>
          <div className="content-body">{renderContent(selectedLesson.content)}</div>
        </div>

        {/* Key Points */}
        <div className="card" style={{ marginBottom: 12 }}>
          <div className="card-title">Key Takeaways</div>
          {selectedLesson.keyPoints.map((kp, i) => (
            <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10 }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--gold3)", border: "1px solid rgba(201,162,39,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "var(--gold2)", fontWeight: 700, flexShrink: 0, marginTop: 1 }}>{i+1}</div>
              <div style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.5 }}>{kp}</div>
            </div>
          ))}
        </div>

        {/* Notes */}
        <div className="card" style={{ marginBottom: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <div className="card-title" style={{ marginBottom: 0 }}>My Notes</div>
            <button onClick={() => setShowNote(!showNote)} className="btn btn-ghost btn-sm">{showNote ? "Hide" : "Add Note"}</button>
          </div>
          {showNote && (
            <>
              <textarea className="input" rows={4} value={noteText} onChange={e => setNoteText(e.target.value)} placeholder="Write your notes, insights, and action items here..." />
              <button className="btn btn-gold btn-block" style={{ marginTop: 10 }} onClick={() => { saveNote(selectedLesson.id, noteText); setShowNote(false); }}>
                Save Note
              </button>
            </>
          )}
          {!showNote && noteText && (
            <div style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.6, background: "var(--bg3)", padding: "10px 12px", borderRadius: 8 }}>{noteText}</div>
          )}
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 10 }}>
          {!isDone && (
            <button className="btn btn-ghost btn-block" onClick={markComplete}>✓ Mark Complete</button>
          )}
          <button className="btn btn-gold btn-block" onClick={startQuiz}>Take Quiz →</button>
        </div>
      </div>
    );
  }

  // Quiz
  if (view === "quiz" && selectedLesson) {
    const { answers, submitted, score, total } = quizState;
    const allAnswered = Object.keys(answers).length === selectedLesson.quiz.length;
    return (
      <div className="page">
        {xpFlash && (
          <div style={{ position: "fixed", top: 60, right: 20, background: "var(--gold)", color: "#07080a", fontWeight: 800, padding: "8px 16px", borderRadius: 20, fontSize: 14, zIndex: 999 }}>
            {xpFlash}
          </div>
        )}
        <button onClick={() => setView("content")} style={{ background: "none", border: "none", color: "var(--gold)", fontSize: 14, fontWeight: 600, cursor: "pointer", marginBottom: 16 }}>
          ← Back to Lesson
        </button>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 26, marginBottom: 6 }}>Quiz Time</h1>
        <p style={{ fontSize: 13, color: "var(--text2)", marginBottom: 20 }}>{selectedLesson.title}</p>

        {submitted && (
          <div style={{
            background: score === total ? "rgba(34,197,94,0.1)" : score >= total/2 ? "rgba(201,162,39,0.1)" : "rgba(239,68,68,0.1)",
            border: `1px solid ${score === total ? "var(--green)" : score >= total/2 ? "var(--gold)" : "var(--red)"}`,
            borderRadius: 12, padding: "16px", marginBottom: 20, textAlign: "center"
          }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 36, marginBottom: 6 }}>
              {score === total ? "🏆" : score >= total/2 ? "👍" : "📚"}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 28, color: score === total ? "var(--green)" : score >= total/2 ? "var(--gold2)" : "var(--red)" }}>
              {score}/{total} Correct
            </div>
            <div style={{ fontSize: 13, color: "var(--text2)", marginTop: 6 }}>
              {score === total ? "Perfect score! Legendary!" : score >= total/2 ? "Good job! Review the explanations." : "Keep learning! Read the explanations carefully."}
            </div>
          </div>
        )}

        {selectedLesson.quiz.map((q, qIdx) => (
          <div key={qIdx} className="card" style={{ marginBottom: 14 }}>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14, lineHeight: 1.5 }}>
              Q{qIdx+1}. {q.q}
            </div>
            {q.options.map((opt, oIdx) => {
              let cls = "quiz-opt";
              if (submitted) {
                if (oIdx === q.correct) cls += " correct";
                else if (answers[qIdx] === oIdx && oIdx !== q.correct) cls += " wrong";
              } else if (answers[qIdx] === oIdx) {
                cls += " correct"; // highlight selected before submit
              }
              return (
                <div key={oIdx} className={cls} onClick={() => selectAnswer(qIdx, oIdx)}>
                  <span style={{ color: "var(--text3)", marginRight: 8, fontWeight: 700 }}>{String.fromCharCode(65+oIdx)}.</span>
                  {opt}
                </div>
              );
            })}
            {submitted && (
              <div style={{ marginTop: 10, padding: "10px 12px", background: "rgba(34,197,94,0.06)", borderRadius: 8, fontSize: 13, color: "var(--text2)", lineHeight: 1.5, borderLeft: "3px solid var(--green)" }}>
                💡 {q.explanation}
              </div>
            )}
          </div>
        ))}

        {!submitted ? (
          <button className="btn btn-gold btn-block" onClick={submitQuizHandler} disabled={!allAnswered} style={{ opacity: allAnswered ? 1 : 0.4 }}>
            Submit Answers
          </button>
        ) : (
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn btn-ghost btn-block" onClick={() => setQuizState({ answers: {}, submitted: false })}>Retry Quiz</button>
            <button className="btn btn-gold btn-block" onClick={() => setView("lessons")}>Next Lesson →</button>
          </div>
        )}
      </div>
    );
  }

  return null;
}
