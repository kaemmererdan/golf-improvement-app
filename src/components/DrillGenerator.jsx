import { useState } from "react";

export default function DrillGenerator() {
  const [problem, setProblem] = useState("");
  const [drills, setDrills] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateDrills = async () => {
    if (!problem.trim()) return;
    setLoading(true);
    setError("");
    setDrills([]);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY,
          "content-type": "application/json",
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true"
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-5",
          max_tokens: 1500,
          messages: [{
            role: "user",
            content: `You are an expert golf instructor. A golfer is struggling with: "${problem}".
            
Give me exactly 3 targeted practice drills to fix this problem.

Respond ONLY with a JSON array, no other text, in this exact format:
[
  {
    "name": "Drill name",
    "goal": "What this drill fixes",
    "duration": "How long to practice",
    "steps": ["step 1", "step 2", "step 3"],
    "tip": "One key coaching tip"
  }
]`
          }]
        })
      });

      const data = await response.json();
      console.log("API response:", JSON.stringify(data));
      const text = data.content[0].text;
      const cleaned = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(cleaned);
      setDrills(parsed);
    } catch (err) {
      setError("Something went wrong generating drills. Please try again.");
      console.error("Full error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="card">
        <h2 style={{ color: "#7dc87d", marginBottom: "16px" }}>🏌️ Drill Generator</h2>
        <label>Describe your swing problem:</label>
        <textarea
          rows={4}
          placeholder="e.g. I keep slicing the ball to the right, especially with my driver..."
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
        />
        <button
          className="primary"
          onClick={generateDrills}
          disabled={loading || !problem.trim()}
        >
          {loading ? "Generating..." : "Generate Drills"}
        </button>
        {loading && <p className="loading">Analyzing your swing problem...</p>}
        {error && <p className="error">{error}</p>}
      </div>

      {drills.length > 0 && (
        <div>
          <h2 style={{ color: "#7dc87d", marginBottom: "16px" }}>Your Drills</h2>
          {drills.map((drill, i) => (
            <div className="drill-card" key={i}>
              <h3>#{i + 1} — {drill.name}</h3>
              <p><strong style={{ color: "#7dc87d" }}>Goal:</strong> {drill.goal}</p>
              <p><strong style={{ color: "#7dc87d" }}>Duration:</strong> {drill.duration}</p>
              <p><strong style={{ color: "#7dc87d" }}>Steps:</strong></p>
              <ol style={{ paddingLeft: "20px", marginTop: "6px" }}>
                {drill.steps.map((step, j) => (
                  <li key={j} style={{ marginBottom: "4px" }}>{step}</li>
                ))}
              </ol>
              <p style={{ marginTop: "10px" }}>
                <strong style={{ color: "#7dc87d" }}>💡 Tip:</strong> {drill.tip}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}