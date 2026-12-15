import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Trophy,
  Medal,
  Users,
  Target,
  Zap,
  RefreshCw,
  ShieldCheck,
  Activity,
} from "lucide-react";

import { getLeaderboard } from "../services/dashboardService";
import "./Leaderboard.css";

const USERNAME = "Operator";

export default function Leaderboard() {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchLeaderboard = useCallback(async () => {
    try {
      setError("");

      const data = await getLeaderboard();

      setPlayers(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to retrieve leaderboard data. Check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchLeaderboard();
    }, 0);

    return () => clearTimeout(timeoutId);
  }, [fetchLeaderboard]);

  const statistics = useMemo(() => {
    const totalPlayers = players.length;

    const totalPoints = players.reduce(
      (sum, player) => sum + (Number(player.total_score) || 0),
      0
    );

    const totalAttempts = players.reduce(
      (sum, player) => sum + (Number(player.attempts) || 0),
      0
    );

    const operator = players.find(
      (player) =>
        player.username?.toLowerCase() === USERNAME.toLowerCase()
    );

    return {
      totalPlayers,
      totalPoints,
      totalAttempts,
      operator,
    };
  }, [players]);

  const getRankLabel = (rank) => {
    if (rank === 1) return "1ST";
    if (rank === 2) return "2ND";
    if (rank === 3) return "3RD";
    return `#${rank}`;
  };

  const getRankIcon = (rank) => {
    if (rank === 1) return <Trophy size={18} />;
    if (rank === 2) return <Medal size={18} />;
    if (rank === 3) return <Medal size={18} />;
    return null;
  };

  return (
    <div className="leaderboard-page">
      <section className="leaderboard-intro">
        <div>
          <div className="leaderboard-eyebrow">
            <Trophy size={14} />
            COMPETITIVE INTELLIGENCE
          </div>

          <h1>Leaderboard</h1>

          <p>
            Track operator performance, compare attack scores and explore
            the current rankings.
          </p>
        </div>

        <button
          className="leaderboard-refresh"
          onClick={() => {
            setLoading(true);
            fetchLeaderboard();
          }}
          disabled={loading}
        >
          <RefreshCw
            size={15}
            className={loading ? "leaderboard-spinning" : ""}
          />
          Refresh
        </button>
      </section>

      {error && (
        <div className="leaderboard-error">
          <ShieldCheck size={17} />
          {error}
        </div>
      )}

      {loading ? (
        <div className="leaderboard-state">
          <RefreshCw size={22} className="leaderboard-spinning" />
          <p>Loading operator rankings...</p>
        </div>
      ) : (
        <>
          <section className="leaderboard-stats">
            <div className="leaderboard-stat-card">
              <div className="leaderboard-stat-label">TOTAL OPERATORS</div>
              <div className="leaderboard-stat-value">
                {statistics.totalPlayers}
              </div>
              <Users size={19} />
              <span>Ranked participants</span>
            </div>

            <div className="leaderboard-stat-card">
              <div className="leaderboard-stat-label">TOTAL POINTS</div>
              <div className="leaderboard-stat-value">
                {statistics.totalPoints.toLocaleString("en-IN")}
              </div>
              <Zap size={19} />
              <span>Points across all operators</span>
            </div>

            <div className="leaderboard-stat-card">
              <div className="leaderboard-stat-label">TOTAL ATTEMPTS</div>
              <div className="leaderboard-stat-value">
                {statistics.totalAttempts}
              </div>
              <Target size={19} />
              <span>Recorded executions</span>
            </div>

            <div className="leaderboard-stat-card">
              <div className="leaderboard-stat-label">YOUR RANK</div>
              <div className="leaderboard-stat-value">
                {statistics.operator
                  ? getRankLabel(statistics.operator.rank)
                  : "—"}
              </div>
              <Trophy size={19} />
              <span>
                {statistics.operator
                  ? "Current operator position"
                  : "No ranking available"}
              </span>
            </div>
          </section>

          <section className="leaderboard-table-section">
            <div className="leaderboard-section-heading">
              <div>
                <h2>Operator Rankings</h2>
                <p>
                  {players.length} ranked{" "}
                  {players.length === 1 ? "operator" : "operators"}
                </p>
              </div>

              <div className="leaderboard-live-indicator">
                <span />
                DATABASE CONNECTED
              </div>
            </div>

            {players.length === 0 ? (
              <div className="leaderboard-state">
                <Trophy size={30} />
                <h3>No rankings available</h3>
                <p>
                  Execute successful challenges to start earning points
                  and appear on the leaderboard.
                </p>
              </div>
            ) : (
              <div className="leaderboard-table-wrapper">
                <table className="leaderboard-table">
                  <thead>
                    <tr>
                      <th>RANK</th>
                      <th>OPERATOR</th>
                      <th>ATTEMPTS</th>
                      <th>TOTAL SCORE</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>

                  <tbody>
                    {players.map((player) => {
                      const isCurrentOperator =
                        player.username?.toLowerCase() ===
                        USERNAME.toLowerCase();

                      return (
                        <tr
                          key={player.username}
                          className={
                            isCurrentOperator
                              ? "leaderboard-current-player"
                              : ""
                          }
                        >
                          <td>
                            <div
                              className={`leaderboard-rank rank-${player.rank}`}
                            >
                              {getRankIcon(player.rank)}
                              {getRankLabel(player.rank)}
                            </div>
                          </td>

                          <td>
                            <div className="leaderboard-player">
                              <div className="leaderboard-avatar">
                                {player.username
                                  ?.charAt(0)
                                  .toUpperCase() || "?"}
                              </div>

                              <div>
                                <div className="leaderboard-player-name">
                                  {player.username}
                                  {isCurrentOperator && (
                                    <span className="leaderboard-you">
                                      YOU
                                    </span>
                                  )}
                                </div>

                                <div className="leaderboard-player-role">
                                  RED TEAM OPERATOR
                                </div>
                              </div>
                            </div>
                          </td>

                          <td>
                            <span className="leaderboard-attempts">
                              {player.attempts}
                            </span>
                          </td>

                          <td>
                            <span className="leaderboard-score">
                              {Number(
                                player.total_score || 0
                              ).toLocaleString("en-IN")}
                            </span>
                          </td>

                          <td>
                            <span className="leaderboard-status">
                              <span />
                              ACTIVE
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            <div className="leaderboard-footer">
              <span>LOCAL SIMULATION ENVIRONMENT</span>
              <span>Rankings calculated from recorded challenge scores</span>
            </div>
          </section>

          <section className="leaderboard-info">
            <div className="leaderboard-info-icon">
              <Activity size={19} />
            </div>

            <div>
              <h3>Ranking Methodology</h3>
              <p>
                Operators are ranked according to their accumulated
                challenge scores. The leaderboard uses the rankings and
                statistics returned by the PROMPTFIRE backend.
              </p>
            </div>
          </section>
        </>
      )}
    </div>
  );
}