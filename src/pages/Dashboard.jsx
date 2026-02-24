import { useLocation } from "react-router-dom";
import "./Temp.css";

const Dashboard = () => {
  const location = useLocation();
  const data = location.state || {};

  const {
    skill,
    completionPercentage = 0,
    experience,
    completedTopics = [],
  } = data;

  return (
    <div className="quiz-container">
      <div className="dashboard-inner">
        <h1 className="quiz-title">
          Your <span className="quiz-accent">Dashboard</span>
        </h1>

        {/* ===== Top Cards ===== */}
        <div className="options-grid dashboard-cards">

          {/* Skill */}
          <div className="option-card stat-card">
            <h3>Selected Skill</h3>
            <p className="stat-value">{skill?.toUpperCase()}</p>
          </div>

          {/* Completion */}
          <div className="option-card stat-card">
            <h3>Completion Percentage</h3>

            <p className="stat-value big">
              {completionPercentage}%
            </p>

            <div className="progress-wrapper">
              <div
                className="progress-bar"
                style={{
                  width: `${completionPercentage}%`,
                  background:
                    completionPercentage >= 75
                      ? "linear-gradient(90deg,#10b981,#059669)"
                      : completionPercentage >= 40
                      ? "linear-gradient(90deg,#facc15,#eab308)"
                      : "linear-gradient(90deg,#ef4444,#dc2626)",
                }}
              />
            </div>
          </div>

          {/* Experience */}
          <div className="option-card stat-card">
            <h3>Experience Level</h3>
            <p className="stat-value">{experience}</p>
          </div>
        </div>

        {/* ===== Topics ===== */}
        <div className="question-block">
          <h3>Completed Topics</h3>

          <div className="options-grid topics-grid">
            {completedTopics.map((topic) => (
              <div key={topic} className="topic-pill">
                {topic}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;