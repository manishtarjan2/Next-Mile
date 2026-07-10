import React from "react";
import logoImg from "../assets/logo.jpg";

export default function Navbar({ activeTab, setActiveTab, cartCount, onCartClick, onProfileClick }) {
  const navItems = [
    { id: "meals", label: "Order Meals" },
    { id: "dashboard", label: "Quality Dashboard" },
    { id: "planner", label: "Route Planner" },
    { id: "reviews", label: "Reviews & Stats" },
    { id: "complaints", label: "Report Grievance" },
    { id: "admin", label: "Admin" }
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="#" className="logo" onClick={() => setActiveTab("meals")} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <img 
            src={logoImg} 
            alt="Next Mile Logo" 
            style={{ 
              width: "38px", 
              height: "38px", 
              borderRadius: "50%", 
              border: "1.5px solid var(--accent-saffron)",
              objectFit: "cover",
              backgroundColor: "#fff"
            }} 
          />
          <span style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "1.3rem", lineHeight: 1.1, fontWeight: "800" }}>Next Mile</span>
          </span>
        </a>

        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                className={`nav-link ${activeTab === item.id ? "active" : ""}`}
                onClick={() => setActiveTab(item.id)}
                style={{ background: "none", border: "none", font: "inherit" }}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
          {/* Profile Button */}
          <button 
            onClick={onProfileClick}
            style={{ 
              background: "none", 
              border: "none", 
              cursor: "pointer", 
              color: "var(--text-primary)", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center",
              padding: "0.25rem"
            }}
            title="Account Profile"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>

          {/* Cart Icon Button with Badge */}
          <button 
            onClick={onCartClick}
            style={{ 
              background: "none", 
              border: "none", 
              cursor: "pointer", 
              color: "var(--text-primary)", 
              position: "relative",
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center",
              padding: "0.25rem"
            }}
            title="Shopping Cart"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </svg>
            {cartCount > 0 && (
              <span 
                style={{ 
                  position: "absolute", 
                  top: "-5px", 
                  right: "-5px", 
                  background: "var(--accent-saffron)", 
                  color: "white", 
                  fontSize: "0.65rem", 
                  fontWeight: "bold", 
                  borderRadius: "50%", 
                  width: "16px", 
                  height: "16px", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center",
                  boxShadow: "0 2px 5px rgba(0,0,0,0.15)"
                }}
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
