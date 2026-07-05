import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { getGenreAnalytics, getRatingAnalytics, getWatchlist } from "../api";

const ORANGE = "#ff4c00";
const GRID = "#2c2c2c";
const MUTED = "#b9b9b9";

const tooltipStyle = {
  contentStyle: {
    background: "#1a1a1a",
    border: "1px solid #2c2c2c",
    fontFamily: "inherit",
  },
  labelStyle: { color: "#ffffff" },
  itemStyle: { color: ORANGE },
};

export default function Dashboard() {
  const [genreData, setGenreData] = useState([]);
  const [ratingData, setRatingData] = useState([]);
  const [items, setItems] = useState([]);

  useEffect(() => {
    getGenreAnalytics().then(setGenreData);
    getRatingAnalytics().then(setRatingData);
    getWatchlist().then(setItems);
  }, []);

  const completed = items.filter((i) => i.status === "completed").length;
  const watching = items.filter((i) => i.status === "watching").length;
  const planned = items.filter((i) => i.status === "plan_to_watch").length;
  const rated = items.filter((i) => i.user_rating != null);
  const avgRating =
    rated.length > 0
      ? (rated.reduce((sum, i) => sum + i.user_rating, 0) / rated.length).toFixed(1)
      : null;

  const topGenres = genreData.slice(0, 8);

  return (
    <div className="dashboard">
      <h2 className="dashboard-title">Your Stats</h2>

      {/* Watch-status tracking at a glance */}
      <div className="stat-row">
        <div className="stat-tile">
          <div className="stat-value">{items.length}</div>
          <div className="stat-label">Titles Tracked</div>
        </div>
        <div className="stat-tile">
          <div className="stat-value">{planned}</div>
          <div className="stat-label">Plan to Watch</div>
        </div>
        <div className="stat-tile">
          <div className="stat-value">{watching}</div>
          <div className="stat-label">Watching</div>
        </div>
        <div className="stat-tile">
          <div className="stat-value">{completed}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-tile">
          <div className="stat-value">
            {avgRating ?? "—"}
            {avgRating && <span className="stat-unit"> / 5 ★</span>}
          </div>
          <div className="stat-label">Avg Rating</div>
        </div>
      </div>

      <div className="chart-box">
        <h3>Top Genres in Your Watchlist</h3>
        {topGenres.length === 0 ? (
          <p className="muted">Add some titles to your watchlist to see this chart.</p>
        ) : (
          <ResponsiveContainer width="100%" height={Math.max(200, topGenres.length * 44)}>
            <BarChart data={topGenres} layout="vertical" margin={{ left: 10, right: 40 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID} horizontal={false} />
              <XAxis type="number" allowDecimals={false} stroke={MUTED} tickLine={false} />
              <YAxis
                type="category"
                dataKey="genre"
                width={110}
                stroke={MUTED}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip {...tooltipStyle} cursor={{ fill: "rgba(255,255,255,0.05)" }} />
              <Bar dataKey="count" name="Titles" fill={ORANGE} barSize={16} radius={[0, 4, 4, 0]}>
                <LabelList dataKey="count" position="right" fill={MUTED} fontSize={12} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="chart-box">
        <h3>Your Ratings Over Time</h3>
        {ratingData.length === 0 ? (
          <p className="muted">Rate some titles in your watchlist to see this chart.</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={ratingData} margin={{ right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID} vertical={false} />
              <XAxis dataKey="title" hide />
              <YAxis
                domain={[0, 5]}
                ticks={[0, 1, 2, 3, 4, 5]}
                stroke={MUTED}
                tickLine={false}
                label={{ value: "Stars", angle: -90, position: "insideLeft", fill: MUTED }}
              />
              <Tooltip {...tooltipStyle} formatter={(v) => [`${v} ★`, "Your rating"]} />
              <Line
                type="monotone"
                dataKey="user_rating"
                stroke={ORANGE}
                strokeWidth={2}
                dot={{ r: 4, fill: ORANGE, strokeWidth: 0 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
