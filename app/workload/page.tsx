
"use client";

import { useState } from "react";

export default function Workload() {
  const [users, setUsers] = useState("500");
  const [storage, setStorage] = useState("100");
  const [dataOut, setDataOut] = useState("50");
  const [osControl, setOsControl] = useState("yes");
  const [campus, setCampus] = useState("yes");
  const [template, setTemplate] = useState("college");
  const [result, setResult] = useState<number[] | null>(null);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (
      Number(users) <= 0 ||
      Number(storage) < 0 ||
      Number(dataOut) < 0
    ) {
      setError("Please enter valid workload values.");
      return;
    }

    const traffic = [
      20, 15, 10, 10, 15, 25,
      50, 80, 120, 150, 180, 200,
      220, 200, 180, 160, 140, 120,
      100, 80, 60, 40, 30, 25
    ];

    const workload = {
      users: Number(users),
      storage: Number(storage),
      dataOut: Number(dataOut),
      osControl,
      campus,
      template,
      traffic
    };

    localStorage.setItem(
      "cloudwiseWorkload",
      JSON.stringify(workload)
    );

    setResult(traffic);
    setError("");
  }

  return (
    <main className="calculator-page">

      <a href="/">← Dashboard</a>

      <h1>Workload Configuration</h1>

      <p>
        Enter your application requirements to get
        suitable cloud recommendations.
      </p>

      <form onSubmit={handleSubmit} className="calculator-info">

        <label>Expected Number of Users</label>
        <input
          type="number"
          min="1"
          value={users}
          onChange={e => setUsers(e.target.value)}
          required
        />

        <br /><br />

        <label>Storage Required (GB)</label>
        <input
          type="number"
          min="0"
          value={storage}
          onChange={e => setStorage(e.target.value)}
          required
        />

        <br /><br />

        <label>Monthly Data Transfer (GB)</label>
        <input
          type="number"
          min="0"
          value={dataOut}
          onChange={e => setDataOut(e.target.value)}
          required
        />

        <br /><br />

        <label>Do you need operating system control?</label>
        <select
          value={osControl}
          onChange={e => setOsControl(e.target.value)}
        >
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>

        <br /><br />

        <label>Is this a campus application?</label>
        <select
          value={campus}
          onChange={e => setCampus(e.target.value)}
        >
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>

        <br /><br />

        <label>Application Type</label>
        <select
          value={template}
          onChange={e => setTemplate(e.target.value)}
        >
          <option value="college">College ERP</option>
          <option value="ecommerce">E-commerce</option>
          <option value="education">Online Education</option>
          <option value="general">General Application</option>
        </select>

        <br /><br />

        <button type="submit" className="submit-btn">
          Analyze My Workload →
        </button>

        {error && (
          <p className="error-message">{error}</p>
        )}

      </form>

      {result && (
        <div className="calculator-info">
          <h2>Workload Analysis Complete!</h2>

          <p>
            Expected Users: {users}
          </p>

          <p>
            Storage: {storage} GB
          </p>

          <p>
            Monthly Data Transfer: {dataOut} GB
          </p>

          <p>
            Peak Traffic: {Math.max(...result)} requests/second
          </p>

          <a href="/calculator" className="submit-btn">
            Compare Cloud Costs →
          </a>
        </div>
      )}

    </main>
  );
}
