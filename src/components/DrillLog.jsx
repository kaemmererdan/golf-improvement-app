import { useState } from "react";

export default function DrillLog() {
  const [logs, setLogs] = useState(() => {
    const saved = localStorage.getItem("drillLogs");
    return saved ? JSON.parse(saved) : [];
  });

  const [drillName, setDrillName] = useState("");
  const [date, setDate] = useState("");
  const [rating, setRating] = useState(0);
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState(false);

  const saveLog = () => {
    if (!drillName.trim() || !date || rating === 0) return;

    const newLog = {
      id: Date.now(),
      drillName,
      date,
      rating,
      notes
    };

    const updated = [newLog, ...logs];
    setLogs(updated);
    localStorage.setItem("drillLogs", JSON.stringify(updated));

    setDrillName("");
    setDate("");
    setRating(0);
    setNotes("");
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const deleteLog = (id) => {
    const updated = logs.filter((log) => log.id !== id);
    setLogs(updated);
    localStorage.setItem("drillLogs", JSON.stringify(updated));
  };

  const renderStars = (count) => "⭐".repeat(count);

  return (
    <div>
      <div className="card">
        <h2 style={{ color: "#7dc87d", marginBottom: "16px" }}>📋 Log a Drill</h2>

        <label>Drill Name:</label>
        <input
          type="text"
          placeholder="e.g. Alignment Stick Drill"
          value={drillName}
          onChange={(e) => setDrillName(e.target.value)}
        />

        <label>Date:</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <label>How did it go?</label>
        <div className="rating-input">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              className={rating >= star ? "selected" : ""}
              onClick={() => setRating(star)}
            >
              ⭐
            </button>
          ))}
        </div>

        <label>Notes:</label>
        <textarea
          rows={3}
          placeholder="What worked? What needs more practice?"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        <button
          className="primary"
          onClick={saveLog}
          disabled={!drillName.trim() || !date || rating === 0}
        >
          Save Log
        </button>
        {saved && <p className="loading">✅ Drill logged successfully!</p>}
      </div>

      {logs.length > 0 && (
        <div>
          <h2 style={{ color: "#7dc87d", marginBottom: "16px" }}>Past Sessions</h2>
          {logs.map((log) => (
            <div className="log-entry" key={log.id}>
              <div className="date">{log.date}</div>
              <strong>{log.drillName}</strong>
              <div className="stars">{renderStars(log.rating)}</div>
              {log.notes && <p style={{ marginTop: "6px" }}>{log.notes}</p>}
              <button
                onClick={() => deleteLog(log.id)}
                style={{
                  marginTop: "8px",
                  background: "transparent",
                  border: "1px solid #ff6b6b",
                  color: "#ff6b6b",
                  padding: "4px 10px",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "0.8rem"
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}