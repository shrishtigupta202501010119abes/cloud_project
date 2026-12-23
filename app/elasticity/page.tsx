
"use client";

import { useState } from "react";

export default function Elasticity() {
  const [traffic, setTraffic] = useState([
    20, 15, 10, 10, 10, 20, 50, 100,
    150, 200, 220, 250, 240, 200, 180, 160,
    140, 120, 100, 80, 60, 40, 30, 25
  ]);

  const [results, setResults] = useState<any[]>([]);

  const capacity = 100;
  const utilisation = 0.70;
  const hourlyCost = 4;

  function simulate() {
    const required = traffic.map(value =>
      Math.max(1, Math.ceil(value / (capacity * utilisation)))
    );

    const fixedInstances = Math.max(...required);

    // New instances become available from the next hour.
    let available = 1;

    const simulation = required.map((needed, hour) => {
      if (needed > available) {
        const served = available;
        const breach = traffic[hour] > served * capacity * utilisation;

        available = needed;

        return {
          hour,
          traffic: traffic[hour],
          needed,
          available: served,
          breach
        };
      }

      available = needed;

      return {
        hour,
        traffic: traffic[hour],
        needed,
        available,
        breach: false
      };
    });

    setResults(simulation);
  }

  const fixedCost = results.length * fixedInstancesCost();
  const scaledCost = results.reduce(
    (total, item) => total + item.available * hourlyCost,
    0
  );

  function fixedInstancesCost() {
    return Math.max(
      1,
      ...traffic.map(value =>
        Math.ceil(value / (capacity * utilisation))
      )
    ) * hourlyCost;
  }

  const peak = Math.max(
    1,
    ...traffic.map(value =>
      Math.ceil(value / (capacity * utilisation))
    )
  );

  const totalRequired = results.reduce((sum, item) => sum + item.needed, 0);
  const totalFixed = results.length * peak;

  const waste = totalFixed > 0
    ? ((totalFixed - totalRequired) / totalFixed) * 100
    : 0;

  const saved = fixedCost - scaledCost;

  const breaches = results.filter(item => item.breach);

  return (
    <main className="calculator-page">
      <a href="/">← Dashboard</a>

      <h1>Cloud Elasticity Simulator</h1>
      <p>Simulate how cloud resources scale with changing hourly traffic.</p>

      <div className="calculator-info">
        <h2>24-Hour Traffic (Requests per Second)</h2>

        <div className="traffic-grid">
          {traffic.map((value, index) => (
            <div key={index}>
              <label>Hour {index}</label>
              <input
                type="number"
                min="0"
                value={value}
                onChange={e => {
                  const updated = [...traffic];
                  updated[index] = Math.max(0, Number(e.target.value));
                  setTraffic(updated);
                  setResults([]);
                }}
              />
            </div>
          ))}
        </div>

        <button className="submit-btn" onClick={simulate}>
          Simulate Elasticity
        </button>
      </div>

      {results.length > 0 && (
        <>
          <div className="calculator-info">
            <h2>Simulation Results</h2>

            <p>Peak instances required: {peak}</p>
            <p>Target utilisation: 70%</p>
            <p>Minimum instances: 1</p>
            <p>Scale-up delay: 1 hour</p>

            <div className="cards">
              <div className="stat-card">
                <p>Over-provisioning waste</p>
                <h2>{waste.toFixed(2)}%</h2>
              </div>

              <div className="stat-card">
                <p>Cost saved per day</p>
                <h2>₹{Math.max(0, saved).toFixed(2)}</h2>
              </div>

              <div className="stat-card">
                <p>SLA breach hours</p>
                <h2>{breaches.length}</h2>
              </div>
            </div>
          </div>

          <div className="calculator-info">
            <h2>Hourly Scaling Details</h2>

            {results.map(item => (
              <p key={item.hour}>
                Hour {item.hour}: Traffic {item.traffic} req/s |
                Required: {item.needed} |
                Available: {item.available} |
                {item.breach ? " SLA BREACH" : " OK"}
              </p>
            ))}
          </div>

          <div className="calculator-info">
            <h2>SLA Breach Hours</h2>
            {breaches.length === 0 ? (
              <p>No SLA breaches detected.</p>
            ) : (
              breaches.map(item => (
                <p key={item.hour}>
                  Hour {item.hour}: Traffic exceeded available capacity.
                </p>
              ))
            )}
          </div>
        </>
      )}
    </main>
  );
}
