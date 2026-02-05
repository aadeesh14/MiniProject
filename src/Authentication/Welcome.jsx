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
        <h1 className="welcome-title gradient-text">WELCOME</h1>

        <h2 className="welcome-subtitle">
          SKILLBRIDGE — Where Skills Meet Opportunities.
        </h2>

        <p className="welcome-text">
          Take A Quiz To Unlock Your Untouched Potential!
        </p>

        <button className="welcome-btn" onClick={handleContinue}>
          Continue →
        </button>
      </div>
    </div>
  );
};

export default Welcome;
