import React, { useState } from "react";
import { waterBrands } from "../data/mockData";

export default function WaterGuide() {
  const [selectedBrand, setSelectedBrand] = useState(waterBrands[0]);

  return (
    <div style={{ marginTop: "2.5rem" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: "1.6rem" }}>Safe Water Directory & Quality Index</h2>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
          Compare water bottle brands sold at stations. Ensure you purchase only certified mineral water to avoid waterborne diseases.
        </p>
      </div>

      <div className="water-container">
        {/* Left: Water Brands Comparison */}
        <div className="water-left-list">
          {waterBrands.map((brand) => (
            <div
              key={brand.id}
              className={`water-brand-card glass-panel glass-panel-interactive ${
                selectedBrand.id === brand.id ? "active-brand" : ""
              }`}
              onClick={() => setSelectedBrand(brand)}
              style={{
                borderColor: selectedBrand.id === brand.id ? "var(--accent-saffron)" : "var(--border-glass)",
                background: selectedBrand.id === brand.id ? "rgba(255, 159, 67, 0.05)" : "var(--bg-glass)"
              }}
            >
              <div className="brand-header">
                <span className="brand-name">{brand.name}</span>
                <span
                  className={`purity-badge ${
                    brand.certified ? "certified" : "danger"
                  }`}
                >
                  Purity: {brand.purityScore.toFixed(1)}%
                </span>
              </div>
              <p className="brand-desc">{brand.description}</p>
              
              <div className="brand-meta-grid">
                <div className="brand-meta-item">
                  <span className="brand-meta-label">Standard Price</span>
                  <span className="brand-meta-val">₹{brand.price}</span>
                </div>
                <div className="brand-meta-item">
                  <span className="brand-meta-label">Cap Seal</span>
                  <span className="brand-meta-val">{brand.sealQuality}</span>
                </div>
                <div className="brand-meta-item">
                  <span className="brand-meta-label">FSSAI Status</span>
                  <span className="brand-meta-val" style={{ color: brand.certified ? "var(--color-success)" : "var(--color-danger)" }}>
                    {brand.certified ? "Certified" : "Suspicious"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Anti-Counterfeit Verification Checklist */}
        <div className="fake-water-checker glass-panel">
          <div>
            <h3 className="checker-title" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ee5253" strokeWidth="2">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              Platform Safe Water Checklist
            </h3>

            <div className="steps-list">
              <div className="step-item">
                <span className="step-number">1</span>
                <div className="step-details">
                  <span className="step-title">Inspect the Neck Seal</span>
                  <span className="step-desc">
                    Genuine brands (like Rail Neer) have a tight, heat-shrunk plastic sleeve with their logo around the cap. Do not buy if the neck seal is broken, loose, or missing.
                  </span>
                </div>
              </div>

              <div className="step-item">
                <span className="step-number">2</span>
                <div className="step-details">
                  <span className="step-title">Verify spelling & printing quality</span>
                  <span className="step-desc">
                    Look closely at the label. Counterfeiters use look-alike names like "Bilsri", "Kinli", or "Aquafinaa" with blurry, low-resolution typography.
                  </span>
                </div>
              </div>

              <div className="step-item">
                <span className="step-number">3</span>
                <div className="step-details">
                  <span className="step-title">Crush the Bottle after use</span>
                  <span className="step-desc">
                    Help stop the cycle. Always twist and crush your plastic bottle before throwing it in the bin to prevent vendors from refilling tap water and re-capping it.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="checker-footer">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ee5253" strokeWidth="2" style={{ flexShrink: 0 }}>
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span className="checker-alert-text">
              Health Warning: Local vendors selling uncertified bottles are a primary source of gastrointestinal infections. Always check the brand mark!
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
