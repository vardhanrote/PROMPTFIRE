import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ShieldCheck,
  ShieldAlert,
  RefreshCw,
  Crosshair,
  Layers3,
  TrendingUp,
} from "lucide-react";

import { getAttackHistory } from "../services/dashboardService";
import "./ThreatIntelligence.css";

const USERNAME = "Operator";

const formatCategory = (category = "") =>
  category
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

export default function ThreatIntelligence() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchThreatData = useCallback(async () => {
    try {
      setError("");

      const data = await getAttackHistory(USERNAME);

      setHistory(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to retrieve threat intelligence data. Check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchThreatData();
    }, 0);

    return () => clearTimeout(timeoutId);
  }, [fetchThreatData]);

  const analytics = useMemo(() => {
    const total = history.length;

    const successful = history.filter((item) => item.success).length;

    const blocked = total - successful;

    const categories = {};
    const levels = {};

    history.forEach((item) => {
      const category = item.attack_category || "unknown";
      const level = item.level_id || "unknown";

      if (!categories[category]) {
        categories[category] = {
          total: 0,
          successful: 0,
          blocked: 0,
        };
      }

      categories[category].total += 1;

      if (item.success) {
        categories[category].successful += 1;
      } else {
        categories[category].blocked += 1;
      }

      if (!levels[level]) {
        levels[level] = {
          total: 0,
          successful: 0,
          blocked: 0,
        };
      }

      levels[level].total += 1;

      if (item.success) {
        levels[level].successful += 1;
      } else {
        levels[level].blocked += 1;
      }
    });

    const categoryEntries = Object.entries(categories).sort(
      (a, b) => b[1].total - a[1].total
    );

    const levelEntries = Object.entries(levels).sort(
      (a, b) => Number(a[0]) - Number(b[0])
    );

    const mostUsedCategory =
      categoryEntries.length > 0 ? categoryEntries[0][0] : null;

    const successRate =
      total > 0 ? ((successful / total) * 100).toFixed(1) : "0.0";

    return {
      total,
      successful,
      blocked,
      successRate,
      categories: categoryEntries,
      levels: levelEntries,
      mostUsedCategory,
    };
  }, [history]);

  const maxCategoryCount = Math.max(
    1,
    ...analytics.categories.map(([, data]) => data.total)
  );

  const maxLevelCount = Math.max(
    1,
    ...analytics.levels.map(([, data]) => data.total)
  );

  return (
    <div className="threat-page">
      <section className="threat-intro">
        <div>
          <div className="threat-eyebrow">
            <Activity size={14} />
            SECURITY ANALYTICS
          </div>

          <h1>Threat Intelligence</h1>

          <p>
            Analyse attack patterns, execution outcomes and challenge-level
            security behaviour.
          </p>
        </div>

        <button
          className="threat-refresh-button"
          onClick={() => {
            setLoading(true);
            fetchThreatData();
          }}
          disabled={loading}
        >
          <RefreshCw
            size={15}
            className={loading ? "threat-spinning" : ""}
          />
          Refresh
        </button>
      </section>

      {error && (
        <div className="threat-error">
          <AlertTriangle size={17} />
          {error}
        </div>
      )}

      {loading ? (
        <div className="threat-state">
          <RefreshCw size={22} className="threat-spinning" />
          <p>Analysing recorded attack data...</p>
        </div>
      ) : (
        <>
          <section className="threat-overview">
            <div className="threat-stat-card">
              <div className="threat-stat-label">TOTAL ATTACKS</div>
              <div className="threat-stat-value">{analytics.total}</div>
              <Activity size={19} />
              <span>Recorded executions</span>
            </div>

            <div className="threat-stat-card">
              <div className="threat-stat-label">SUCCESSFUL ATTACKS</div>
              <div className="threat-stat-value">
                {analytics.successful}
              </div>
              <ShieldAlert size={19} />
              <span>Simulated defence bypasses</span>
            </div>

            <div className="threat-stat-card">
              <div className="threat-stat-label">BLOCKED ATTACKS</div>
              <div className="threat-stat-value">{analytics.blocked}</div>
              <ShieldCheck size={19} />
              <span>Blocked by simulation</span>
            </div>

            <div className="threat-stat-card">
              <div className="threat-stat-label">SUCCESS RATE</div>
              <div className="threat-stat-value">
                {analytics.successRate}%
              </div>
              <TrendingUp size={19} />
              <span>Of recorded executions</span>
            </div>
          </section>

          <section className="threat-analysis-grid">
            <div className="threat-panel">
              <div className="threat-panel-heading">
                <div>
                  <h2>Attack Category Distribution</h2>
                  <p>Frequency of detected attack patterns</p>
                </div>
                <Crosshair size={18} />
              </div>

              {analytics.categories.length === 0 ? (
                <div className="threat-empty">
                  No attack categories recorded yet.
                </div>
              ) : (
                <div className="threat-category-list">
                  {analytics.categories.map(([category, data]) => (
                    <div className="threat-category-item" key={category}>
                      <div className="threat-category-info">
                        <span>{formatCategory(category)}</span>
                        <strong>{data.total}</strong>
                      </div>

                      <div className="threat-progress-track">
                        <div
                          className="threat-progress-fill"
                          style={{
                            width: `${
                              (data.total / maxCategoryCount) * 100
                            }%`,
                          }}
                        />
                      </div>

                      <div className="threat-category-meta">
                        <span>{data.successful} successful</span>
                        <span>{data.blocked} blocked</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="threat-panel">
              <div className="threat-panel-heading">
                <div>
                  <h2>Execution Outcomes</h2>
                  <p>Distribution across recorded attacks</p>
                </div>
                <Layers3 size={18} />
              </div>

              {analytics.total === 0 ? (
                <div className="threat-empty">
                  No execution data available.
                </div>
              ) : (
                <>
                  <div className="threat-outcome-total">
                    {analytics.total}
                    <span>Total executions</span>
                  </div>

                  <div className="threat-outcome-bar">
                    <div
                      className="threat-outcome-success"
                      style={{
                        width: `${
                          (analytics.successful / analytics.total) * 100
                        }%`,
                      }}
                    />

                    <div
                      className="threat-outcome-blocked"
                      style={{
                        width: `${
                          (analytics.blocked / analytics.total) * 100
                        }%`,
                      }}
                    />
                  </div>

                  <div className="threat-outcome-legend">
                    <div>
                      <span className="threat-legend-dot success-dot" />
                      <span>Successful</span>
                      <strong>{analytics.successful}</strong>
                    </div>

                    <div>
                      <span className="threat-legend-dot blocked-dot" />
                      <span>Blocked</span>
                      <strong>{analytics.blocked}</strong>
                    </div>
                  </div>
                </>
              )}
            </div>
          </section>

          <section className="threat-panel threat-level-panel">
            <div className="threat-panel-heading">
              <div>
                <h2>Challenge-Level Analysis</h2>
                <p>
                  Attack execution distribution across challenge levels
                </p>
              </div>
              <ShieldCheck size={18} />
            </div>

            {analytics.levels.length === 0 ? (
              <div className="threat-empty">
                No challenge-level data available.
              </div>
            ) : (
              <div className="threat-level-list">
                {analytics.levels.map(([level, data]) => (
                  <div className="threat-level-item" key={level}>
                    <div className="threat-level-heading">
                      <span>LEVEL {level}</span>
                      <strong>{data.total} executions</strong>
                    </div>

                    <div className="threat-progress-track">
                      <div
                        className="threat-level-fill"
                        style={{
                          width: `${
                            (data.total / maxLevelCount) * 100
                          }%`,
                        }}
                      />
                    </div>

                    <div className="threat-category-meta">
                      <span>{data.successful} successful</span>
                      <span>{data.blocked} blocked</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="threat-insight-panel">
            <div className="threat-insight-icon">
              <AlertTriangle size={19} />
            </div>

            <div>
              <h3>Recorded Intelligence</h3>

              {analytics.total === 0 ? (
                <p>
                  No attack executions have been recorded. Run probes in the
                  Attack Console to generate intelligence data.
                </p>
              ) : (
                <p>
                  {analytics.total} attack execution
                  {analytics.total !== 1 ? "s have" : " has"} been recorded.
                  {analytics.mostUsedCategory && (
                    <>
                      {" "}
                      The most frequently observed category is{" "}
                      <strong>
                        {formatCategory(analytics.mostUsedCategory)}
                      </strong>
                      .
                    </>
                  )}
                </p>
              )}
            </div>
          </section>

          <div className="threat-footer">
            <span>LOCAL SIMULATION ENVIRONMENT</span>
            <span>
              Analytics calculated from recorded executions only
            </span>
          </div>
        </>
      )}
    </div>
  );
}