import React, { useState, useRef, useEffect } from "react";
import logoImg from "../assets/logo.jpg";

export default function Hero({ trains, selectedTrain, onTrainSelect }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const dropdownRef = useRef(null);

  // Filter trains based on search input
  const filteredTrains = trains.filter(
    (train) =>
      train.number.includes(searchTerm) ||
      train.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Close suggestions dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (train) => {
    onTrainSelect(train);
    setSearchTerm(`${train.number} - ${train.name}`);
    setShowSuggestions(false);
  };

  // Synchronize input with selectedTrain if changed elsewhere
  useEffect(() => {
    if (selectedTrain) {
      setSearchTerm(`${selectedTrain.number} - ${selectedTrain.name}`);
    } else {
      setSearchTerm("");
    }
  }, [selectedTrain]);

  return (
    <header className="hero">
      <div className="hero-grid">
        {/* Left column: Text, Title & Search */}
        <div className="hero-content">
          <div className="hero-tagline">GOOD FOOD. EVERY JOURNEY. TOGETHER.</div>
          <h1 className="hero-title">Compare & Plan Your Train Food</h1>
          <p className="hero-desc">
            Compare pantry cars, platform stalls, and e-catering. Spot counterfeit water brands, build your journey food calendar, and report hygiene complaints in real-time.
          </p>

          {/* Train Search Input with Autocomplete */}
          <div className="search-container glass-panel" ref={dropdownRef}>
            <div className="search-box-wrapper">
              <input
                type="text"
                className="search-input"
                placeholder="Search by Train Name or Number (e.g. 12626, Rajdhani)..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
              />
              <button className="search-button">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <span>Search</span>
              </button>

              {showSuggestions && searchTerm && filteredTrains.length > 0 && (
                <ul className="suggestions-list">
                  {filteredTrains.map((train) => (
                    <li
                      key={train.id}
                      className="suggestion-item"
                      onClick={() => handleSelect(train)}
                    >
                      <span style={{ fontWeight: 600 }}>{train.number}</span>
                      <span style={{ color: "var(--text-secondary)" }}>
                        {train.name}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Right column: Next Mile Visual Brand Card */}
        <div className="hero-brand-card-container">
          <div className="hero-brand-card glass-panel">
            <img 
              src={logoImg} 
              alt="Next Mile Brand Logo" 
              className="brand-logo-large" 
            />
            <div className="brand-pillars">
              <div className="pillar-item">
                <span className="pillar-icon">🛡️</span>
                <div className="pillar-text">
                  <strong>TRUSTED</strong>
                  <span>FSSAI Mock Audited Partner</span>
                </div>
              </div>
              <div className="pillar-item">
                <span className="pillar-icon">👥</span>
                <div className="pillar-text">
                  <strong>CONNECTED</strong>
                  <span>Passenger Reviews & Stats</span>
                </div>
              </div>
              <div className="pillar-item">
                <span className="pillar-icon">🍳</span>
                <div className="pillar-text">
                  <strong>MADE WITH CARE</strong>
                  <span>Meal Planner & Safe Water Guide</span>
                </div>
              </div>
            </div>
            <div style={{ marginTop: "1rem", textAlign: "center", fontSize: "0.85rem", fontStyle: "italic", color: "var(--accent-saffron)", fontWeight: 600 }}>
              Har Safar, Hum Saath. ❤️
            </div>
          </div>
        </div>
      </div>

      {/* Key Dashboard Stats */}
      <div className="stats-grid">
        <div className="stat-card glass-panel">
          <div className="stat-number">4,280+</div>
          <div className="stat-label">Trains Tracked</div>
        </div>
        <div className="stat-card glass-panel">
          <div className="stat-number">98.4%</div>
          <div className="stat-label">Water Seal Audits</div>
        </div>
        <div className="stat-card glass-panel">
          <div className="stat-number">12,450+</div>
          <div className="stat-label">Hygiene Audits</div>
        </div>
        <div className="stat-card glass-panel">
          <div className="stat-number">2 Hrs</div>
          <div className="stat-label">Avg. Resolution</div>
        </div>
      </div>
    </header>
  );
}
