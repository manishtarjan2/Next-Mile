import React from "react";

export default function FoodCompare({ selectedTrain }) {
  if (!selectedTrain) {
    return (
      <div className="glass-panel text-center" style={{ padding: "3rem" }}>
        <h3 style={{ marginBottom: "1rem" }}>No Train Selected</h3>
        <p style={{ color: "var(--text-secondary)" }}>
          Please select a train from the search bar above to compare food options and view menus.
        </p>
      </div>
    );
  }

  const { name, number, ratings, pantryMenu } = selectedTrain;

  const renderStars = (rating) => {
    const stars = [];
    const rounded = Math.round(rating * 2) / 2;
    for (let i = 1; i <= 5; i++) {
      if (i <= rounded) {
        stars.push(<span key={i}>★</span>);
      } else if (i - 0.5 === rounded) {
        stars.push(<span key={i}>½</span>); // In a simplified text-based representation
      } else {
        stars.push(<span key={i} style={{ color: "var(--bg-tertiary)" }}>★</span>);
      }
    }
    return stars;
  };

  const providers = [
    {
      id: "pantry",
      title: "Pantry Car",
      subtitle: "Official Train Catering",
      badgeClass: "badge-pantry",
      score: ratings.pantry.total,
      metrics: [
        { label: "Hygiene & Cleanliness", val: ratings.pantry.hygiene },
        { label: "Taste & Freshness", val: ratings.pantry.taste },
        { label: "Value for Money", val: ratings.pantry.value },
        { label: "Packaging Quality", val: ratings.pantry.packaging },
        { label: "Delivery Assurance", val: ratings.pantry.delivery }
      ],
      desc: "Cooked onboard or at base kitchens. High delivery certainty, but ratings for taste and hygiene fluctuate significantly."
    },
    {
      id: "ecatering",
      title: "E-Catering",
      subtitle: "Station Delivery Restaurants",
      badgeClass: "badge-ecatering",
      score: ratings.ecatering.total,
      metrics: [
        { label: "Hygiene & Cleanliness", val: ratings.ecatering.hygiene },
        { label: "Taste & Freshness", val: ratings.ecatering.taste },
        { label: "Value for Money", val: ratings.ecatering.value },
        { label: "Packaging Quality", val: ratings.ecatering.packaging },
        { label: "Delivery Assurance", val: ratings.ecatering.delivery }
      ],
      desc: "Delivered to your coach by top-rated brands (Haldiram's, Domino's). High quality food, but requires 10+ min station halt."
    },
    {
      id: "stalls",
      title: "Local Stalls",
      subtitle: "Platform Stalls & Vendors",
      badgeClass: "badge-stalls",
      score: ratings.stalls.total,
      metrics: [
        { label: "Hygiene & Cleanliness", val: ratings.stalls.hygiene },
        { label: "Taste & Freshness", val: ratings.stalls.taste },
        { label: "Value for Money", val: ratings.stalls.value },
        { label: "Packaging Quality", val: ratings.stalls.packaging },
        { label: "Delivery Assurance", val: ratings.stalls.delivery }
      ],
      desc: "Local platform items. Quick and cheap, but has high hygiene risk. Be cautious of uncertified vendors."
    }
  ];

  return (
    <div className="compare-container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ fontSize: "1.6rem" }}>Food Quality Comparison</h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
            Comparing food categories for <strong style={{ color: "var(--accent-saffron)" }}>{number} - {name}</strong>
          </p>
        </div>
        <span className="badge badge-success">Live Audited</span>
      </div>

      {/* Grid of Food Category Options */}
      <div className="compare-card-row">
        {providers.map((p) => (
          <div key={p.id} className="provider-card glass-panel">
            <div className="provider-header">
              <div className="provider-title-wrap">
                <span className="provider-type">{p.title}</span>
                <span className="provider-subtitle">{p.subtitle}</span>
              </div>
              <span className={`provider-badge ${p.badgeClass}`}>{p.title}</span>
            </div>

            <div className="score-main">
              <div className="score-val">{p.score.toFixed(1)}</div>
              <div className="score-stars">{renderStars(p.score)}</div>
            </div>

            <div className="metric-list">
              {p.metrics.map((m, idx) => (
                <div key={idx} className="metric-row">
                  <div className="metric-label-wrap">
                    <span className="metric-name">{m.label}</span>
                    <span className="metric-score-val">{m.val.toFixed(1)}/5.0</span>
                  </div>
                  <div className="metric-bar-bg">
                    <div
                      className="metric-bar-fill"
                      style={{
                        width: `${m.val * 20}%`,
                        background:
                          m.val >= 4.0
                            ? "linear-gradient(90deg, #10ac84, #1dd1a1)"
                            : m.val >= 3.0
                            ? "linear-gradient(90deg, #ff9f43, #f1c40f)"
                            : "linear-gradient(90deg, #ee5253, #ff7675)"
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "1.25rem", minHeight: "4.5rem" }}>
              {p.desc}
            </p>

            <button className="provider-action-btn">
              {p.id === "pantry" ? "Inspect Menu" : p.id === "ecatering" ? "Order E-Catering" : "Check FSSAI Standards"}
            </button>
          </div>
        ))}
      </div>

      {/* Pantry Menu Highlight for selected train */}
      {pantryMenu && pantryMenu.length > 0 && (
        <div className="glass-panel" style={{ padding: "1.5rem", marginTop: "1rem" }}>
          <h3 style={{ fontSize: "1.1rem", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-saffron)" strokeWidth="2">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
            Pantry Car Rate Card (Govt. Approved Rates)
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1rem" }}>
            {pantryMenu.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "0.75rem 1rem",
                  background: "var(--bg-tertiary)",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid rgba(15, 26, 48, 0.05)"
                }}
              >
                <div>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        background: item.type === "veg" ? "#10ac84" : "#ee5253",
                        display: "inline-block"
                      }}
                    ></span>
                    {item.name}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--accent-saffron)" }}>★ {item.rating.toFixed(1)} passenger rating</div>
                </div>
                <div style={{ fontWeight: 700, color: "var(--text-primary)" }}>₹{item.price}</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "1rem", borderTop: "1px solid var(--bg-tertiary)", paddingTop: "0.75rem" }}>
            * Note: Pantry car vendors are legally mandated to sell food at the above IRCTC-approved rates. If you are overcharged, please lodge a complaint immediately in the "Report Grievance" tab.
          </div>
        </div>
      )}
    </div>
  );
}
