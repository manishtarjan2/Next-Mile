import React, { useState, useEffect } from "react";
import { stations } from "../data/mockData";

export default function RoutePlanner({ selectedTrain }) {
  const [pnrInput, setPnrInput] = useState("");
  const [activePnrData, setActivePnrData] = useState(null);
  const [scheduledMeals, setScheduledMeals] = useState([]);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Auto-fill mock PNR for demonstration when clicked
  const handleLoadMockPnr = () => {
    setPnrInput("4289056214");
    setActivePnrData({
      pnr: "4289056214",
      passenger: "Sunil Verma",
      seat: "A1/42",
      trainNum: selectedTrain?.number || "12626",
      trainName: selectedTrain?.name || "Kerala Express"
    });
  };

  const handlePnrSubmit = (e) => {
    e.preventDefault();
    if (pnrInput.length < 10) {
      alert("Please enter a valid 10-digit PNR.");
      return;
    }
    setActivePnrData({
      pnr: pnrInput,
      passenger: "Sunil Verma",
      seat: "A1/42",
      trainNum: selectedTrain?.number || "12626",
      trainName: selectedTrain?.name || "Kerala Express"
    });
  };

  // Reset PNR structure when selected train changes
  useEffect(() => {
    if (activePnrData && selectedTrain && activePnrData.trainNum !== selectedTrain.number) {
      setActivePnrData({
        ...activePnrData,
        trainNum: selectedTrain.number,
        trainName: selectedTrain.name
      });
    }
  }, [selectedTrain]);

  const trainRoute = selectedTrain ? stations[selectedTrain.number] || [] : [];

  const addToSchedule = (stationName, vendorName, dishName, price, haltTime) => {
    const isShortHalt = haltTime < 5;
    const newMeal = {
      id: Date.now(),
      station: stationName,
      vendor: vendorName,
      dish: dishName,
      price: price,
      halt: haltTime,
      warning: isShortHalt
        ? `Halt time is only ${haltTime} mins. High risk of vendor missing the train!`
        : null
    };
    setScheduledMeals([...scheduledMeals, newMeal]);
  };

  const removeFromSchedule = (id) => {
    setScheduledMeals(scheduledMeals.filter((m) => m.id !== id));
  };

  const totalCost = scheduledMeals.reduce((acc, curr) => acc + curr.price, 0);
  const totalWater = scheduledMeals.filter(m => m.dish.toLowerCase().includes("water") || m.dish.toLowerCase().includes("drink")).length;

  const handleConfirmBooking = () => {
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setScheduledMeals([]);
    }, 4000);
  };

  return (
    <div className="planner-container">
      <div>
        <h2 style={{ fontSize: "1.6rem" }}>PNR Route Meal Scheduler</h2>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
          Track stations along your route, check station halt times, and schedule high-quality e-catering options safely.
        </p>
      </div>

      {/* PNR Search Card */}
      <div className="glass-panel" style={{ padding: "1.5rem" }}>
        <form onSubmit={handlePnrSubmit} style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "flex-end" }}>
          <div className="form-group" style={{ flex: 1, minWidth: "260px" }}>
            <label className="form-label">Enter 10-Digit PNR Number</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. 4289056214"
              value={pnrInput}
              onChange={(e) => setPnrInput(e.target.value.replace(/\D/g, "").slice(0, 10))}
            />
          </div>
          <button type="submit" className="confirm-booking-btn" style={{ width: "auto", padding: "0.75rem 1.5rem" }}>
            Load Route
          </button>
          <button
            type="button"
            className="filter-pill"
            style={{ height: "42px", padding: "0 1rem" }}
            onClick={handleLoadMockPnr}
          >
            Auto-fill Mock PNR
          </button>
        </form>

        {activePnrData && (
          <div
            style={{
              marginTop: "1.25rem",
              padding: "0.75rem 1rem",
              background: "rgba(0, 210, 211, 0.05)",
              border: "1px dashed var(--accent-teal)",
              borderRadius: "var(--radius-sm)",
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1rem"
            }}
          >
            <div>
              <span style={{ color: "var(--text-secondary)", fontSize: "0.8rem" }}>Passenger Name:</span>
              <strong style={{ marginLeft: "0.5rem", color: "var(--text-primary)" }}>{activePnrData.passenger}</strong>
            </div>
            <div>
              <span style={{ color: "var(--text-secondary)", fontSize: "0.8rem" }}>Seat / Berth:</span>
              <strong style={{ marginLeft: "0.5rem", color: "var(--accent-teal)" }}>{activePnrData.seat}</strong>
            </div>
            <div>
              <span style={{ color: "var(--text-secondary)", fontSize: "0.8rem" }}>PNR Status:</span>
              <span className="badge badge-success" style={{ marginLeft: "0.5rem" }}>CONFIRMED</span>
            </div>
          </div>
        )}
      </div>

      {/* Booking Success Banner */}
      {bookingSuccess && (
        <div
          className="glass-panel"
          style={{
            padding: "2rem",
            textAlign: "center",
            background: "rgba(16, 172, 132, 0.15)",
            borderColor: "var(--color-success)",
            color: "var(--text-primary)"
          }}
        >
          <h3 style={{ color: "var(--color-success)", marginBottom: "0.5rem" }}>✓ Order Confirmed!</h3>
          <p>Your meal schedule is booked. Deliveries will arrive at your berth ({activePnrData?.seat || "A1/42"}) at each scheduled station. Safe travels!</p>
        </div>
      )}

      {/* Main Scheduler Grid */}
      <div className="timeline-layout">
        {/* Left Side: Station Timeline */}
        <div className="glass-panel" style={{ padding: "1.5rem" }}>
          <div className="route-selection-bar">
            <div className="train-title-info">
              <span className="train-num-name">
                {selectedTrain ? `${selectedTrain.number} - ${selectedTrain.name}` : "Please Select Train"}
              </span>
              <span className="train-route-endpoints">
                Route Stops & Food Delivery Options
              </span>
            </div>
          </div>

          <div className="timeline-flow" style={{ marginTop: "1.5rem" }}>
            {trainRoute.map((stop, index) => {
              const isHaltLong = stop.halt >= 5;
              const hasVendors = stop.cateringVendors && stop.cateringVendors.length > 0;
              const isStartOrEnd = stop.halt === 0;

              return (
                <div
                  key={index}
                  className={`timeline-node ${hasVendors ? "has-stop" : ""}`}
                >
                  <div className="timeline-dot"></div>
                  
                  <div className="node-header">
                    <span className="node-name">{stop.name}</span>
                    {!isStartOrEnd && (
                      <span className={`node-halt ${isHaltLong ? "halt-long" : "halt-short"}`}>
                        {stop.halt} min halt
                      </span>
                    )}
                  </div>

                  {hasVendors ? (
                    <div className="node-vendors">
                      {stop.cateringVendors.map((vendor, vIdx) => (
                        <div key={vIdx} className="vendor-row">
                          <div className="vendor-info">
                            <span className="vendor-title">{vendor.name}</span>
                            <span className="vendor-desc">Specialty: {vendor.specialty}</span>
                          </div>
                          
                          <div className="vendor-action">
                            <span className="vendor-rate">★ {vendor.rating.toFixed(1)}</span>
                            <button
                              className="order-add-btn"
                              onClick={() =>
                                addToSchedule(
                                  stop.name,
                                  vendor.name,
                                  vendor.specialty,
                                  120, // Default mock price
                                  stop.halt
                                )
                              }
                            >
                              + Add Meal
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontStyle: "italic" }}>
                      {isStartOrEnd ? "Journey Endpoint - No deliveries scheduled." : "No certified e-catering at this station."}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Schedule Summary */}
        <div className="schedule-drawer glass-panel">
          <h3 className="drawer-title">Meal Schedule Summary</h3>

          {scheduledMeals.length === 0 ? (
            <div className="drawer-empty">
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span>No meals scheduled yet. Add items from the station timeline.</span>
            </div>
          ) : (
            <>
              <div className="scheduled-list">
                {scheduledMeals.map((meal) => (
                  <div key={meal.id} className="scheduled-item">
                    <div className="sch-item-info">
                      <span className="sch-item-title">{meal.dish}</span>
                      <span className="sch-item-sub">
                        {meal.vendor} | {meal.station} (₹{meal.price})
                      </span>
                      {meal.warning && (
                        <span style={{ color: "var(--color-danger)", fontSize: "0.7rem", fontWeight: 600, marginTop: "0.25rem" }}>
                          ⚠️ {meal.warning}
                        </span>
                      )}
                    </div>
                    <button className="sch-remove" onClick={() => removeFromSchedule(meal.id)}>
                      ✕
                    </button>
                  </div>
                ))}
              </div>

              <div className="schedule-summary">
                <div className="summary-row">
                  <span>Meals Count:</span>
                  <span className="summary-val">{scheduledMeals.length}</span>
                </div>
                <div className="summary-row">
                  <span>Water Bottles Scheduled:</span>
                  <span className="summary-val">{totalWater}</span>
                </div>
                <div className="summary-row" style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "0.5rem" }}>
                  <span>Total Amount:</span>
                  <span className="summary-val" style={{ color: "var(--accent-teal)" }}>₹{totalCost}</span>
                </div>
              </div>

              {scheduledMeals.some((m) => m.warning) && (
                <div
                  style={{
                    padding: "0.75rem",
                    background: "rgba(238, 82, 83, 0.08)",
                    border: "1px dashed var(--color-danger)",
                    borderRadius: "var(--radius-sm)",
                    marginBottom: "1rem",
                    fontSize: "0.75rem",
                    color: "#ff7675"
                  }}
                >
                  <strong>Warning:</strong> One or more scheduled stations have very short halt times. Make sure your PNR coach position is close to the station entrance, or switch to stations with halts of 10+ minutes.
                </div>
              )}

              <button
                className="confirm-booking-btn"
                onClick={handleConfirmBooking}
                disabled={bookingSuccess}
              >
                Confirm Meal Schedule
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
