import { BrowserRouter, Routes, Route } from "react-router-dom";
import GameArena from "./pages/GameArena";
import AttackConsole from "./pages/AttackConsole";
import AttackHistory from "./pages/AttackHistory";
import ThreatIntelligence from "./pages/ThreatIntelligence";
import Leaderboard from "./pages/Leaderboard";
import Dashboard from "./pages/Dashboard";
import ResearchLab from "./pages/ResearchLab";
import AppLayout from "./layouts/AppLayout";

function PagePlaceholder({ title, description }) {
  return (
    <section>
      <p className="eyebrow">PROMPTFIRE / WORKSPACE</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout>
        <Routes>
          <Route
            path="/"
            element={<Dashboard />}
          />

          <Route
            path="/game-arena"
            element={<GameArena />}
          />

          <Route
            path="/attack-console"
            element={<AttackConsole />}
          />

          <Route
            path="/threat-intelligence"
            element={<ThreatIntelligence />}
          />

          <Route
            path="/attack-history"
            element={<AttackHistory />}
          />

          <Route
            path="/leaderboard"
            element={<Leaderboard />}
          />

          <Route
            path="/research-lab"
            element={<ResearchLab />}
          />

          <Route
            path="*"
            element={
              <PagePlaceholder
                title="Page not found"
                description="The requested workspace does not exist."
              />
            }
          />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  );
}

export default App;