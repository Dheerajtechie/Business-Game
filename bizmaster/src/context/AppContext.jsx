import { createContext, useContext, useState, useEffect } from "react";

const Ctx = createContext(null);

function load(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } }
function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }

export function AppProvider({ children }) {
  const [xp, setXp] = useState(() => load("bm_xp", 0));
  const [level, setLevel] = useState(() => load("bm_level", 1));
  const [completedLessons, setCompletedLessons] = useState(() => load("bm_lessons", []));
  const [completedQuizzes, setCompletedQuizzes] = useState(() => load("bm_quizzes", {}));
  const [simResults, setSimResults] = useState(() => load("bm_sim", []));
  const [badges, setBadges] = useState(() => load("bm_badges", []));
  const [notes, setNotes] = useState(() => load("bm_notes", {}));
  const [glossaryUnlocked, setGlossaryUnlocked] = useState(() => load("bm_glossary", []));

  useEffect(() => { save("bm_xp", xp); }, [xp]);
  useEffect(() => { save("bm_level", level); }, [level]);
  useEffect(() => { save("bm_lessons", completedLessons); }, [completedLessons]);
  useEffect(() => { save("bm_quizzes", completedQuizzes); }, [completedQuizzes]);
  useEffect(() => { save("bm_sim", simResults); }, [simResults]);
  useEffect(() => { save("bm_badges", badges); }, [badges]);
  useEffect(() => { save("bm_notes", notes); }, [notes]);
  useEffect(() => { save("bm_glossary", glossaryUnlocked); }, [glossaryUnlocked]);

  function addXp(amount) {
    setXp(prev => {
      const next = prev + amount;
      const newLevel = Math.floor(next / 500) + 1;
      setLevel(newLevel);
      return next;
    });
  }

  function completeLesson(lessonId) {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons(prev => [...prev, lessonId]);
      addXp(50);
    }
  }

  function submitQuiz(lessonId, score, total) {
    const key = lessonId;
    const prev = completedQuizzes[key];
    if (!prev || score > prev.score) {
      setCompletedQuizzes(c => ({ ...c, [key]: { score, total, date: Date.now() } }));
      const xpEarned = Math.round((score / total) * 100);
      addXp(xpEarned);
      if (score === total) earnBadge("perfect_quiz_" + lessonId);
    }
  }

  function addSimResult(scenarioId, choiceId, impact) {
    setSimResults(prev => [...prev, { scenarioId, choiceId, impact, date: Date.now() }]);
    addXp(150);
  }

  function earnBadge(badgeId) {
    if (!badges.includes(badgeId)) setBadges(prev => [...prev, badgeId]);
  }

  function saveNote(lessonId, text) {
    setNotes(n => ({ ...n, [lessonId]: text }));
  }

  function unlockGlossaryTerm(term) {
    if (!glossaryUnlocked.includes(term)) setGlossaryUnlocked(prev => [...prev, term]);
  }

  const xpForNextLevel = level * 500;
  const xpInCurrentLevel = xp - ((level - 1) * 500);
  const levelProgress = Math.min(100, Math.round((xpInCurrentLevel / 500) * 100));

  return (
    <Ctx.Provider value={{
      xp, level, levelProgress, xpForNextLevel,
      completedLessons, completedQuizzes, simResults, badges, notes, glossaryUnlocked,
      addXp, completeLesson, submitQuiz, addSimResult, earnBadge, saveNote, unlockGlossaryTerm
    }}>
      {children}
    </Ctx.Provider>
  );
}

export function useApp() { return useContext(Ctx); }
