import "./Landing.css";

const LandingPage = () => {
  return (
    <div className="main-wrapper">
      <nav className="navbar">
        <div className="logo">
          <img src="/assets/logo.png" alt="logo" className="logo-img" />
          <span>FairAI Check</span>
        </div>

        <div className="nav-links">
          <a href="#contact">Contact</a>
          <a href="#about">About Project</a>
        </div>
      </nav>

      <div className="hero">
        <div className="hero-left">
          <h1>
            AI Bias Detection <br /> for Hiring & Loan <br /> Decisions
          </h1>

          <p>Ensure fair, transparent, and ethical AI decision-making.</p>

          <div className="buttons">
            <button
              className="btn primary"
              onClick={() => (window.location.href = "/dashboard")}
            >
              Start Analysis
            </button>

            <button
              className="btn secondary"
              onClick={() => (window.location.href = "/about")}
            >
              About Project
            </button>
          </div>
        </div>

        <div className="hero-right">
          <img
            src="/assets/ai_fairness.png"
            alt="AI Fairness"
            className="hero-img"
          />
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
