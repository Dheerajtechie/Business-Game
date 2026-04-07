import { useState } from "react";
import { AppProvider } from "./context/AppContext";
import Home from "./pages/Home";
import Learn from "./pages/Learn";
import Simulate from "./pages/Simulate";
import Glossary from "./pages/Glossary";
import Progress from "./pages/Progress";
import "./App.css";

const TABS = [
  { id: "home", emoji: "🏠", label: "Home" },
  { id: "learn", emoji: "📚", label: "Learn" },
  { id: "simulate", emoji: "🎮", label: "Simulate" },
  { id: "glossary", emoji: "📖", label: "Glossary" },
  { id: "progress", emoji: "🏆", label: "Progress" },
];

export default function App() {
  const [tab, setTab] = useState("home");
  const [learnContext, setLearnContext] = useState(null);

  function goToLearn(moduleId) {
    setLearnContext(moduleId);
    setTab("learn");
  }

  return (
    <AppProvider>
      <div className="app">
        <div className="app-content">
          {tab === "home" && <Home onGoLearn={goToLearn} />}
          {tab === "learn" && <Learn initialModule={learnContext} />}
          {tab === "simulate" && <Simulate />}
          {tab === "glossary" && <Glossary />}
          {tab === "progress" && <Progress />}
        </div>
        <nav className="bottom-nav">
          {TABS.map(t => (
            <button key={t.id} className={`nav-btn ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>
              <span className="nav-icon">{t.emoji}</span>
              <span className="nav-label">{t.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </AppProvider>
  );
}
