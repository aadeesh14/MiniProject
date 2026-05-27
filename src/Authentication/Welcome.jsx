import "./Welcome.css";

import { useNavigate }
from "react-router-dom";

const Welcome = () => {

  const navigate =
    useNavigate();

  // =============================
  // START QUIZ
  // =============================

  const handleContinue =
    () => {

    navigate("/quiz-intro");
  };

  // =============================
  // LOGOUT
  // =============================

  const logout = () => {

    localStorage.removeItem(
      "isLoggedIn"
    );

    localStorage.removeItem(
      "currentUser"
    );

    navigate("/signin");
  };

  return (

    <div className="welcome-container">

      {/* BACKGROUND GLOW */}

      <div className="welcome-glow glow-1"></div>

      <div className="welcome-glow glow-2"></div>

      {/* MAIN */}

      <div className="welcome-content">

        {/* TOP BADGE */}

        <div className="welcome-badge">

          🚀 SkillsBridge AI

        </div>

        {/* TITLE */}

        <h1 className="welcome-title">

          Discover Your{" "}

          <span className="gradient-text">

            True Potential

          </span>

        </h1>

        {/* SUBTITLE */}

        <p className="welcome-text">

          Take an AI-powered career
          assessment and unlock
          personalized learning paths,
          skill recommendations,
          and career opportunities
          tailored specifically for you.

        </p>

        {/* STATS */}

        <div className="welcome-stats">

          <div className="stat-card">

            <h3>50+</h3>

            <p>
              Career Paths
            </p>

          </div>

          <div className="stat-card">

            <h3>100+</h3>

            <p>
              Learning Resources
            </p>

          </div>

          <div className="stat-card">

            <h3>AI</h3>

            <p>
              Smart Analysis
            </p>

          </div>

        </div>

        {/* ACTIONS */}

        <div className="welcome-actions">

          <button
            className="welcome-btn"
            onClick={
              handleContinue
            }
          >

            Start Assessment →

          </button>

          <button
            className="logout-btn"
            onClick={logout}
          >

            Logout

          </button>

        </div>

      </div>

    </div>
  );
};

export default Welcome;

