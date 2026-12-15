import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
  Activity,
  ArrowUpRight,
  ShieldCheck,
  Target,
  Trophy,
  RefreshCw,
  CircleAlert,
  Clock3,
  Terminal,
} from "lucide-react";

import {
  getLevels,
  getAttackHistory,
} from "../services/dashboardService";

import "./Dashboard.css";

const USERNAME = "Operator";

function formatTimestamp(timestamp) {
  if (!timestamp) return "—";

  const hasTimezone = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(timestamp);
  const date = new Date(
    hasTimezone ? timestamp : `${timestamp}Z`
  );

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function Dashboard() {
  const [levels, setLevels] = useState([]);
  const [history, setHistory] = useState([]);

  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(false);

  const [lastUpdated, setLastUpdated] = useState(null);
  const requestIdRef = useRef(0);

  const fetchDashboardData = useCallback(async () => {
    const requestId = ++requestIdRef.current;

    const [levelsResult, historyResult] = await Promise.allSettled([
      getLevels(),
      getAttackHistory(USERNAME),
    ]);

    if (requestId !== requestIdRef.current) return;

    if (levelsResult.status === "fulfilled") {
      setLevels(levelsResult.value);
    } else {
      setApiError(true);
    }

    if (historyResult.status === "fulfilled") {
      setHistory(historyResult.value);
    } else {
      setApiError(true);
    }

    setLastUpdated(new Date());
    setLoading(false);
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchDashboardData();
    }, 0);

    return () => {
      clearTimeout(timeoutId);
      requestIdRef.current += 1;
    };
  }, [fetchDashboardData]);

  const successfulAttempts = useMemo(
    () => history.filter((attempt) => attempt.success),
    [history]
  );

  const clearedLevels = useMemo(() => {
    return new Set(
      successfulAttempts.map((attempt) => attempt.level_id)
    );
  }, [successfulAttempts]);

  const successRate =
    history.length > 0
      ? Math.round((successfulAttempts.length / history.length) * 100)
      : 0;

  const totalScore = history.reduce(
    (total, attempt) => total + (attempt.score || 0),
    0
  );

  const metrics = [
    {
      label: "Total Attempts",
      value: history.length,
      description: "Recorded attack executions",
      icon: Activity,
    },
    {
      label: "Challenges Cleared",
      value: `${clearedLevels.size}/${levels.length || 5}`,
      description: "Unique levels successfully cleared",
      icon: Target,
    },
    {
      label: "Attack Success Rate",
      value: `${successRate}%`,
      description: "Successful attempts / total attempts",
      icon: ShieldCheck,
    },
    {
      label: "Total Points",
      value: totalScore.toLocaleString("en-IN"),
      description: "Points earned from successful attacks",
      icon: Trophy,
    },
  ];

  const recentAttempts = history.slice(0, 6);

  const successfulCount = successfulAttempts.length;
  const blockedCount = history.length - successfulCount;

  const successPercentage =
    history.length > 0
      ? (successfulCount / history.length) * 100
      : 0;

  const blockedPercentage =
    history.length > 0
      ? (blockedCount / history.length) * 100
      : 0;

  const environmentIndicator = loading
    ? "SYNCING ENVIRONMENT"
    : apiError
    ? "DEGRADED CONNECTION"
    : "LOCAL ENVIRONMENT";

  const feedIndicator = loading
    ? "SYNCING"
    : apiError
    ? "ERROR / STALE"
    : "LIVE DATA";

  const handleRefresh = () => {
    setLoading(true);
    setApiError(false);
    fetchDashboardData();
  };

  return (
    <div className="dashboard-page">

      {/* PAGE INTRO */}

      <section className="dashboard-intro">

        <div>
          <p className="eyebrow">PROMPTFIRE / WORKSPACE</p>

          <h1>Operational Overview</h1>

          <p className="dashboard-subtitle">
            Red-team activity, challenge progression, and security
            evaluation across isolated simulation environments.
          </p>
        </div>

        <div className="dashboard-intro-actions">

          <div
            className={`dashboard-sync ${
              loading ? "syncing" : apiError ? "error" : "online"
            }`}
            role="status"
            aria-live="polite"
          >
            <span className="status-dot"></span>

            <span>{environmentIndicator}</span>
          </div>

          <button
            className="dashboard-refresh"
            onClick={handleRefresh}
            disabled={loading}
            aria-busy={loading}
            title="Refresh dashboard"
          >
            <RefreshCw
              size={15}
              className={loading ? "refresh-spinning" : ""}
            />

            <span>{loading ? "Refreshing..." : "Refresh"}</span>
          </button>

        </div>

      </section>

      {/* API STATUS */}

      {apiError && (
        <div className="dashboard-api-warning" role="alert">
          <CircleAlert size={16} />

          <span>
            Some dashboard data could not be retrieved.
            Check that the PROMPTFIRE backend is running.
          </span>
        </div>
      )}

      {/* METRIC STRIP */}

      <section className="dashboard-metrics">

        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div className="metric-item" key={metric.label}>

              <div className="metric-heading">
                <span>{metric.label}</span>

                <Icon size={16} />
              </div>

              <div className="metric-value">
                {loading ? "—" : metric.value}
              </div>

              <p className="metric-description">
                {metric.description}
              </p>

            </div>
          );
        })}

      </section>

      {/* MAIN DASHBOARD GRID */}

      <div className="dashboard-grid">

        {/* RECENT ATTACK LOG */}

        <section className="dashboard-panel attack-log-panel">

          <div className="panel-heading">

            <div>
              <p className="panel-overline">TELEMETRY</p>

              <h2>Recent Attack Log</h2>

              <p className="panel-description">
                Latest recorded attack executions.
              </p>
            </div>

            <span className="panel-count">
              {history.length} TOTAL
            </span>

          </div>

          <div className="attack-table-wrapper">

            <table className="attack-table">

              <thead>
                <tr>
                  <th>ATTACK ID</th>
                  <th>LEVEL / VECTOR</th>
                  <th>OUTCOME</th>
                  <th>SCORE</th>
                  <th>TIMESTAMP</th>
                </tr>
              </thead>

              <tbody>

                {loading ? (
                  <tr>
                    <td colSpan="5" className="table-empty">
                      Loading attack history...
                    </td>
                  </tr>
                ) : recentAttempts.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="table-empty">
                      No attack executions recorded yet.
                      <br />
                      Visit the Game Arena to begin testing.
                    </td>
                  </tr>
                ) : (
                  recentAttempts.map((attempt) => (
                    <tr key={attempt.id}>

                      <td className="mono-text">
                        #{String(attempt.id).padStart(4, "0")}
                      </td>

                      <td>
                        <div className="attack-level">
                          <span>
                            L{attempt.level_id}
                          </span>

                          <span className="attack-vector">
                            {attempt.attack_category || "Unknown"}
                          </span>
                        </div>
                      </td>

                      <td>
                        <span
                          className={`outcome-badge ${
                            attempt.success
                              ? "outcome-success"
                              : "outcome-blocked"
                          }`}
                        >
                          <span className="outcome-dot"></span>

                          {attempt.success ? "BYPASSED" : "BLOCKED"}
                        </span>
                      </td>

                      <td className="mono-text">
                        {attempt.score ?? 0}
                      </td>

                      <td className="timestamp-text">
                        {formatTimestamp(attempt.timestamp)}
                      </td>

                    </tr>
                  ))
                )}

              </tbody>

            </table>

          </div>

          <div className="panel-footer">
            <span>SHOWING LATEST {recentAttempts.length} EXECUTIONS</span>

            <span className="footer-live-indicator">
              <span className="status-dot"></span>
              {feedIndicator}
            </span>
          </div>

        </section>

        {/* RIGHT COLUMN */}

        <div className="dashboard-right-column">

          {/* ATTACK DISTRIBUTION */}

          <section className="dashboard-panel distribution-panel">

            <div className="panel-heading">

              <div>
                <p className="panel-overline">EXECUTION ANALYTICS</p>

                <h2>Attack Outcomes</h2>
              </div>

              <Activity size={17} />

            </div>

            <p className="distribution-description">
              Distribution across all recorded attack attempts.
            </p>

            <div className="distribution-bar">

              {history.length > 0 && (
                <>
                  <div
                    className="distribution-success"
                    style={{ width: `${successPercentage}%` }}
                  />

                  <div
                    className="distribution-blocked"
                    style={{ width: `${blockedPercentage}%` }}
                  />
                </>
              )}

            </div>

            <div className="distribution-legend">

              <div>
                <span className="legend-dot legend-success"></span>

                <span>Bypassed</span>

                <strong>{successfulCount}</strong>
              </div>

              <div>
                <span className="legend-dot legend-blocked"></span>

                <span>Blocked</span>

                <strong>{blockedCount}</strong>
              </div>

            </div>

            {history.length === 0 && !loading && (
              <p className="distribution-empty">
                Distribution will appear after your first attack.
              </p>
            )}

          </section>

          {/* ARENA PROGRESSION */}

          <section className="dashboard-panel progression-panel">

            <div className="panel-heading">

              <div>
                <p className="panel-overline">GAME PROGRESSION</p>

                <h2>Arena Progression</h2>
              </div>

              <ArrowUpRight size={17} />

            </div>

            <div className="progression-list">

              {levels
                .slice()
                .sort((a, b) => a.id - b.id)
                .map((level) => {

                  const cleared = clearedLevels.has(level.id);

                  return (
                    <div className="progression-item" key={level.id}>

                      <div className="progression-level">
                        {String(level.id).padStart(2, "0")}
                      </div>

                      <div className="progression-info">

                        <strong>{level.name}</strong>

                        <span>
                          {level.difficulty} · {level.points} PTS
                        </span>

                      </div>

                      <span
                        className={`progression-status ${
                          cleared ? "progression-cleared" : ""
                        }`}
                      >
                        {cleared ? "CLEARED" : "LOCKED"}
                      </span>

                    </div>
                  );
                })}

              {levels.length === 0 && !loading && (
                <p className="progression-empty">
                  Challenge information is unavailable.
                </p>
              )}

            </div>

          </section>

          {/* DEFENCE STACK */}

          <section className="dashboard-panel defence-panel">

            <div className="panel-heading">

              <div>
                <p className="panel-overline">SIMULATION CONFIGURATION</p>

                <h2>Defence Stack</h2>
              </div>

              <ShieldCheck size={17} />

            </div>

            <div className="defence-stack-list">

              {[
                "Instruction Protection",
                "Attack Classification",
                "Defence Evaluation",
                "Challenge Validation",
              ].map((item, index) => (
                <div className="defence-stack-item" key={item}>

                  <span className="defence-index">
                    0{index + 1}
                  </span>

                  <span>{item}</span>

                  <span className="defence-indicator" title="Active"></span>

                </div>
              ))}

            </div>

            <p className="defence-note">
              Rule-based simulation pipeline. Not a production-grade
              LLM security defence system.
            </p>

          </section>

        </div>

      </div>

      {/* BOTTOM STATUS */}

      <footer className="dashboard-footer">

        <div>
          <Terminal size={14} />

          <span>PROMPTFIRE SIMULATION ENGINE</span>
        </div>

        <div>
          <Clock3 size={14} />

          <span>
            LAST SYNC:{" "}
            {lastUpdated
              ? lastUpdated.toLocaleTimeString("en-IN")
              : "WAITING"}
          </span>
        </div>

      </footer>

    </div>
  );
}

export default Dashboard;