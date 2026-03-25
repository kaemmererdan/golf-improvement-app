import { useState } from "react";
import DrillGenerator from "./components/DrillGenerator";
import DrillLog from "./components/DrillLog";
import WeeklySchedule from "./components/WeeklySchedule";

export default function App() {
  const [activeTab, setActiveTab] = useState("drills");

  return (
    <div className="app-container">
      <h1>⛳ Golf Improvement App</h1>

      <nav className="nav">
        <button
          className={activeTab === "drills" ? "active" : ""}
          onClick={() => setActiveTab("drills")}
        >
          Drill Generator
        </button>
        <button
          className={activeTab === "log" ? "active" : ""}
          onClick={() => setActiveTab("log")}
        >
          Drill Log
        </button>
        <button
          className={activeTab === "schedule" ? "active" : ""}
          onClick={() => setActiveTab("schedule")}
        >
          Weekly Schedule
        </button>
      </nav>

      {activeTab === "drills" && <DrillGenerator />}
      {activeTab === "log" && <DrillLog />}
      {activeTab === "schedule" && <WeeklySchedule />}
    </div>
  );
}