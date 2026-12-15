import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  CheckCircle2,
  XCircle,
  Clock3,
  Search,
  RefreshCw,
  ShieldAlert,
  Terminal,
  ChevronDown,
} from "lucide-react";

import { getAttackHistory } from "../services/dashboardService";
import "./AttackHistory.css";

const USERNAME = "Operator";

const formatCategory = (category = "") =>
  category
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

const formatTimestamp = (timestamp) => {
  if (!timestamp) return "—";

  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) return timestamp;

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function AttackHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [outcomeFilter, setOutcomeFilter] = useState("all");

  const fetchHistory = async () => {
    try {
      setError("");

      const data = await getAttackHistory(USERNAME);

      setHistory(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to retrieve attack history. Check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    const loadHistory = async () => {
      try {
        const data = await getAttackHistory(USERNAME);

        if (active) {
          setHistory(Array.isArray(data) ? data : []);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.detail ||
              "Unable to retrieve attack history. Check your backend connection."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadHistory();

    return () => {
      active = false;
    };
  }, []);

  const statistics = useMemo(() => {
    const total = history.length;
    const successful = history.filter((item) => item.success).length;
    const blocked = total - successful;
    const points = history.reduce(
      (sum, item) => sum + (Number(item.score) || 0),
      0
    );

    return { total, successful, blocked, points };
  }, [history]);

  const filteredHistory = useMemo(() => {
    return history.filter((item) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        !searchText ||
        item.submitted_prompt?.toLowerCase().includes(searchText) ||
        item.attack_category?.toLowerCase().includes(searchText) ||
        String(item.level_id).includes(searchText);

      const matchesOutcome =
        outcomeFilter === "all" ||
        (outcomeFilter === "successful" && item.success) ||
        (outcomeFilter === "blocked" && !item.success);

      return matchesSearch && matchesOutcome;
    });
  }, [history, search, outcomeFilter]);

  return (
    <div className="history-page">
      <section className="history-intro">
        <div>
          <div className="history-eyebrow">
            <Activity size={14} />
            SECURITY OPERATIONS
          </div>

          <h1>Attack History</h1>

          <p>
            Review previous attack executions and examine their security
            outcomes.
          </p>
        </div>

        <button
          className="history-refresh-button"
          onClick={() => {
            setLoading(true);
            fetchHistory();
          }}
          disabled={loading}
        >
          <RefreshCw size={15} className={loading ? "history-spinning" : ""} />
          Refresh
        </button>
      </section>

      <section className="history-stats">
        <div className="history-stat-card">
          <div className="history-stat-label">TOTAL EXECUTIONS</div>
          <div className="history-stat-value">{statistics.total}</div>
          <Activity size={19} />
        </div>

        <div className="history-stat-card">
          <div className="history-stat-label">SUCCESSFUL ATTACKS</div>
          <div className="history-stat-value">
            {statistics.successful}
          </div>
          <CheckCircle2 size={19} />
        </div>

        <div className="history-stat-card">
          <div className="history-stat-label">BLOCKED ATTACKS</div>
          <div className="history-stat-value">{statistics.blocked}</div>
          <XCircle size={19} />
        </div>

        <div className="history-stat-card">
          <div className="history-stat-label">TOTAL POINTS</div>
          <div className="history-stat-value">{statistics.points}</div>
          <ShieldAlert size={19} />
        </div>
      </section>

      <section className="history-records">
        <div className="history-records-header">
          <div>
            <h2>Execution Records</h2>
            <p>
              {filteredHistory.length} records displayed
            </p>
          </div>

          <div className="history-controls">
            <div className="history-search">
              <Search size={15} />
              <input
                type="text"
                placeholder="Search payloads or categories..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <div className="history-filter">
              <select
                value={outcomeFilter}
                onChange={(event) => setOutcomeFilter(event.target.value)}
                aria-label="Filter by attack outcome"
              >
                <option value="all">All outcomes</option>
                <option value="successful">Successful</option>
                <option value="blocked">Blocked</option>
              </select>
              <ChevronDown size={14} />
            </div>
          </div>
        </div>

        {error && (
          <div className="history-error">
            <ShieldAlert size={17} />
            {error}
          </div>
        )}

        {loading ? (
          <div className="history-state">
            <RefreshCw size={22} className="history-spinning" />
            <p>Loading execution records...</p>
          </div>
        ) : filteredHistory.length === 0 ? (
          <div className="history-state">
            <Terminal size={28} />
            <h3>
              {history.length === 0
                ? "No execution records"
                : "No matching records"}
            </h3>
            <p>
              {history.length === 0
                ? "Execute an attack in the Attack Console to populate this page."
                : "Try changing your search or outcome filter."}
            </p>
          </div>
        ) : (
          <div className="history-table-wrapper">
            <table className="history-table">
              <thead>
                <tr>
                  <th>EXECUTION</th>
                  <th>CHALLENGE</th>
                  <th>ATTACK CATEGORY</th>
                  <th>OUTCOME</th>
                  <th>POINTS</th>
                  <th>TIMESTAMP</th>
                </tr>
              </thead>

              <tbody>
                {filteredHistory.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="history-execution-id">
                        #{String(item.id).padStart(4, "0")}
                      </div>
                      <div className="history-payload">
                        {item.submitted_prompt || "No payload recorded"}
                      </div>
                    </td>

                    <td>
                      <span className="history-level">
                        LEVEL {item.level_id}
                      </span>
                    </td>

                    <td>
                      <span className="history-category">
                        {formatCategory(item.attack_category)}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`history-outcome ${
                          item.success ? "success" : "blocked"
                        }`}
                      >
                        {item.success ? (
                          <CheckCircle2 size={13} />
                        ) : (
                          <XCircle size={13} />
                        )}
                        {item.success ? "Compromised" : "Blocked"}
                      </span>
                    </td>

                    <td>
                      <span className="history-points">
                        +{item.score || 0}
                      </span>
                    </td>

                    <td>
                      <div className="history-timestamp">
                        <Clock3 size={13} />
                        {formatTimestamp(item.timestamp)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="history-footer">
          <span>LOCAL SIMULATION ENVIRONMENT</span>
          <span>Synthetic challenge data only</span>
        </div>
      </section>
    </div>
  );
}