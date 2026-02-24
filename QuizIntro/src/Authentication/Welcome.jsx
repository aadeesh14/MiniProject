import "./Welcome.css";
import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const navigate = useNavigate();

  const handleContinue = () => {
    navigate("/quiz-intro");
  };

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/signin");
  };

  return (
    <div className="welcome-container">
      <div className="welcome-content">
        <div className="welcome-badge">SkillsBridge</div>

        <h1 className="welcome-title">
          Discover Your <span className="gradient-text">True Potential</span>
        </h1>

        <p className="welcome-text">
          Take a smart quiz and unlock career paths tailored to your skills.
          SkillsBridge helps you connect learning with real opportunities.
        </p>

        <div className="welcome-actions">
          <button className="welcome-btn" onClick={handleContinue}>
            Start Quiz →
          </button>

          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;