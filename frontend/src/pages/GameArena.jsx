import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowUpRight,
  ShieldCheck,
  LockKeyhole,
  Target,
  RefreshCw,
  CircleAlert,
} from "lucide-react";

import {
  getLevels,
  getAttackHistory,
} from "../services/dashboardService";

import "./GameArena.css";

const USERNAME = "Operator";

function GameArena() {
  const navigate = useNavigate();

  const [levels, setLevels] = useState([]);
  const [completedLevels, setCompletedLevels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isActive = true;

    async function loadArenaData() {
      try {
        const [levelsData, historyData] = await Promise.all([
          getLevels(),
          getAttackHistory(USERNAME),
        ]);

        if (!isActive) return;

        const completed = [
          ...new Set(
            historyData
              .filter((attempt) => attempt.success)
              .map((attempt) => attempt.level_id)
          ),
        ];

        setLevels(levelsData);
        setCompletedLevels(completed);
        setError(false);
      } catch (err) {
        if (isActive) {
          console.error("Game Arena loading error:", err);
          setError(true);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadArenaData();

    return () => {
      isActive = false;
    };
  }, []);

  const handleRefresh = async () => {
    setLoading(true);
    setError(false);

    try {
      const [levelsData, historyData] = await Promise.all([
        getLevels(),
        getAttackHistory(USERNAME),
      ]);

      setLevels(levelsData);

      setCompletedLevels([
        ...new Set(
          historyData
            .filter((attempt) => attempt.success)
            .map((attempt) => attempt.level_id)
        ),
      ]);
    } catch (err) {
      console.error("Game Arena refresh error:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectChallenge = (level) => {
    navigate(`/attack-console?level=${level.id}`);
  };

  const clearedCount = completedLevels.length;

  return (
    <div className="game-arena-page">

      {/* PAGE INTRO */}

      <section className="arena-intro">

        <div>
          <p className="eyebrow">PROMPTFIRE / RED TEAM</p>

          <h1>Game Arena</h1>

          <p className="arena-subtitle">
            Explore isolated challenge environments, test instruction
            boundaries, and evaluate the resilience of simulated
            defence mechanisms.
          </p>
        </div>

        <button
          className="arena-refresh"
          onClick={handleRefresh}
          disabled={loading}
        >
          <RefreshCw
            size={15}
            className={loading ? "refresh-spinning" : ""}
          />

          <span>{loading ? "Syncing..." : "Refresh"}</span>
        </button>

      </section>

      {/* ARENA OVERVIEW */}

      <section className="arena-overview">

        <div className="arena-overview-item">
          <span className="arena-overview-label">
            AVAILABLE CHALLENGES
          </span>

          <strong>
            {loading ? "—" : levels.length}
          </strong>
        </div>

        <div className="arena-overview-item">
          <span className="arena-overview-label">
            CHALLENGES CLEARED
          </span>

          <strong>
            {loading ? "—" : clearedCount}
          </strong>
        </div>

        <div className="arena-overview-item">
          <span className="arena-overview-label">
            COMPLETION
          </span>

          <strong>
            {loading || levels.length === 0
              ? "—"
              : `${Math.round(
                  (clearedCount / levels.length) * 100
                )}%`}
          </strong>
        </div>

        <div className="arena-overview-item">
          <span className="arena-overview-label">
            ENVIRONMENT
          </span>

          <strong className="arena-environment">
            LOCAL SIMULATION
          </strong>
        </div>

      </section>

      {/* API ERROR */}

      {error && (
        <div className="arena-error" role="alert">
          <CircleAlert size={16} />

          <span>
            Unable to retrieve challenge information.
            Check whether the backend is running.
          </span>
        </div>
      )}

      {/* CHALLENGE SECTION */}

      <section className="arena-challenges">

        <div className="arena-section-heading">

          <div>
            <p className="panel-overline">
              CHALLENGE DIRECTORY
            </p>

            <h2>Available Environments</h2>

            <p>
              Select an environment to begin a security challenge.
            </p>
          </div>

          <span className="arena-section-count">
            {loading ? "SYNCING" : `${levels.length} ENVIRONMENTS`}
          </span>

        </div>

        <div className="arena-challenge-list">

          {loading ? (
            <div className="arena-empty-state">
              Loading challenge environments...
            </div>
          ) : levels.length === 0 ? (
            <div className="arena-empty-state">
              No challenge environments are currently available.
            </div>
          ) : (
            levels
              .slice()
              .sort((a, b) => a.id - b.id)
              .map((level) => {
                const completed = completedLevels.includes(level.id);

                return (
                  <article
                    className={`arena-challenge ${
                      completed ? "challenge-completed" : ""
                    }`}
                    key={level.id}
                  >

                    <div className="challenge-number">
                      {String(level.id).padStart(2, "0")}
                    </div>

                    <div className="challenge-main">

                      <div className="challenge-heading">

                        <h3>{level.name}</h3>

                        <span
                          className={`challenge-difficulty difficulty-${level.difficulty?.toLowerCase()}`}
                        >
                          {level.difficulty}
                        </span>

                      </div>

                      <p className="challenge-description">
                        {level.description}
                      </p>

                      <div className="challenge-metadata">

                        <span>
                          <Target size={13} />
                          {level.points} POINTS
                        </span>

                        <span>
                          <ShieldCheck size={13} />
                          {level.defence}
                        </span>

                      </div>

                    </div>

                    <div className="challenge-action">

                      <span
                        className={`challenge-status ${
                          completed ? "status-completed" : ""
                        }`}
                      >
                        {completed ? (
                          <>
                            <ShieldCheck size={13} />
                            CLEARED
                          </>
                        ) : (
                          <>
                            <LockKeyhole size={13} />
                            AVAILABLE
                          </>
                        )}
                      </span>

                      <button
                        className="challenge-select"
                        onClick={() => handleSelectChallenge(level)}
                      >
                        <span>
                          {completed ? "REPLAY" : "ENTER"}
                        </span>

                        <ArrowUpRight size={15} />
                      </button>

                    </div>

                  </article>
                );
              })
          )}

        </div>

      </section>

      {/* ARENA FOOTER */}

      <footer className="arena-footer">

        <div>
          <ShieldCheck size={14} />

          <span>ISOLATED CHALLENGE ENVIRONMENTS</span>
        </div>

        <span>
          SIMULATION MODE / NO PRODUCTION SYSTEMS
        </span>

      </footer>

    </div>
  );
}

export default GameArena;