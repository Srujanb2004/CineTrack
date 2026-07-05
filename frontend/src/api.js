import axios from "axios";

const client = axios.create({ baseURL: "http://localhost:8000" });

export const searchTitles = (query, mediaType) =>
  client.get("/search", { params: { query, media_type: mediaType } }).then((r) => r.data);

export const addToWatchlist = (tmdbId, mediaType) =>
  client.post("/watchlist", { tmdb_id: tmdbId, media_type: mediaType }).then((r) => r.data);

export const getWatchlist = (status) =>
  client.get("/watchlist", { params: status ? { status } : {} }).then((r) => r.data);

export const updateWatchlistItem = (id, updates) =>
  client.patch(`/watchlist/${id}`, updates).then((r) => r.data);

export const deleteWatchlistItem = (id) => client.delete(`/watchlist/${id}`);

export const getGenreAnalytics = () => client.get("/analytics/genres").then((r) => r.data);

export const getRatingAnalytics = () => client.get("/analytics/ratings").then((r) => r.data);
