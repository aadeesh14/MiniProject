import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./QuizIntro.css";

const QuizIntro = () => {
  const [role, setRole] = useState("");
  const [org, setOrg] = useState("");
  const [level, setLevel] = useState(0);

  const navigate = useNavigate();

  const levels = ["Fresher", "Beginner", "Intermediate", "Advanced"];

  const handleContinue = () => {
    navigate("/quiz-intro-2", {
      state: { role, org, level },
    });
  };

  return (
    <div className="quiz-container">
      <div className="quiz-inner">
        {/* progress */}
        <div className="progress-bar">
          <div className="progress-fill" />
        </div>

        {/* header */}
        <div className="quiz-header">
          <div className="quiz-badge">Step 1 of 3</div>

          <h1 className="quiz-title">
            Tell us about your <span className="quiz-accent">goals</span>
          </h1>

          <p className="quiz-subtext">
            This helps SkillsBridge personalize your learning path.
          </p>
        </div>

        {/* Question 1 */}
        <div className="question-block">
          <h3>Which role are you preparing for?</h3>
          <div className="options-grid">
            {[
              "Developer",
              "Data Scientist",
              "AI / ML Engineer",
              "DevOps Engineer",
            ].map((item) => (
              <button
                key={item}
                className={`option-card ${role === item ? "active" : ""}`}
                onClick={() => setRole(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Question 2 */}
        <div className="question-block">
          <h3>Which type of organization are you targeting?</h3>
          <div className="options-grid">
            {["Product Based", "Service Based", "MNC", "Startup"].map(
              (item) => (
                <button
                  key={item}
                  className={`option-card ${org === item ? "active" : ""}`}
                  onClick={() => setOrg(item)}
                >
                  {item}
                </button>
              )
            )}
          </div>
        </div>

        {/* Question 3 */}
        <div className="question-block">
          <h3>What is your current experience level?</h3>

          <div className="slider-wrapper">
            <input
              type="range"
              min="0"
              max="3"
              step="1"
              value={level}
              onChange={(e) => setLevel(Number(e.target.value))}
              className="level-slider"
            />

            <div className="slider-labels">
              {levels.map((l, i) => (
                <span key={l} className={i === level ? "active" : ""}>
                  {l}
                </span>
              ))}
            </div>
          </div>
        </div>

        <button
          className="continue-btn"
          disabled={!role || !org}
          onClick={handleContinue}
        >
          Continue →
        </button>
      </div>
    </div>
  );
};

export default QuizIntro;