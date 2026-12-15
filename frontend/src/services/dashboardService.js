import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const getLevels = async () => {
  const response = await api.get("/levels");
  return response.data;
};

export const getAttackHistory = async (username) => {
  const response = await api.get(`/history/${encodeURIComponent(username)}`);
  return response.data;
};

export const getLeaderboard = async () => {
  const response = await api.get("/leaderboard");
  return response.data;
};

export default api;