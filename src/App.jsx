import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MealsStore from "./components/MealsStore";
import FoodCompare from "./components/FoodCompare";
import WaterGuide from "./components/WaterGuide";
import RoutePlanner from "./components/RoutePlanner";
import Leaderboard from "./components/Leaderboard";
import ComplaintPortal from "./components/ComplaintPortal";
import logoImg from "./assets/logo.jpg";
import { trains } from "./data/mockData";

export default function App() {
  const [activeTab, setActiveTab] = useState("meals");
  // Default to first train so dashboard displays data immediately
  const [selectedTrain, setSelectedTrain] = useState(trains[0]);

  // Shopping Cart States
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [orderStep, setOrderStep] = useState(0);
  const [coachNum, setCoachNum] = useState("");
  const [berthNum, setBerthNum] = useState("");

  // Settings & Profile States
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [pnrNumber, setPnrNumber] = useState("4328984210");
  const [passengerName, setPassengerName] = useState("Manish Kumar");
  const [passengerPhone, setPassengerPhone] = useState("+91 98765 43210");
  const [passengerEmail, setPassengerEmail] = useState("manish@nextmile.in");
  const [isVegOnly, setIsVegOnly] = useState(false);
  const [qualityAlerts, setQualityAlerts] = useState(true);

  // Operations Panel States (Simulator Login)
  const [isOpsOpen, setIsOpsOpen] = useState(false);
  const [opsRole, setOpsRole] = useState(null); // null (shows Login Selector), 'vendor', 'rider'

  // Rider Delivery Verification States (declared at top level to obey Rules of Hooks)
  const [typedOtp, setTypedOtp] = useState("");
  const [otpError, setOtpError] = useState(false);

  // Partner Portal Settings
  const [partnerType, setPartnerType] = useState("vendor"); // 'vendor' or 'rider'
  const [partnerIdInput, setPartnerIdInput] = useState("");

  // PNR API Synchronization State
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSyncPNR = async (pnr) => {
    if (!pnr || pnr.length !== 10) {
      alert("Please enter a valid 10-digit Indian Railways PNR number.");
      return;
    }
    
    setIsSyncing(true);
    
    try {
      // Attempt live fetch call to Node/Express proxy gateway
      const res = await fetch(`http://localhost:5000/api/rail/pnr/${pnr}`).catch(() => null);
      
      if (res && res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setCoachNum(json.data.coach || "B2");
          setBerthNum(json.data.seat?.toString() || "36");
          alert(`Live PNR Synced with CRIS Servers!\n\nTrain: ${json.data.trainName || "12626 - Kerala Express"}\nCoach: ${json.data.coach}\nSeat/Berth: ${json.data.seat}`);
          setIsSyncing(false);
          return;
        }
      }
      
      // CRIS Server Emulator Fallback for development sandbox testing
      setTimeout(() => {
        const pnrPrefix = parseInt(pnr.substring(0, 3)) || 432;
        const trainNumber = pnrPrefix % 2 === 0 ? "12626" : "12002";
        const trainName = trainNumber === "12626" ? "Kerala Express" : "New Delhi Shatabdi Express";
        const coach = `B${(pnrPrefix % 5) + 1}`;
        const seat = (pnrPrefix % 60) + 1;
        
        setCoachNum(coach);
        setBerthNum(seat.toString());
        
        alert(`CRIS Railway Server Response:\n\nStatus: CNF (Confirmed)\nTrain: ${trainNumber} - ${trainName}\nCoach: ${coach}\nSeat: ${seat}`);
        setIsSyncing(false);
      }, 1000);
      
    } catch (e) {
      setIsSyncing(false);
      alert("Railway connection failed. Using local offline PNR sync.");
    }
  };

  const handleTrainSelect = (train) => {
    setSelectedTrain(train);
  };

  // Cart Handlers
  const handleAddToCart = (meal) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === meal.id);
      if (existing) {
        return prevItems.map((item) =>
          item.id === meal.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prevItems, { ...meal, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQty = (mealId, change) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) => {
          if (item.id === mealId) {
            const nextQty = item.qty + change;
            return { ...item, qty: nextQty };
          }
          return item;
        })
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (mealId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== mealId));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setIsOrderPlaced(true);
    setOrderStep(1); // 1: Order Confirmed
  };

  const handleCloseOrderTracking = () => {
    setIsOrderPlaced(false);
    setCartItems([]); // Reset cart
    setOrderStep(0);
    setCoachNum("");
    setBerthNum("");
    setIsCartOpen(false);
    setTypedOtp("");
    setOtpError(false);
  };

  // Vendor Kitchen Interface Simulator
  const renderVendorPortal = () => {
    return (
      <div style={{ width: "100%", color: "var(--text-primary)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "2px solid var(--accent-saffron)", paddingBottom: "1rem", marginBottom: "1.5rem" }}>
          <div>
            <h2 style={{ fontSize: "1.6rem", fontWeight: "800", fontFamily: "var(--font-heading)" }}>🧑‍🍳 Next Mile Base Kitchen</h2>
            <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Bhopal Junction (BPL) • FSSAI Lic: 10022043000452</span>
          </div>
          <span className="badge badge-success" style={{ padding: "0.4rem 0.8rem" }}>Online & Cooking</span>
        </div>

        <div className="vendor-flex-wrap" style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
          {/* Active Orders List */}
          <div style={{ flex: 1, minWidth: "280px" }}>
            <h3 style={{ fontSize: "1.1rem", marginBottom: "1rem" }}>Active Orders</h3>
            {cartItems.length === 0 && !isOrderPlaced ? (
              <div style={{ padding: "3rem", textAlign: "center", border: "1px dashed var(--bg-tertiary)", borderRadius: "8px", color: "var(--text-secondary)" }}>
                <span style={{ fontSize: "2rem" }}>😴</span>
                <p style={{ marginTop: "0.5rem" }}>No active orders at this station.</p>
                <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginTop: "0.25rem" }}>Place an order in Passenger Mode to see it here!</span>
              </div>
            ) : (
              <div style={{ border: "1px solid var(--bg-tertiary)", padding: "1.25rem", borderRadius: "var(--radius-sm)", background: "#ffffff" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.75rem", borderBottom: "1px dashed var(--bg-tertiary)", paddingBottom: "0.5rem" }}>
                  <strong>ORDER #NM-9842</strong>
                  <span style={{ color: "var(--accent-saffron)", fontWeight: "bold" }}>
                    {orderStep === 1 ? "Pending Accept" : orderStep === 2 ? "Preparing" : orderStep === 3 ? "Dispatched" : "Delivered"}
                  </span>
                </div>

                <div style={{ fontSize: "0.85rem", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  <div><strong>Customer:</strong> {passengerName} ({passengerPhone})</div>
                  <div><strong>Train:</strong> {selectedTrain?.number} - {selectedTrain?.name}</div>
                  <div><strong>Location:</strong> Coach {coachNum.toUpperCase() || "B2"}, Seat {berthNum || "36"}</div>
                  <div>
                    <strong>Items:</strong>
                    <ul style={{ paddingLeft: "1.2rem", marginTop: "0.2rem" }}>
                      {cartItems.map((item, idx) => (
                        <li key={idx}>{item.qty}x {item.name} (₹{item.price})</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "0.5rem", marginTop: "1.25rem" }}>
                  {orderStep === 1 && (
                    <button
                      onClick={() => setOrderStep(2)}
                      style={{ flex: 1, background: "var(--accent-saffron)", color: "white", border: "none", padding: "0.6rem", borderRadius: "4px", fontWeight: "600", cursor: "pointer" }}
                    >
                      Accept & Start Cooking
                    </button>
                  )}
                  {orderStep === 2 && (
                    <button
                      onClick={() => setOrderStep(3)}
                      style={{ flex: 1, background: "var(--color-info)", color: "white", border: "none", padding: "0.6rem", borderRadius: "4px", fontWeight: "600", cursor: "pointer" }}
                    >
                      Mark Ready & Dispatch Rider
                    </button>
                  )}
                  {orderStep >= 3 && (
                    <div style={{ flex: 1, textAlign: "center", padding: "0.6rem", background: "var(--bg-tertiary)", color: "var(--text-secondary)", borderRadius: "4px", fontSize: "0.8rem", fontWeight: "600" }}>
                      Rider Rahul Sharma fulfills this order.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Kitchen Telemetry */}
          <div style={{ width: "240px" }}>
            <h3 style={{ fontSize: "1.1rem", marginBottom: "1rem" }}>Safety Telemetry</h3>

            <div className="glass-panel" style={{ padding: "1rem", background: "var(--bg-tertiary)", borderRadius: "8px" }}>
              <strong style={{ fontSize: "0.8rem", display: "block", marginBottom: "0.5rem", color: "var(--accent-saffron)" }}>🛡 FSSAI AUDIT TIMELINE</strong>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.72rem" }}>
                <div>🟢 Sanitization Logs: <strong>9:00 AM (Verified)</strong></div>
                <div>🟢 Rider Body Temp: <strong>97.8°F (Passed)</strong></div>
                <div>🟢 Oven Temp Logger: <strong>168°F (Optimal)</strong></div>
                <div>🟢 Pest Control Audit: <strong>July 06, 2026 (Pass)</strong></div>
              </div>
            </div>

            <p style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: "1rem", fontStyle: "italic" }}>
              * This real-time logs dashboard feeds data directly to passenger safety checklists.
            </p>
          </div>
        </div>
      </div>
    );
  };

  // Rider Delivery Executive App Simulator
  const renderRiderPortal = () => {
    const handleVerifyOtp = (e) => {
      e.preventDefault();
      if (typedOtp === "4821") {
        setOrderStep(4); // Delivered
        setOtpError(false);
        setTypedOtp("");
        alert("OTP Verified Successfully! Order NM-9842 marked as DELIVERED to seat.");
      } else {
        setOtpError(true);
      }
    };

    return (
      <div style={{ width: "100%", maxWidth: "500px", margin: "0 auto", color: "var(--text-primary)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "2px solid var(--accent-saffron)", paddingBottom: "1rem", marginBottom: "1.5rem" }}>
          <div>
            <h2 style={{ fontSize: "1.4rem", fontWeight: "800", fontFamily: "var(--font-heading)" }}>🚴 Next Mile Rider App</h2>
            <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Rider Profile: Rahul Sharma (ID: NM-R42)</span>
          </div>
          <span className="badge badge-success">On Duty</span>
        </div>

        {cartItems.length === 0 && !isOrderPlaced ? (
          <div style={{ padding: "3rem", textAlign: "center", border: "1px dashed var(--bg-tertiary)", borderRadius: "8px", color: "var(--text-secondary)" }}>
            <span style={{ fontSize: "2rem" }}>😴</span>
            <p style={{ marginTop: "0.5rem" }}>No active deliveries assigned.</p>
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginTop: "0.25rem" }}>Place an order in Passenger Mode to simulate delivery!</span>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div style={{ border: "1px solid var(--bg-tertiary)", padding: "1.25rem", borderRadius: "var(--radius-sm)", background: "#ffffff" }}>
              <strong style={{ fontSize: "0.95rem", display: "block", marginBottom: "0.75rem", borderBottom: "1px solid var(--bg-tertiary)", paddingBottom: "0.5rem" }}>
                Active Delivery Task
              </strong>

              <div style={{ fontSize: "0.85rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <div><strong>Train:</strong> {selectedTrain?.number} - {selectedTrain?.name}</div>
                <div><strong>Location:</strong> Coach {coachNum.toUpperCase() || "B2"}, Seat {berthNum || "36"}</div>
                <div><strong>Passenger:</strong> {passengerName} ({passengerPhone})</div>
                <div><strong>Delivery Status:</strong> {orderStep < 3 ? "Waiting for kitchen preparation" : orderStep === 3 ? "Out for Delivery" : "Delivered to Seat"}</div>
              </div>

              {isOrderPlaced && orderStep < 4 && (
                <form onSubmit={handleVerifyOtp} style={{ marginTop: "1.5rem", borderTop: "1px dashed var(--bg-tertiary)", paddingTop: "1rem" }}>
                  <label style={{ fontSize: "0.8rem", fontWeight: "600", display: "block", marginBottom: "0.5rem", color: "var(--accent-saffron)" }}>
                    Enter 4-Digit Passenger OTP to Deliver Meal:
                  </label>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <input
                      type="text"
                      placeholder="Passenger's OTP (Hint: 4821)"
                      className="checkout-input"
                      style={{ flex: 1, letterSpacing: "2px", fontWeight: "bold" }}
                      value={typedOtp}
                      onChange={(e) => setTypedOtp(e.target.value)}
                      required
                    />
                    <button
                      type="submit"
                      style={{ background: "green", color: "white", border: "none", padding: "0 1.25rem", borderRadius: "var(--radius-sm)", fontWeight: "600", cursor: "pointer" }}
                    >
                      Verify
                    </button>
                  </div>
                  {otpError && (
                    <span style={{ fontSize: "0.7rem", color: "var(--color-danger)", marginTop: "0.25rem", display: "block" }}>
                      ❌ Invalid OTP. (Hint: Passenger OTP is listed in their checkout drawer basket!)
                    </span>
                  )}
                </form>
              )}

              {orderStep === 4 && (
                <div style={{ marginTop: "1.5rem", padding: "0.75rem", background: "rgba(16, 172, 132, 0.1)", border: "1px solid rgba(16, 172, 132, 0.2)", borderRadius: "4px", color: "green", fontWeight: "bold", fontSize: "0.85rem", textAlign: "center" }}>
                  ✓ Delivery Completed Successfully!
                </div>
              )}
            </div>

            <div style={{ padding: "0.75rem", background: "var(--bg-tertiary)", borderRadius: "var(--radius-sm)", fontSize: "0.72rem", color: "var(--text-muted)" }}>
              <strong>👕 Costume Uniform Check:</strong> Ensure you are wearing the Next Mile orange tee and cap, carrying the clean thermal container. Verify lanyards before sharing.
            </div>
          </div>
        )}
      </div>
    );
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const packagingFee = cartCount > 0 ? 15 : 0;
  const deliveryFee = cartCount > 0 ? 20 : 0;
  const totalAmount = cartSubtotal + packagingFee + deliveryFee;

  return (
    <div className="app-container">
      {/* Navigation Menu */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
        onProfileClick={() => setIsProfileOpen(true)}
      />

      {/* Main Content Area */}
      <main className="content-wrapper">

        {/* Banner Search Hero (Only visible on dashboard/utility views to search trains) */}
        {activeTab !== "meals" && (
          <Hero
            trains={trains}
            selectedTrain={selectedTrain}
            onTrainSelect={handleTrainSelect}
          />
        )}

        {/* Tab view controller */}
        <div className="tab-content-area">
          {activeTab === "meals" && (
            <MealsStore onAddToCart={handleAddToCart} />
          )}

          {activeTab === "dashboard" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem", marginTop: "2rem" }}>
              <FoodCompare selectedTrain={selectedTrain} />
              <WaterGuide />
            </div>
          )}

          {activeTab === "planner" && (
            <div style={{ marginTop: "2rem" }}>
              <RoutePlanner selectedTrain={selectedTrain} />
            </div>
          )}

          {activeTab === "reviews" && (
            <Leaderboard />
          )}

          {activeTab === "complaints" && (
            <ComplaintPortal selectedTrain={selectedTrain} />
          )}

          {activeTab === "admin" && (
            <div style={{ marginTop: "2rem" }}>
              {!opsRole ? (
                /* Minimalist Clean Partner Login Card with Background Logo Watermark */
                <div style={{ 
                  position: "relative",
                  maxWidth: "480px", 
                  margin: "3rem auto", 
                  padding: "3rem 2rem", 
                  borderRadius: "var(--radius-md)", 
                  background: "#ffffff", 
                  border: "1px solid var(--border-glass-active)", 
                  boxShadow: "var(--shadow-main)",
                  textAlign: "center",
                  overflow: "hidden"
                }}>
                  {/* Subtle brand logo watermark in background */}
                  <div style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "320px",
                    height: "320px",
                    backgroundImage: `url(${logoImg})`,
                    backgroundSize: "contain",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                    opacity: "0.04",
                    pointerEvents: "none",
                    zIndex: 0
                  }} />

                  {/* Content (Sit above watermark) */}
                  <div style={{ position: "relative", zIndex: 1 }}>
                    {/* Brand Logo Header */}
                    <img 
                      src={logoImg} 
                      alt="Next Mile Logo" 
                      style={{ 
                        width: "80px", 
                        height: "80px", 
                        borderRadius: "50%", 
                        marginBottom: "1.25rem", 
                        boxShadow: "0 4px 10px rgba(0,0,0,0.08)", 
                        border: "2px solid var(--accent-saffron)" 
                      }} 
                    />

                    <h3 style={{ fontSize: "1.4rem", marginBottom: "0.5rem", color: "var(--text-primary)", fontWeight: "700" }}>
                      Partners Portal Login
                    </h3>
                    <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "2rem" }}>
                      Log in to access your Next Mile workspace
                    </p>

                    {/* Horizontal Pill Selector */}
                    <div style={{ 
                      display: "flex", 
                      background: "var(--bg-tertiary)", 
                      padding: "0.35rem", 
                      borderRadius: "50px", 
                      margin: "0 auto 2rem",
                      maxWidth: "320px", 
                      boxShadow: "inset 0 1px 3px rgba(0,0,0,0.06)",
                      border: "1px solid var(--border-glass)" 
                    }}>
                      <button 
                        type="button"
                        onClick={() => {
                          setPartnerType("vendor");
                          setPartnerIdInput("");
                        }}
                        style={{ 
                          flex: 1, 
                          border: "none", 
                          background: partnerType === "vendor" ? "var(--text-primary)" : "none", 
                          color: partnerType === "vendor" ? "#ffffff" : "var(--text-primary)", 
                          padding: "0.6rem 1.25rem", 
                          borderRadius: "50px", 
                          fontWeight: "700", 
                          cursor: "pointer",
                          fontSize: "0.85rem",
                          transition: "var(--transition-smooth)"
                        }}
                      >
                        Food Delivery
                      </button>
                      <button 
                        type="button"
                        onClick={() => {
                          setPartnerType("rider");
                          setPartnerIdInput("");
                        }}
                        style={{ 
                          flex: 1, 
                          border: "none", 
                          background: partnerType === "rider" ? "var(--text-primary)" : "none", 
                          color: partnerType === "rider" ? "#ffffff" : "var(--text-primary)", 
                          padding: "0.6rem 1.25rem", 
                          borderRadius: "50px", 
                          fontWeight: "700", 
                          cursor: "pointer",
                          fontSize: "0.85rem",
                          transition: "var(--transition-smooth)"
                        }}
                      >
                        Dineout Rider
                      </button>
                    </div>

                    <form 
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (partnerIdInput.trim()) {
                          setOpsRole(partnerType); // Logs into either 'vendor' or 'rider' specifically
                        }
                      }} 
                      style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
                    >
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", textAlign: "left" }}>
                        <label style={{ fontSize: "0.85rem", color: "var(--text-primary)", fontWeight: "600" }}>
                          Enter restaurant ID or mobile number to continue
                        </label>
                        <input 
                          type="text" 
                          placeholder={partnerType === "vendor" ? "Enter Restaurant ID / Mobile number" : "Enter Rider ID / Mobile number"}
                          className="checkout-input"
                          style={{ 
                            padding: "0.9rem", 
                            fontSize: "0.95rem", 
                            borderRadius: "8px", 
                            border: "1px solid var(--bg-tertiary)",
                            width: "100%",
                            background: "#ffffff"
                          }}
                          value={partnerIdInput}
                          onChange={(e) => setPartnerIdInput(e.target.value)}
                          required
                        />
                      </div>

                      <button 
                        type="submit" 
                        className="checkout-btn"
                        style={{ 
                          margin: 0, 
                          padding: "0.9rem", 
                          fontSize: "1rem", 
                          background: partnerIdInput.trim() ? "var(--accent-saffron)" : "#e5e7eb", 
                          color: partnerIdInput.trim() ? "#ffffff" : "#9ca3af",
                          cursor: partnerIdInput.trim() ? "pointer" : "not-allowed",
                          transition: "var(--transition-smooth)",
                          width: "100%"
                        }}
                        disabled={!partnerIdInput.trim()}
                      >
                        Continue
                      </button>
                    </form>
                  </div>
                </div>
              ) : (
                /* Authenticated Interface Page - Shows ONLY the logged-in user console */
                <div className="glass-panel" style={{ padding: "2rem", borderRadius: "var(--radius-md)", background: "#ffffff", border: "1px solid var(--border-glass-active)", boxShadow: "var(--shadow-main)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", borderBottom: "1px solid var(--bg-tertiary)", paddingBottom: "1rem", flexWrap: "wrap", gap: "1rem" }}>
                    <div>
                      <span style={{ fontSize: "0.75rem", fontWeight: "bold", color: "var(--accent-saffron)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                        Next Mile Operations Console
                      </span>
                      <h3 style={{ fontSize: "1.3rem", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.15rem" }}>
                        {opsRole === "vendor" ? "🧑‍🍳 Station Kitchen Dashboard" : "🚴 Delivery Rider Mobile App"}
                      </h3>
                    </div>
                    <button 
                      onClick={() => {
                        setOpsRole(null);
                        setPartnerIdInput("");
                      }}
                      style={{ 
                        background: "none", 
                        border: "1px solid var(--text-muted)", 
                        color: "var(--text-primary)", 
                        padding: "0.4rem 1.25rem", 
                        borderRadius: "20px", 
                        fontSize: "0.8rem", 
                        fontWeight: "600", 
                        cursor: "pointer" 
                      }}
                    >
                      🚪 Exit Console / Log Out
                    </button>
                  </div>

                  <div style={{ paddingTop: "0.5rem" }}>
                    {opsRole === "vendor" && renderVendorPortal()}
                    {opsRole === "rider" && renderRiderPortal()}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Sliding Cart Drawer overlay */}
      {isCartOpen && (
        <div className="cart-drawer-overlay" onClick={() => setIsCartOpen(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span>🛒</span> Your Next Mile Basket
              </h3>
              <button className="close-cart-btn" onClick={() => setIsCartOpen(false)}>×</button>
            </div>

            <div className="cart-body">
              {isOrderPlaced ? (
                /* Live order tracking display */
                <div style={{ padding: "1rem 0" }}>
                  <div style={{ fontSize: "3rem", textAlign: "center" }}>🎉</div>
                  <h4 style={{ fontSize: "1.2rem", margin: "0.5rem 0", textAlign: "center" }}>Order Placed!</h4>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", textAlign: "center", marginBottom: "1rem" }}>
                    Delivering to <strong>{selectedTrain?.name} ({selectedTrain?.number})</strong><br />
                    Coach: <strong>{coachNum.toUpperCase() || "B2"}</strong>, Seat: <strong>{berthNum || "36"}</strong>
                  </p>

                  {/* Delivery Executive & FSSAI Vendor Details Card */}
                  <div style={{
                    padding: "1rem",
                    background: "var(--bg-tertiary)",
                    border: "1px solid rgba(242, 108, 34, 0.15)",
                    borderRadius: "var(--radius-sm)",
                    marginBottom: "1.5rem",
                    textAlign: "left"
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem", borderBottom: "1px dashed var(--border-glass)", paddingBottom: "0.5rem" }}>
                      <span style={{ fontSize: "0.75rem", fontWeight: "700", color: "var(--accent-saffron)", letterSpacing: "0.05em" }}>📍 DELIVERY COORDINATES</span>
                      <span style={{ fontSize: "0.8rem", fontWeight: "bold", background: "var(--accent-saffron)", color: "white", padding: "0.15rem 0.4rem", borderRadius: "3px" }}>OTP: 4821</span>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.8rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ color: "var(--text-secondary)" }}>Rider Name:</span>
                        <strong style={{ color: "var(--text-primary)" }}>Rahul Sharma</strong>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ color: "var(--text-secondary)" }}>Contact Rider:</span>
                        <a href="tel:+919876543210" style={{ color: "var(--accent-saffron)", fontWeight: "600", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.2rem" }}>
                          <span>📞</span> +91 98765 43210
                        </a>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ color: "var(--text-secondary)" }}>Base Vendor:</span>
                        <strong style={{ color: "var(--text-primary)" }}>Next Mile Junction Kitchen</strong>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ color: "var(--text-secondary)" }}>FSSAI Lic:</span>
                        <span style={{ color: "var(--color-success)", fontWeight: "600" }}>10022043000452</span>
                      </div>

                      <div style={{
                        marginTop: "0.4rem",
                        padding: "0.5rem",
                        background: "rgba(242, 108, 34, 0.05)",
                        borderLeft: "3px solid var(--accent-saffron)",
                        borderRadius: "4px",
                        fontSize: "0.72rem",
                        lineHeight: "1.3",
                        color: "var(--text-primary)"
                      }}>
                        <strong>👕 Uniform / Dress Code Verification:</strong><br />
                        Riders wear a Next Mile branded orange tee, orange cap, and carry a matching thermal delivery bag. Verify their ID before giving the OTP.
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", textAlign: "left", paddingLeft: "1rem" }}>
                    <div style={{ display: "flex", gap: "1rem" }}>
                      <span style={{ fontSize: "1.2rem", color: orderStep >= 1 ? "var(--accent-saffron)" : "var(--text-muted)", fontWeight: "bold" }}>
                        {orderStep >= 1 ? "✓" : "○"}
                      </span>
                      <div>
                        <strong style={{ fontSize: "0.9rem", color: orderStep >= 1 ? "var(--text-primary)" : "var(--text-muted)" }}>Order Confirmed</strong>
                        <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "0.15rem" }}>Payment verified. Sent to station kitchen.</p>
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: "1rem" }}>
                      <span style={{ fontSize: "1.2rem", color: orderStep >= 2 ? "var(--accent-saffron)" : "var(--text-muted)", fontWeight: "bold" }}>
                        {orderStep >= 2 ? "✓" : "○"}
                      </span>
                      <div>
                        <strong style={{ fontSize: "0.9rem", color: orderStep >= 2 ? "var(--text-primary)" : "var(--text-muted)" }}>Preparing in Kitchen</strong>
                        <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "0.15rem" }}>Your meal is being heated & sealed under strict hygiene guidelines.</p>
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: "1rem" }}>
                      <span style={{ fontSize: "1.2rem", color: orderStep >= 3 ? "var(--accent-saffron)" : "var(--text-muted)", fontWeight: "bold" }}>
                        {orderStep >= 3 ? "✓" : "○"}
                      </span>
                      <div>
                        <strong style={{ fontSize: "0.9rem", color: orderStep >= 3 ? "var(--text-primary)" : "var(--text-muted)" }}>Out for Berth Delivery</strong>
                        <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "0.15rem" }}>Our delivery rider is boarding the train at the next junction.</p>
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: "1rem" }}>
                      <span style={{ fontSize: "1.2rem", color: orderStep >= 4 ? "green" : "var(--text-muted)", fontWeight: "bold" }}>
                        {orderStep >= 4 ? "✓" : "○"}
                      </span>
                      <div>
                        <strong style={{ fontSize: "0.9rem", color: orderStep >= 4 ? "green" : "var(--text-muted)" }}>Delivered to Seat 🍛</strong>
                        <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "0.15rem" }}>Hot food delivered directly to your berth. Enjoy!</p>
                      </div>
                    </div>
                  </div>

                  {orderStep === 4 && (
                    <button
                      className="checkout-btn"
                      onClick={handleCloseOrderTracking}
                      style={{ background: "var(--color-success)", marginTop: "2.5rem" }}
                    >
                      Enjoy Your Meal
                    </button>
                  )}
                </div>
              ) : cartItems.length === 0 ? (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "80%", color: "var(--text-secondary)" }}>
                  <span style={{ fontSize: "3.5rem" }}>🛒</span>
                  <p style={{ marginTop: "1rem", fontWeight: "600" }}>Your basket is empty</p>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", textAlign: "center" }}>Add clean, hot meals to get started!</p>
                </div>
              ) : (
                <>
                  {/* Cart items list */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {cartItems.map((item) => (
                      <div key={item.id} className="cart-item">
                        <div style={{ flex: 1 }}>
                          <span style={{ fontSize: "0.95rem", fontWeight: "bold" }}>{item.name}</span>
                          <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>{item.desc}</p>
                          <button className="cart-item-remove" onClick={() => handleRemoveItem(item.id)}>Remove</button>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                          <button className="cart-qty-btn" onClick={() => handleUpdateQty(item.id, -1)} style={{ cursor: "pointer" }}>-</button>
                          <span style={{ fontSize: "0.9rem", fontWeight: "bold" }}>{item.qty}</span>
                          <button className="cart-qty-btn" onClick={() => handleUpdateQty(item.id, 1)} style={{ cursor: "pointer" }}>+</button>
                        </div>
                        <div style={{ fontWeight: "bold", width: "60px", textAlign: "right" }}>₹{item.price * item.qty}</div>
                      </div>
                    ))}
                  </div>

                  {/* Delivery Location Seat details */}
                  <form onSubmit={handlePlaceOrder} className="checkout-form" style={{ marginTop: "2rem", borderTop: "1px solid var(--bg-tertiary)", paddingTop: "1.5rem" }}>
                    <h4 style={{ fontSize: "0.95rem", fontWeight: "bold", marginBottom: "0.5rem" }}>Seat Delivery Details</h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      <label style={{ fontSize: "0.75rem", color: "var(--text-secondary)", fontWeight: "600" }}>Select Active Train</label>
                      <select
                        className="checkout-input"
                        style={{ width: "100%", cursor: "pointer" }}
                        value={selectedTrain?.id}
                        onChange={(e) => {
                          const trainObj = trains.find(t => t.id === e.target.value);
                          if (trainObj) setSelectedTrain(trainObj);
                        }}
                      >
                        {trains.map((t) => (
                          <option key={t.id} value={t.id}>{t.number} - {t.name}</option>
                        ))}
                      </select>
                    </div>

                    <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
                      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                        <label style={{ fontSize: "0.75rem", color: "var(--text-secondary)", fontWeight: "600" }}>Coach Number</label>
                        <input
                          type="text"
                          placeholder="e.g. S4, B3, A1"
                          className="checkout-input"
                          value={coachNum}
                          onChange={(e) => setCoachNum(e.target.value)}
                          required
                        />
                      </div>
                      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                        <label style={{ fontSize: "0.75rem", color: "var(--text-secondary)", fontWeight: "600" }}>Berth / Seat</label>
                        <input
                          type="text"
                          placeholder="e.g. 12, 36, 45"
                          className="checkout-input"
                          value={berthNum}
                          onChange={(e) => setBerthNum(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    {/* Order summary calculations */}
                    <div className="cart-footer" style={{ padding: "1rem 0", background: "none", marginTop: "1rem", borderTop: "1px dashed var(--bg-tertiary)" }}>
                      <div className="cart-summary-row">
                        <span>Meals Subtotal:</span>
                        <span>₹{cartSubtotal}</span>
                      </div>
                      <div className="cart-summary-row">
                        <span>Safe Packaging Fee:</span>
                        <span>₹{packagingFee}</span>
                      </div>
                      <div className="cart-summary-row">
                        <span>Express Delivery to Seat:</span>
                        <span>₹{deliveryFee}</span>
                      </div>
                      <div className="cart-summary-total">
                        <span>Total Bill:</span>
                        <span>₹{totalAmount}</span>
                      </div>
                    </div>

                    <button type="submit" className="checkout-btn">
                      Place Order (Pay ₹{totalAmount})
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Sliding Settings / Profile Drawer */}
      {isProfileOpen && (
        <div className="cart-drawer-overlay" onClick={() => setIsProfileOpen(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span>⚙️</span> Passenger Settings & Profile
              </h3>
              <button className="close-cart-btn" onClick={() => setIsProfileOpen(false)}>×</button>
            </div>

            <div className="cart-body" style={{ gap: "1.5rem" }}>
              {/* PNR verification segment */}
              <div style={{ padding: "1rem", background: "rgba(242, 108, 34, 0.05)", borderRadius: "var(--radius-sm)", border: "1px solid rgba(242, 108, 34, 0.15)" }}>
                <strong style={{ fontSize: "0.85rem", color: "var(--accent-saffron)", display: "block", marginBottom: "0.5rem" }}>🚄 SMART PNR SYNC</strong>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <input
                    type="text"
                    placeholder="Enter 10-digit PNR"
                    className="checkout-input"
                    style={{ flex: 1, textTransform: "uppercase" }}
                    value={pnrNumber}
                    onChange={(e) => setPnrNumber(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => handleSyncPNR(pnrNumber)}
                    style={{ 
                      background: isSyncing ? "#e5e7eb" : "var(--accent-saffron)", 
                      color: isSyncing ? "#9ca3af" : "white", 
                      border: "none", 
                      padding: "0 1rem", 
                      borderRadius: "var(--radius-sm)", 
                      fontWeight: "600", 
                      cursor: isSyncing ? "not-allowed" : "pointer", 
                      fontSize: "0.8rem",
                      transition: "var(--transition-smooth)"
                    }}
                    disabled={isSyncing}
                  >
                    {isSyncing ? "Syncing..." : "Sync"}
                  </button>
                </div>
                <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginTop: "0.4rem", display: "block" }}>
                  Syncing your PNR automatically fills your active train, coach, and berth details across the app.
                </span>
              </div>

              {/* Personal Details Form */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                <h4 style={{ fontSize: "0.95rem", fontWeight: "bold", borderBottom: "1px solid var(--bg-tertiary)", paddingBottom: "0.25rem" }}>Passenger Details</h4>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                  <label style={{ fontSize: "0.75rem", color: "var(--text-secondary)", fontWeight: "600" }}>Full Name</label>
                  <input type="text" className="checkout-input" value={passengerName} onChange={(e) => setPassengerName(e.target.value)} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                  <label style={{ fontSize: "0.75rem", color: "var(--text-secondary)", fontWeight: "600" }}>Contact Number</label>
                  <input type="text" className="checkout-input" value={passengerPhone} onChange={(e) => setPassengerPhone(e.target.value)} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                  <label style={{ fontSize: "0.75rem", color: "var(--text-secondary)", fontWeight: "600" }}>Email Address</label>
                  <input type="text" className="checkout-input" value={passengerEmail} onChange={(e) => setPassengerEmail(e.target.value)} />
                </div>
              </div>

              {/* Catering Preferences */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                <h4 style={{ fontSize: "0.95rem", fontWeight: "bold", borderBottom: "1px solid var(--bg-tertiary)", paddingBottom: "0.25rem" }}>Catering Preferences</h4>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <strong style={{ fontSize: "0.85rem" }}>Vegetarian Mode Only</strong>
                    <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>Only show green-dot veg meals.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={isVegOnly}
                    onChange={(e) => setIsVegOnly(e.target.checked)}
                    style={{ width: "16px", height: "16px", cursor: "pointer" }}
                  />
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <strong style={{ fontSize: "0.85rem" }}>Jain Food Filter</strong>
                    <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>Filter meals prepared without onion/garlic.</span>
                  </div>
                  <input type="checkbox" style={{ width: "16px", height: "16px", cursor: "pointer" }} />
                </div>
              </div>

              {/* Security & Notification Alerts */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                <h4 style={{ fontSize: "0.95rem", fontWeight: "bold", borderBottom: "1px solid var(--bg-tertiary)", paddingBottom: "0.25rem" }}>Safety Alerts & Logs</h4>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <strong style={{ fontSize: "0.85rem" }}>Train Food Hygiene Alerts</strong>
                    <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>Notify me if active train pantry ratings drop below 3.5.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={qualityAlerts}
                    onChange={(e) => setQualityAlerts(e.target.checked)}
                    style={{ width: "16px", height: "16px", cursor: "pointer" }}
                  />
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <strong style={{ fontSize: "0.85rem" }}>Counterfeit Water Warnings</strong>
                    <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>Alert for uncertified water bottle sellers at next stop.</span>
                  </div>
                  <input type="checkbox" defaultChecked style={{ width: "16px", height: "16px", cursor: "pointer" }} />
                </div>
              </div>
            </div>

            <div className="cart-footer">
              <button className="checkout-btn" onClick={() => setIsProfileOpen(false)} style={{ margin: 0 }}>
                Save Settings
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Premium Footer */}
      <footer className="footer">
        <div className="footer-logo">Next Mile</div>
        <p style={{ marginBottom: "0.5rem" }}>
          Empowering Indian Railways passengers with food quality transparency, safe water indexes, and instant grievance resolution.
        </p>
        <p className="footer-motto" style={{ fontStyle: "italic", color: "var(--accent-saffron)", marginBottom: "1rem" }}>
          Har Safar, Hum Saath. ❤️
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem", fontSize: "0.8rem", color: "var(--text-muted)", flexWrap: "wrap" }}>
          <span>© 2026 Next Mile. All Rights Reserved.</span>
          <span>•</span>
          <span>FSSAI Mock Audited Partner</span>
          <span>•</span>
          <span>Simulated Railway Grievance Desk</span>
        </div>
      </footer>
    </div>
  );
}
