"use client";

import { useEffect, useState } from "react";

export default function Scenarios() {
  const [scenarios, setScenarios] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [current, setCurrent] = useState<any>(null);
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("cloudwiseScenarios");
    if (saved) setScenarios(JSON.parse(saved));

    const workload = localStorage.getItem("cloudwiseWorkload");
    if (workload) setCurrent(JSON.parse(workload));
  }, []);

  function saveScenario() {
    if (!current) {
      alert("Please enter workload details first.");
      return;
    }

    const scenario = {
      id: Date.now().toString(),
      name: name.trim() || `Scenario ${scenarios.length + 1}`,
      ...current
    };

    const updated = [...scenarios, scenario];

    setScenarios(updated);
    localStorage.setItem("cloudwiseScenarios", JSON.stringify(updated));
    setName("");
    alert("Scenario saved successfully!");
  }

  function deleteScenario(id: string) {
    const updated = scenarios.filter(item => item.id !== id);
    setScenarios(updated);
    localStorage.setItem("cloudwiseScenarios", JSON.stringify(updated));
  }

  const a = scenarios.find(item => item.id === first);
  const b = scenarios.find(item => item.id === second);

  return (
    <main className="calculator-page">
      <a href="/">← Dashboard</a>

      <h1>My Cloud Scenarios</h1>
      <p>Save and compare different workload configurations.</p>

      <div className="calculator-info">
        <h2>Save Current Workload</h2>

        <p>
          {current
            ? `Current workload: ${current.users} users`
            : "No workload found. Enter workload details first."}
        </p>

        <input
          placeholder="Enter scenario name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <button onClick={saveScenario} disabled={!current}>
          Save Scenario
        </button>
      </div>

      <div className="calculator-info">
        <h2>Saved Scenarios ({scenarios.length})</h2>

        {scenarios.length === 0 ? (
          <p>No scenarios saved yet.</p>
        ) : (
          scenarios.map(item => (
            <div key={item.id} className="scenario-item">
              <h3>{item.name}</h3>
              <p>Users: {item.users}</p>
              <p>Storage: {item.storage} GB</p>
              <p>Data Transfer: {item.dataOut} GB</p>
              <p>Peak Traffic: {Math.max(...item.traffic)} req/sec</p>

              <button onClick={() => deleteScenario(item.id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      <div className="calculator-info">
        <h2>Compare Two Scenarios</h2>

        <label>First Scenario</label>
        <select value={first} onChange={e => setFirst(e.target.value)}>
          <option value="">Select scenario</option>
          {scenarios.map(item => (
            <option key={item.id} value={item.id}>{item.name}</option>
          ))}
        </select>

        <label>Second Scenario</label>
        <select value={second} onChange={e => setSecond(e.target.value)}>
          <option value="">Select scenario</option>
          {scenarios.map(item => (
            <option key={item.id} value={item.id}>{item.name}</option>
          ))}
        </select>

        {a && b && (
          <div className="comparison-grid">
            {[a, b].map(item => (
              <div key={item.id}>
                <h3>{item.name}</h3>
                <p>Users: {item.users}</p>
                <p>Storage: {item.storage} GB</p>
                <p>Data Transfer: {item.dataOut} GB</p>
                <p>Peak Traffic: {Math.max(...item.traffic)} req/sec</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}