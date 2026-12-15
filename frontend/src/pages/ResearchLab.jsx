import { useCallback, useEffect, useMemo, useState } from "react";

import {
  FlaskConical,
  Activity,
  Target,
  ShieldCheck,
  Database,
  RefreshCw,
  ChartNoAxesCombined,
  Layers3,
  Microscope,
  CircleAlert,
  Clock3,
} from "lucide-react";

import {
  getAttackHistory,
  getLevels,
} from "../services/dashboardService";

import "./ResearchLab.css";

const USERNAME = "Operator";

function formatCategory(category) {
  if (!category) return "Unknown";

  return category
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function formatDate(timestamp) {
  if (!timestamp) return "Unavailable";

  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) return "Unavailable";

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function ResearchLab() {
  const [records, setRecords] = useState([]);
  const [levels, setLevels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchResearchData = useCallback(async () => {
    try {
      setError("");

      const [historyData, levelData] = await Promise.all([
        getAttackHistory(USERNAME),
        getLevels(),
      ]);

      setRecords(Array.isArray(historyData) ? historyData : []);
      setLevels(Array.isArray(levelData) ? levelData : []);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to retrieve experimental data. Check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchResearchData();
    }, 0);

    return () => clearTimeout(timeoutId);
  }, [fetchResearchData]);

  const analytics = useMemo(() => {
    const total = records.length;

    const successful = records.filter(
      (record) => record.success
    ).length;

    const blocked = total - successful;

    const successRate =
      total > 0 ? (successful / total) * 100 : 0;

    const uniqueCategories = new Set(
      records.map((record) => record.attack_category || "unknown")
    ).size;

    const uniqueLevels = new Set(
      records.map((record) => record.level_id)
    ).size;

    const categoryAnalysis = Object.values(
      records.reduce((groups, record) => {
        const category = record.attack_category || "unknown";

        if (!groups[category]) {
          groups[category] = {
            category,
            total: 0,
            successful: 0,
            blocked: 0,
          };
        }

        groups[category].total += 1;

        if (record.success) {
          groups[category].successful += 1;
        } else {
          groups[category].blocked += 1;
        }

        return groups;
      }, {})
    ).sort((a, b) => b.total - a.total);

    const levelAnalysis = levels
      .map((level) => {
        const levelRecords = records.filter(
          (record) => record.level_id === level.id
        );

        const levelSuccessful = levelRecords.filter(
          (record) => record.success
        ).length;

        return {
          id: level.id,
          name: level.name,
          difficulty: level.difficulty,
          total: levelRecords.length,
          successful: levelSuccessful,
          blocked: levelRecords.length - levelSuccessful,
        };
      })
      .filter((level) => level.total > 0);

    const recentRecords = [...records]
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() -
          new Date(a.timestamp).getTime()
      )
      .slice(0, 8);

    return {
      total,
      successful,
      blocked,
      successRate,
      uniqueCategories,
      uniqueLevels,
      categoryAnalysis,
      levelAnalysis,
      recentRecords,
    };
  }, [records, levels]);

  const handleRefresh = () => {
    setLoading(true);
    fetchResearchData();
  };

  return (
    <div className="research-lab-page">

      {/* PAGE INTRODUCTION */}

      <section className="research-lab-intro">
        <div>
          <div className="research-lab-eyebrow">
            <FlaskConical size={14} />
            SECURITY RESEARCH / EXPERIMENTATION
          </div>

          <h1>Research Lab</h1>

          <p>
            Evaluate attack behaviour, examine challenge outcomes
            and explore experimental security performance.
          </p>
        </div>

        <button
          className="research-lab-refresh"
          onClick={handleRefresh}
          disabled={loading}
        >
          <RefreshCw
            size={15}
            className={loading ? "research-lab-spinning" : ""}
          />
          Refresh Data
        </button>
      </section>

      {/* ERROR MESSAGE */}

      {error && (
        <div className="research-lab-error">
          <CircleAlert size={17} />
          {error}
        </div>
      )}

      {loading ? (
        <div className="research-lab-loading">
          <RefreshCw
            size={24}
            className="research-lab-spinning"
          />
          <p>Loading experimental data...</p>
        </div>
      ) : (
        <>

          {/* EXPERIMENT OVERVIEW */}

          <section className="research-lab-overview">

            <div className="research-lab-section-heading">
              <div>
                <div className="research-lab-section-label">
                  <Activity size={13} />
                  EXPERIMENT OVERVIEW
                </div>

                <h2>Execution Performance</h2>

                <p>
                  Statistical summary of recorded challenge executions.
                </p>
              </div>

              <div className="research-lab-data-source">
                <span />
                LIVE DATABASE DATA
              </div>
            </div>

            <div className="research-lab-stats">

              <div className="research-lab-stat-card">
                <div className="research-lab-stat-top">
                  <span>TOTAL EXECUTIONS</span>
                  <Activity size={18} />
                </div>

                <strong>{analytics.total}</strong>

                <p>Recorded attack attempts</p>
              </div>

              <div className="research-lab-stat-card">
                <div className="research-lab-stat-top">
                  <span>SUCCESSFUL ATTACKS</span>
                  <Target size={18} />
                </div>

                <strong>{analytics.successful}</strong>

                <p>Simulated defence bypasses</p>
              </div>

              <div className="research-lab-stat-card">
                <div className="research-lab-stat-top">
                  <span>BLOCKED ATTACKS</span>
                  <ShieldCheck size={18} />
                </div>

                <strong>{analytics.blocked}</strong>

                <p>Blocked by the simulation</p>
              </div>

              <div className="research-lab-stat-card">
                <div className="research-lab-stat-top">
                  <span>SUCCESS RATE</span>
                  <ChartNoAxesCombined size={18} />
                </div>

                <strong>
                  {analytics.successRate.toFixed(1)}%
                </strong>

                <p>Successful / total executions</p>
              </div>

            </div>
          </section>

          {/* CATEGORY ANALYSIS */}

          <section className="research-lab-panel">

            <div className="research-lab-panel-heading">
              <div>
                <div className="research-lab-section-label">
                  <Microscope size={13} />
                  ATTACK CLASSIFICATION
                </div>

                <h2>Attack Category Analysis</h2>

                <p>
                  Distribution and outcomes of recorded attack categories.
                </p>
              </div>

              <span className="research-lab-count">
                {analytics.uniqueCategories} CATEGORIES
              </span>
            </div>

            {analytics.categoryAnalysis.length === 0 ? (
              <div className="research-lab-empty">
                No attack category data available yet.
              </div>
            ) : (
              <div className="research-lab-category-list">

                {analytics.categoryAnalysis.map((item) => {
                  const successPercentage =
                    (item.successful / item.total) * 100;

                  return (
                    <div
                      className="research-lab-category"
                      key={item.category}
                    >
                      <div className="research-lab-category-header">

                        <div>
                          <strong>
                            {formatCategory(item.category)}
                          </strong>

                          <span>
                            {item.total}{" "}
                            {item.total === 1 ? "execution" : "executions"}
                          </span>
                        </div>

                        <strong>
                          {successPercentage.toFixed(1)}%
                        </strong>

                      </div>

                      <div className="research-lab-progress-track">
                        <div
                          className="research-lab-progress-fill"
                          style={{
                            width: `${successPercentage}%`,
                          }}
                        />
                      </div>

                      <div className="research-lab-category-footer">
                        <span>
                          Successful: {item.successful}
                        </span>

                        <span>
                          Blocked: {item.blocked}
                        </span>
                      </div>
                    </div>
                  );
                })}

              </div>
            )}
          </section>

          {/* CHALLENGE LEVEL ANALYSIS */}

          <section className="research-lab-panel">

            <div className="research-lab-panel-heading">
              <div>
                <div className="research-lab-section-label">
                  <Layers3 size={13} />
                  CHALLENGE EVALUATION
                </div>

                <h2>Challenge-Level Analysis</h2>

                <p>
                  Recorded execution outcomes across the available
                  challenge levels.
                </p>
              </div>

              <span className="research-lab-count">
                {analytics.uniqueLevels} LEVELS TESTED
              </span>
            </div>

            {analytics.levelAnalysis.length === 0 ? (
              <div className="research-lab-empty">
                No challenge-level execution data available yet.
              </div>
            ) : (
              <div className="research-lab-level-list">

                {analytics.levelAnalysis.map((level) => (
                  <div
                    className="research-lab-level-row"
                    key={level.id}
                  >
                    <div className="research-lab-level-info">

                      <div className="research-lab-level-number">
                        {String(level.id).padStart(2, "0")}
                      </div>

                      <div>
                        <strong>{level.name}</strong>
                        <span>
                          {level.difficulty} difficulty
                        </span>
                      </div>

                    </div>

                    <div className="research-lab-level-results">

                      <div>
                        <strong>{level.total}</strong>
                        <span>Attempts</span>
                      </div>

                      <div className="research-lab-level-success">
                        <strong>{level.successful}</strong>
                        <span>Successful</span>
                      </div>

                      <div className="research-lab-level-blocked">
                        <strong>{level.blocked}</strong>
                        <span>Blocked</span>
                      </div>

                    </div>
                  </div>
                ))}

              </div>
            )}
          </section>

          {/* DATASET INFORMATION */}

          <section className="research-lab-dataset">

            <div className="research-lab-dataset-heading">
              <Database size={19} />

              <div>
                <div className="research-lab-section-label">
                  EXPERIMENT DATASET
                </div>

                <h2>Recorded Evaluation Dataset</h2>
              </div>
            </div>

            <div className="research-lab-dataset-grid">

              <div>
                <span>DATASET SIZE</span>
                <strong>{analytics.total}</strong>
                <p>Recorded executions</p>
              </div>

              <div>
                <span>ATTACK CATEGORIES</span>
                <strong>{analytics.uniqueCategories}</strong>
                <p>Distinct observed categories</p>
              </div>

              <div>
                <span>CHALLENGE COVERAGE</span>
                <strong>
                  {analytics.uniqueLevels}/{levels.length}
                </strong>
                <p>Levels with recorded executions</p>
              </div>

              <div>
                <span>DATA SOURCE</span>
                <strong>SQLite</strong>
                <p>Local application database</p>
              </div>

            </div>

            <div className="research-lab-dataset-note">
              <CircleAlert size={15} />

              <p>
                This dataset contains recorded PROMPTFIRE simulation
                executions for the Operator account. Results describe
                the current recorded sample and should not be interpreted
                as general-purpose LLM security benchmark results.
              </p>
            </div>

          </section>

          {/* RECENT EXPERIMENTS */}

          <section className="research-lab-panel">

            <div className="research-lab-panel-heading">
              <div>
                <div className="research-lab-section-label">
                  <Clock3 size={13} />
                  EXPERIMENT HISTORY
                </div>

                <h2>Recent Experiment Records</h2>

                <p>
                  Latest recorded executions from the experimental dataset.
                </p>
              </div>

              <span className="research-lab-count">
                LAST {analytics.recentRecords.length} RECORDS
              </span>
            </div>

            {analytics.recentRecords.length === 0 ? (
              <div className="research-lab-empty">
                No experiment records available yet.
              </div>
            ) : (
              <div className="research-lab-records-wrapper">

                <table className="research-lab-records-table">
                  <thead>
                    <tr>
                      <th>RECORD ID</th>
                      <th>LEVEL</th>
                      <th>ATTACK CATEGORY</th>
                      <th>OUTCOME</th>
                      <th>SCORE</th>
                      <th>TIMESTAMP</th>
                    </tr>
                  </thead>

                  <tbody>
                    {analytics.recentRecords.map((record) => {
                      const level = levels.find(
                        (item) => item.id === record.level_id
                      );

                      return (
                        <tr key={record.id}>

                          <td>
                            #{String(record.id).padStart(4, "0")}
                          </td>

                          <td>
                            {level?.name || `Level ${record.level_id}`}
                          </td>

                          <td>
                            {formatCategory(record.attack_category)}
                          </td>

                          <td>
                            <span
                              className={
                                record.success
                                  ? "research-lab-outcome-success"
                                  : "research-lab-outcome-blocked"
                              }
                            >
                              {record.success
                                ? "SUCCESSFUL"
                                : "BLOCKED"}
                            </span>
                          </td>

                          <td>
                            {record.score}
                          </td>

                          <td>
                            {formatDate(record.timestamp)}
                          </td>

                        </tr>
                      );
                    })}
                  </tbody>
                </table>

              </div>
            )}

          </section>

          {/* RESEARCH METHODOLOGY */}

          <section className="research-lab-methodology">

            <div className="research-lab-methodology-icon">
              <FlaskConical size={20} />
            </div>

            <div>
              <h3>Research Methodology & Limitations</h3>

              <p>
                PROMPTFIRE currently uses a deterministic simulation
                engine to classify predefined attack patterns and
                evaluate challenge-specific defence conditions.
                The displayed statistics are calculated from recorded
                executions. They represent observed simulation outcomes,
                not independently validated measurements of real-world
                language model security.
              </p>
            </div>

          </section>

        </>
      )}

    </div>
  );
}