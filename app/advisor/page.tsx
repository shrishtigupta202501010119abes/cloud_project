
"use client";

import { useState } from "react";

export default function Advisor() {
  const [users, setUsers] = useState("100");
  const [osControl, setOsControl] = useState("no");
  const [campusData, setCampusData] = useState("no");
  const [workload, setWorkload] = useState("college");

  const userCount = Math.max(1, Number(users) || 1);

  let service = "PaaS";
  let serviceReason = "PaaS lets you deploy applications without managing the operating system.";

  if (osControl === "yes") {
    service = "IaaS";
    serviceReason = "IaaS provides control over virtual machines, operating systems and infrastructure.";
  } else if (userCount <= 100) {
    service = "SaaS";
    serviceReason = "SaaS is suitable for a small workload using ready-made software.";
  }

  let deployment = "Public Cloud";
  let deploymentReason = "Public Cloud is suitable when there are no strict campus data restrictions.";

  if (campusData === "yes") {
    deployment = "Private Cloud";
    deploymentReason = "Private Cloud is recommended because your data must remain on campus.";
  } else if (workload === "mixed") {
    deployment = "Hybrid Cloud";
    deploymentReason = "Hybrid Cloud combines private infrastructure for sensitive data with public cloud resources.";
  }

  return (
    <main className="calculator-page">
      <a href="/">← Dashboard</a>

      <h1>Cloud Advisor</h1>
      <p>Find the right cloud service and deployment model for your startup.</p>

      <div className="calculator-info">
        <h2>Workload Details</h2>

        <label>Number of Users</label>
        <input
          type="number"
          min="1"
          value={users}
          onChange={(e) => setUsers(e.target.value)}
        />

        <label>Workload Type</label>
        <select value={workload} onChange={(e) => setWorkload(e.target.value)}>
          <option value="college">College ERP / Application</option>
          <option value="delivery">Food Delivery</option>
          <option value="mixed">Mixed / Sensitive Workload</option>
        </select>

        <label>Do you need OS-level control?</label>
        <select value={osControl} onChange={(e) => setOsControl(e.target.value)}>
          <option value="no">No</option>
          <option value="yes">Yes</option>
        </select>

        <label>Must your data stay on campus?</label>
        <select value={campusData} onChange={(e) => setCampusData(e.target.value)}>
          <option value="no">No</option>
          <option value="yes">Yes</option>
        </select>
      </div>

      <div className="calculator-info">
        <h2>Your Cloud Recommendations</h2>

        <h3>Recommended Service Model: {service}</h3>
        <p>{serviceReason}</p>

        <h3>Recommended Deployment Model: {deployment}</h3>
        <p>{deploymentReason}</p>

        <h3>Workload Summary</h3>
        <p>Number of users: {userCount}</p>
        <p>Workload type: {workload}</p>
      </div>

      <div className="calculator-info">
        <h2>Why these recommendations?</h2>
        <p>Our recommendation engine uses your workload requirements, OS control needs and data location restrictions.</p>
        <p>Visit <a href="/how-we-decide">How We Decide</a> to understand all decision rules.</p>
      </div>
    </main>
  );
}
