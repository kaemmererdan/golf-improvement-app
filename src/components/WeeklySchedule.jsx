import { useState } from "react";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function WeeklySchedule() {
  const [schedule, setSchedule] = useState(() => {
    const saved = localStorage.getItem("weeklySchedule");
    return saved ? JSON.parse(saved) : DAYS.map((day) => ({
      day,
      drill: "",
      completed: false
    }));
  });

  const updateDrill = (index, value) => {
    const updated = [...schedule];
    updated[index].drill = value;
    setSchedule(updated);
    localStorage.setItem("weeklySchedule", JSON.stringify(updated));
  };

  const toggleComplete = (index) => {
    const updated = [...schedule];
    updated[index].completed = !updated[index].completed;
    setSchedule(updated);
    localStorage.setItem("weeklySchedule", JSON.stringify(updated));
  };

  const resetSchedule = () => {
    const reset = DAYS.map((day) => ({ day, drill: "", completed: false }));
    setSchedule(reset);
    localStorage.setItem("weeklySchedule", JSON.stringify(reset));
  };

  const completedCount = schedule.filter((d) => d.completed).length;

  return (
    <div>
      <div className="card">
        <h2 style={{ color: "#7dc87d", marginBottom: "8px" }}>📅 Weekly Schedule</h2>
        <p style={{ marginBottom: "16px", color: "#a0c0a0" }}>
          {completedCount} of 7 days completed this week
        </p>

        <div style={{ width: "100%", background: "#1a2e1a", borderRadius: "4px", marginBottom: "20px", height: "10px" }}>
          <div style={{
            width: `${(completedCount / 7) * 100}%`,
            background: "#7dc87d",
            height: "10px",
            borderRadius: "4px",
            transition: "width 0.3s"
          }} />
        </div>

        {schedule.map((item, index) => (
          <div
            key={item.day}
            className={`log-entry ${item.completed ? "completed" : ""}`}
            style={{ borderLeft: item.completed ? "4px solid #7dc87d" : "4px solid #3a5c3a" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
              <strong style={{ color: "#7dc87d" }}>{item.day}</strong>
              <button
                onClick={() => toggleComplete(index)}
                style={{
                  background: item.completed ? "#7dc87d" : "transparent",
                  border: "1px solid #7dc87d",
                  color: item.completed ? "#1a2e1a" : "#7dc87d",
                  padding: "4px 12px",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "0.85rem"
                }}
              >
                {item.completed ? "✅ Done" : "Mark Done"}
              </button>
            </div>
            <input
              type="text"
              placeholder="Enter drill for this day (or leave blank for rest day)"
              value={item.drill}
              onChange={(e) => updateDrill(index, e.target.value)}
              style={{ marginBottom: "0" }}
            />
          </div>
        ))}

        <button
          className="primary"
          onClick={resetSchedule}
          style={{ marginTop: "16px", background: "transparent", border: "2px solid #7dc87d", color: "#7dc87d" }}
        >
          Reset Week
        </button>
      </div>
    </div>
  );
}