import React, { useState, useEffect } from "react";
import { preloadedComplaints } from "../data/mockData";

export default function ComplaintPortal({ selectedTrain }) {
  const [complaintsList, setComplaintsList] = useState(preloadedComplaints);
  const [trainNum, setTrainNum] = useState("");
  const [coach, setCoach] = useState("");
  const [berth, setBerth] = useState("");
  const [issueType, setIssueType] = useState("Spoiled Food");
  const [description, setDescription] = useState("");
  const [activeTicket, setActiveTicket] = useState(preloadedComplaints[0]);
  const [copySuccess, setCopySuccess] = useState(false);

  // Sync default train number if selected
  useEffect(() => {
    if (selectedTrain) {
      setTrainNum(selectedTrain.number);
    }
  }, [selectedTrain]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!trainNum || !coach || !berth || !description) {
      alert("Please fill in all the details.");
      return;
    }

    const ticketId = `COMP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const currentTimeString = new Date().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit"
    });

    const newTicket = {
      id: ticketId,
      trainNumber: trainNum,
      trainName: selectedTrain?.name || "Specified Train",
      coach: coach.toUpperCase(),
      berth: berth,
      type: issueType,
      description: description,
      status: "Submitted",
      date: "July 08, 2026",
      timeline: [
        { status: "Reported", time: currentTimeString, desc: "Grievance submitted on Next Mile portal." },
        { status: "Notified", time: "Pending", desc: "Routing ticket to Train Superintendent." },
        { status: "Action Taken", time: "Pending", desc: "Inspection by onboard squad." },
        { status: "Resolved", time: "Pending", desc: "Inspection complete and resolution confirmed." }
      ]
    };

    const updatedList = [newTicket, ...complaintsList];
    setComplaintsList(updatedList);
    setActiveTicket(newTicket);

    // Clear form inputs
    setCoach("");
    setBerth("");
    setDescription("");

    // Simulate real-time status progression after 5 seconds
    setTimeout(() => {
      setComplaintsList((prevList) => {
        return prevList.map((ticket) => {
          if (ticket.id === ticketId) {
            const updatedTimeline = [...ticket.timeline];
            updatedTimeline[1] = {
              status: "Notified",
              time: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
              desc: "IRCTC Onboard Division alerted. Train Captain assigned."
            };
            const updatedTicket = {
              ...ticket,
              status: "In Progress",
              timeline: updatedTimeline
            };
            if (activeTicket.id === ticketId) {
              setActiveTicket(updatedTicket);
            }
            return updatedTicket;
          }
          return ticket;
        });
      });
    }, 6000);
  };

  const getTwitterText = () => {
    const trainInfo = trainNum ? `Train: ${trainNum}` : "";
    const coachInfo = coach ? `, Coach: ${coach.toUpperCase()}` : "";
    const berthInfo = berth ? `, Berth: ${berth}` : "";
    return `Urgent: Facing a food quality issue (${issueType}) on Indian Railways. ${trainInfo}${coachInfo}${berthInfo}.\nIssue: ${description}\n\nTagging @IRCTCofficial @RailwaySeva @RailMinIndia for immediate hygiene audit. #NextMileGrievance`;
  };

  const handleCopyTwitterText = () => {
    navigator.clipboard.writeText(getTwitterText());
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 3000);
  };

  return (
    <div style={{ marginTop: "2rem" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: "1.6rem" }}>Hygiene Grievance & Complaint Portal</h2>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
          File quality complaints about stale food, insect contamination, or overcharging. Track simulated resolution milestones in real-time.
        </p>
      </div>

      <div className="complaint-layout">
        {/* Left Side: Submit Complaint & Twitter Assist */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div className="complaint-form-card glass-panel">
            <h3 style={{ fontSize: "1.1rem" }}>Submit Grievance</h3>
            
            <form onSubmit={handleSubmit} className="form-grid">
              <div className="form-group">
                <label className="form-label">Train Number</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. 12626"
                  value={trainNum}
                  onChange={(e) => setTrainNum(e.target.value.replace(/\D/g, ""))}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Issue Category</label>
                <select
                  className="form-control"
                  value={issueType}
                  onChange={(e) => setIssueType(e.target.value)}
                >
                  <option value="Spoiled Food">Spoiled / Stale Food</option>
                  <option value="Hair/Insects">Hair or Insect in Food</option>
                  <option value="Cold Food">Served Cold / Under-cooked</option>
                  <option value="Overpricing">Vendor Overpricing Menu</option>
                  <option value="Fake Water Seal">Water Bottle Seal Broken</option>
                  <option value="Stalls Hygiene">Poor Platform Stall Cleanliness</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Coach Number</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. B3"
                  value={coach}
                  onChange={(e) => setCoach(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Berth Number</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. 42"
                  value={berth}
                  onChange={(e) => setBerth(e.target.value)}
                />
              </div>

              <div className="form-group form-span-2">
                <label className="form-label">Detailed Description</label>
                <textarea
                  className="form-control"
                  placeholder="Describe the quality issue (e.g. Paneer smelled rotten, or vendor charged Rs. 25 instead of Rs. 15 for Rail Neer...)"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="form-span-2">
                <button type="submit" className="complaint-submit-btn w-full">
                  File Official Grievance Ticket
                </button>
              </div>
            </form>
          </div>

          {/* Social post generator */}
          <div className="twitter-generator-box glass-panel">
            <div className="tw-header">
              <span>X (TWITTER) SEVA GRIEVANCE ASSISTANT</span>
              <span>Generate Tag Post</span>
            </div>
            <div className="tw-text-content">{getTwitterText()}</div>
            <button className="tw-copy-btn" onClick={handleCopyTwitterText}>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              <span>{copySuccess ? "Copied!" : "Copy Post Content"}</span>
            </button>
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginLeft: "1rem" }}>
              * Copying tags direct handles to railway Twitter monitors for faster response.
            </span>
          </div>
        </div>

        {/* Right Side: Grievance History and Live Status Tracker */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {/* Active Ticket Live Tracker */}
          {activeTicket && (
            <div className="live-tracker-card glass-panel" style={{ borderColor: activeTicket.status === "Resolved" ? "var(--color-success)" : activeTicket.status === "In Progress" ? "var(--color-warning)" : "var(--border-glass)" }}>
              <div className="tracker-header">
                <span className="tracker-id">{activeTicket.id}</span>
                <div className="tracker-sub">
                  Status:{" "}
                  <span className={`badge ${activeTicket.status === "Resolved" ? "badge-success" : activeTicket.status === "In Progress" ? "badge-warning" : "badge-danger"}`}>
                    {activeTicket.status.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="tracking-steps">
                {activeTicket.timeline.map((step, sIdx) => {
                  const isCompleted = step.time !== "Pending";
                  // In progress is the first uncompleted step or specifically marked
                  const isNextStep =
                    !isCompleted &&
                    (sIdx === 0 || activeTicket.timeline[sIdx - 1].time !== "Pending");

                  return (
                    <div
                      key={sIdx}
                      className={`track-step-node ${isCompleted ? "completed" : ""} ${
                        isNextStep ? "active" : ""
                      }`}
                    >
                      <div className="track-step-dot"></div>
                      <div className="track-step-header">
                        <span className="track-step-title">{step.status}</span>
                        {isCompleted && (
                          <span className="track-step-time">{step.time}</span>
                        )}
                      </div>
                      <p className="track-step-desc">{step.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Grievance Ticket History */}
          <div className="glass-panel" style={{ padding: "1.25rem" }}>
            <h3 style={{ fontSize: "1rem", marginBottom: "0.75rem" }}>Grievance Log History</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", maxHeight: "200px", overflowY: "auto" }}>
              {complaintsList.map((ticket) => (
                <div
                  key={ticket.id}
                  onClick={() => setActiveTicket(ticket)}
                  style={{
                    padding: "0.6rem 0.8rem",
                    background: activeTicket?.id === ticket.id ? "rgba(255, 255, 255, 0.05)" : "rgba(255,255,255,0.01)",
                    border: "1px solid",
                    borderColor: activeTicket?.id === ticket.id ? "var(--accent-saffron)" : "rgba(255,255,255,0.03)",
                    borderRadius: "var(--radius-sm)",
                    cursor: "pointer",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>{ticket.id}</span>
                    <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                      Train {ticket.trainNumber} | {ticket.type}
                    </span>
                  </div>
                  <span className={`badge ${ticket.status === "Resolved" ? "badge-success" : ticket.status === "In Progress" ? "badge-warning" : "badge-danger"}`}>
                    {ticket.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
