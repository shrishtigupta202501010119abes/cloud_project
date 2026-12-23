
"use client";

import { useEffect, useState } from "react";
import { CONFIG } from "../lib/cloudConfig";

export default function Calculator() {
  const [data, setData] = useState<any>(null);
  const [costs, setCosts] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("cloudwiseWorkload");

    if (saved) {
      const workload = JSON.parse(saved);
      setData(workload);

      const peak = Math.max(...workload.traffic);
      const r = CONFIG.rates;
      const hours = CONFIG.hoursPerMonth;

      const vmOptions = [
        { name: "Small IaaS", price: r.small.price, capacity: r.small.capacity },
        { name: "Medium IaaS", price: r.medium.price, capacity: r.medium.capacity },
        { name: "Large IaaS", price: r.large.price, capacity: r.large.capacity }
      ];

      let bestVM = vmOptions[0];
      let bestCount = Math.max(
  1,
  Math.ceil(peak / (bestVM.capacity * CONFIG.targetUtilisation))
);
      let bestCompute = bestCount * bestVM.price * hours;

      vmOptions.forEach(vm => {
        const count = Math.max(
          1,
          Math.ceil(peak / (vm.capacity * CONFIG.targetUtilisation))
        );

        const compute = count * vm.price * hours;

        if (compute < bestCompute) {
          bestVM = vm;
          bestCount = count;
          bestCompute = compute;
        }
      });

      const storageCost = workload.storage * r.storage;
      const transferCost = workload.dataOut * r.dataTransfer;
      const extra = storageCost + transferCost;

      const paasCount = Math.max(
        1,
        Math.ceil(peak / (r.paas.capacity * CONFIG.targetUtilisation))
      );

      const paasCompute = paasCount * r.paas.price * hours;

      const options = [
        {
          name: "On-demand IaaS",
          compute: bestCompute,
          storage: storageCost,
          transfer: transferCost,
          detail: `${bestCount} ${bestVM.name} VM(s)`
        },
        {
          name: "Reserved IaaS",
          compute: bestCompute * (1 - r.reservedDiscount),
          storage: storageCost,
          transfer: transferCost,
          detail: "40% compute discount"
        },
        {
          name: "PaaS",
          compute: paasCompute,
          storage: storageCost,
          transfer: transferCost,
          detail: `${paasCount} PaaS instance(s)`
        },
        {
          name: "SaaS",
          compute: workload.users * r.saas,
          storage: 0,
          transfer: 0,
          detail: "Per-user subscription"
        },
        {
          name: "On-premise",
          compute: r.onPremiseCost / r.onPremiseMonths +
            r.onPremiseMaintenance,
          storage: storageCost,
          transfer: transferCost,
          detail: "Server depreciation + maintenance"
        }
      ].map(option => ({
        ...option,
        total: option.compute + option.storage + option.transfer
      }));

      setCosts(options);
    }
  }, []);

  if (!data) {
    return (
      <main className="calculator-page">
        <h1>No Workload Found</h1>
        <p>Please enter workload details first.</p>
        <a href="/workload">Go to Workload Form</a>
      </main>
    );
  }

  const cheapest = Math.min(...costs.map(c => c.total));

  return (
    <main className="calculator-page">
      <a href="/workload">← Edit Workload</a>

      <h1>Cloud Cost Calculator</h1>
      <p>Compare monthly costs of five cloud solutions.</p>

      <div className="calculator-info">
        <p><b>Users:</b> {data.users}</p>
        <p><b>Storage:</b> {data.storage} GB</p>
        <p><b>Data transfer:</b> {data.dataOut} GB</p>
        <p><b>Peak traffic:</b> {Math.max(...data.traffic)} req/sec</p>
      </div>

      <h2>Monthly Cost Comparison</h2>

      <div className="cost-grid">
        {costs.map((item, index) => (
          <div className="cost-card" key={index}>
            {item.total === cheapest && (
              <span className="best-tag">Cheapest Option</span>
            )}

            <h3>{item.name}</h3>
            <h2>₹{item.total.toLocaleString("en-IN", {
              maximumFractionDigits: 2
            })}</h2>

            <p>{item.detail}</p>

            <hr />

            <p>Compute / Subscription: ₹{item.compute.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</p>
            <p>Storage: ₹{item.storage.toLocaleString("en-IN")}</p>
            <p>Data Transfer: ₹{item.transfer.toLocaleString("en-IN")}</p>
          </div>
        ))}
      </div>

      <a href="/" className="calculator-back">Back to Dashboard</a>
    </main>
  );
}
