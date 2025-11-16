import "./DashboardPage.css";

export default function DashboardPage() {
  return (
    <div className="dashboard-wrapper">

      <h1 className="title">Welcome to FairAI Dashboard</h1>
      <p className="subtitle">Select an action to begin fairness analysis.</p>

      <div className="card-grid">

        {/* Upload Dataset */}
        <div className="card">
          <div className="icon">
            <img src="/assets/upload_icon.png" alt="upload" />
          </div>

          <h3>Upload Dataset</h3>
          <p>Upload CSV dataset containing hiring or loan records.</p>

          <button
            className="btn"
            onClick={() => (window.location.href = "/upload")}
          >
            Upload CSV
          </button>
        </div>

        {/* Run Bias Detection */}
        <div className="card">
          <div className="icon">
            <img src="/assets/bias_icon.png" alt="bias" />
          </div>

          <h3>Run Bias Detection</h3>
          <p>Analyze fairness across demographic groups.</p>

          <button
            className="btn"
            onClick={() => (window.location.href = "/analyze")}
          >
            Analyze Bias
          </button>
        </div>

        {/* View Dashboard */}
        <div className="card">
          <div className="icon">
            <img src="/assets/dashboard_icon.png" alt="dashboard" />
          </div>

          <h3>View Dashboard</h3>
          <p>See fairness metrics and visual charts.</p>

          <button
            className="btn"
            onClick={() => (window.location.href = "/metrics")}
          >
            Open Dashboard
          </button>
        </div>

        {/* SHAP Explainability */}
        <div className="card">
          <div className="icon">
            <img src="/assets/shap_icon.png" alt="shap" />
          </div>

          <h3>SHAP Explainability</h3>
          <p>Understand feature influence on decisions.</p>

          <button
            className="btn"
            onClick={() => (window.location.href = "/shap")}
          >
            Explain Model
          </button>
        </div>

      </div>
    </div>
  );
}
