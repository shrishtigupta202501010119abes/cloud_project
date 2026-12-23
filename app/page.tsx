
export default function Home() {
  return (
    <main className="dashboard">
      <aside className="sidebar">
        <h2>☁ CloudWise</h2>
        <p className="menu-title">MENU</p>

        <a className="active" href="/">Dashboard</a>
        <a href="/workload">Cost Calculator</a>
        <a href="/advisor">Cloud Advisor</a>
        <a href="/how-we-decide">How We Decide</a>
        <a href="/elasticity">Elasticity</a>
        <a href="/scenarios">My Scenarios</a>

        <div className="sidebar-bottom">
          <p>CloudWise</p>
          <small>Smart Cloud Decisions</small>
        </div>
      </aside>

      <section className="main-content">
        <header>
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your cloud overview.</p>
          </div>
          <span className="status">● System Online</span>
        </header>

        <div className="welcome">
          <div>
            <h2>Make smarter cloud decisions.</h2>
            <p>Optimize your cloud infrastructure and control your costs.</p>
          </div>
          <span className="cloud-icon">☁</span>
        </div>

        <h2 className="section-heading">Overview</h2>

        <div className="cards">
          <div className="stat-card">
            <p>Monthly Cloud Cost</p>
            <h2>₹12,500</h2>
            <small>Estimated monthly spending</small>
          </div>

          <div className="stat-card">
            <p>Active Scenarios</p>
            <h2>08</h2>
            <small>Saved cloud configurations</small>
          </div>

          <div className="stat-card">
            <p>Potential Savings</p>
            <h2>24%</h2>
            <small>Estimated cost optimization</small>
          </div>
        </div>

        <h2 className="section-heading">Explore CloudWise</h2>

        <div className="features">
          <a href="/workload" className="feature-card">
            <span>💰</span>
            <h3>Cost Calculator</h3>
            <p>Estimate and compare monthly cloud expenses.</p>
          </a>

          <a href="/advisor" className="feature-card">
            <span>☁️</span>
            <h3>Cloud Advisor</h3>
            <p>Find the right cloud service for your workload.</p>
          </a>

          <a href="/elasticity" className="feature-card">
            <span>📈</span>
            <h3>Elasticity Simulator</h3>
            <p>Understand how resources scale with traffic.</p>
          </a>

          <a href="/scenarios" className="feature-card">
            <span>📁</span>
            <h3>Saved Scenarios</h3>
            <p>Manage and compare your cloud configurations.</p>
          </a>

          <a href="/how-we-decide" className="feature-card">
            <span>📘</span>
            <h3>How We Decide</h3>
            <p>Understand the rules behind cloud recommendations.</p>
          </a>
        </div>
      </section>
    </main>
  );
}
