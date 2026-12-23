
export default function HowWeDecide() {
  return (
    <main className="calculator-page">
      <a href="/">← Dashboard</a>
      <h1>How We Decide</h1>

      <div className="calculator-info">
        <h2>Service Model</h2>
        <p><b>IaaS:</b> Used when OS-level control is required.</p>
        <p><b>PaaS:</b> Used when OS-level control is not required.</p>
        <p><b>SaaS:</b> Used for ready-to-use software.</p>
      </div>

      <div className="calculator-info">
        <h2>Deployment Model</h2>
        <p><b>Private Cloud:</b> When data must stay on campus.</p>
        <p><b>Public Cloud:</b> When there is no campus data restriction.</p>
        <p><b>Hybrid Cloud:</b> Combination of private and public cloud.</p>
        <p><b>Community Cloud:</b> Shared infrastructure between organisations.</p>
      </div>

      <div className="calculator-info">
        <h2>Elasticity Rules</h2>
        <p>Target utilisation: 70%</p>
        <p>Minimum instances: 1</p>
        <p>Scale-up delay: 1 hour</p>
        <p>Required instances = Ceiling (Traffic / (Capacity × 0.70))</p>
      </div>
    </main>
  );
}
