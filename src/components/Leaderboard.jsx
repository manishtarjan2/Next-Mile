import React, { useState } from "react";
import { reviews, trains } from "../data/mockData";

export default function Leaderboard() {
  const [filterCategory, setFilterCategory] = useState("All");

  // Get sorted trains for rankings
  const topTrains = [...trains]
    .sort((a, b) => b.ratings.pantry.total - a.ratings.pantry.total);

  const bottomTrains = [...trains]
    .sort((a, b) => a.ratings.pantry.total - b.ratings.pantry.total);

  // Filter reviews
  const filteredReviews = filterCategory === "All"
    ? reviews
    : reviews.filter(r => r.category === filterCategory);

  const categories = ["All", "Pantry", "E-Catering", "Stalls", "Water"];

  const renderStars = (rating) => {
    return "★".repeat(rating) + "☆".repeat(5 - rating);
  };

  return (
    <div style={{ marginTop: "2rem" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: "1.6rem" }}>Quality Leaderboard & Reviews</h2>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
          See which trains are leading in cleanliness and food safety, and read verified reviews from fellow passengers.
        </p>
      </div>

      <div className="board-container">
        {/* Left column: Leaderboard & Alerts */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {/* Best Rated Trains */}
          <div className="board-card glass-panel">
            <h3 className="board-title">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="2.5">
                <circle cx="12" cy="8" r="7" />
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
              </svg>
              Top Rated Trains for Catering
            </h3>
            <div className="rank-list">
              {topTrains.slice(0, 3).map((train, index) => (
                <div key={train.id} className="rank-item">
                  <div className="rank-position">#{index + 1}</div>
                  <div className="rank-train-details">
                    <span className="rank-train-name">{train.name}</span>
                    <span className="rank-train-number">Train {train.number}</span>
                  </div>
                  <span className="rank-score good">{train.ratings.pantry.total.toFixed(1)}/5</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hygiene Alerts / Bottom Trains */}
          <div className="board-card glass-panel" style={{ borderColor: "rgba(238, 82, 83, 0.2)" }}>
            <h3 className="board-title" style={{ color: "var(--color-danger)" }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-danger)" strokeWidth="2.5">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              Hygiene & Quality Alerts
            </h3>
            <div className="rank-list">
              {bottomTrains.slice(0, 2).map((train, index) => (
                <div key={train.id} className="rank-item" style={{ borderLeft: "3px solid var(--color-danger)" }}>
                  <div className="rank-position" style={{ color: "var(--color-danger)" }}>!</div>
                  <div className="rank-train-details">
                    <span className="rank-train-name">{train.name}</span>
                    <span className="rank-train-number">Pantry Hygiene Score: {train.ratings.pantry.hygiene.toFixed(1)}/5.0</span>
                  </div>
                  <span className="rank-score bad">{train.ratings.pantry.total.toFixed(1)}/5</span>
                </div>
              ))}
            </div>
            <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "1rem", fontStyle: "italic" }}>
              * Alerts are generated automatically when a train's catering score drops below 3.5/5.0 or reports of spoiled food increase.
            </p>
          </div>
        </div>

        {/* Right column: Passenger Feed */}
        <div className="glass-panel" style={{ padding: "1.5rem" }}>
          <h3 style={{ fontSize: "1.2rem", marginBottom: "1rem" }}>Passenger Review Hub</h3>

          {/* Filtering pills */}
          <div className="filter-container" style={{ justifyContent: "flex-start", gap: "0.5rem", marginBottom: "1.25rem" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-pill ${filterCategory === cat ? "active" : ""}`}
                onClick={() => setFilterCategory(cat)}
                style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem" }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Feed List */}
          <div className="review-feed">
            {filteredReviews.length === 0 ? (
              <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", textAlign: "center", padding: "2rem" }}>
                No reviews found under this category.
              </p>
            ) : (
              filteredReviews.map((rev) => (
                <div key={rev.id} className={`review-card glass-panel status-${rev.status.toLowerCase()}`} style={{ background: "var(--bg-secondary)", border: "1px solid rgba(15, 26, 48, 0.06)" }}>
                  <div className="rev-header">
                    <span className="rev-author">{rev.passengerName}</span>
                    <span className="rev-date">{rev.date}</span>
                  </div>
                  <div className="rev-meta">
                    <span className="rev-stars">{renderStars(rev.rating)}</span>
                    <span style={{ color: "var(--text-muted)" }}>|</span>
                    <span className="rev-tag">{rev.category}</span>
                    <span style={{ color: "var(--text-muted)" }}>|</span>
                    <span style={{ color: "var(--accent-saffron)", fontWeight: 500 }}>
                      {rev.trainNumber} ({rev.trainName})
                    </span>
                  </div>
                  <p className="rev-body">"{rev.comment}"</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
