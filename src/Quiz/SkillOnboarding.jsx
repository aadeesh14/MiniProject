import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./QuizIntro.css";
import { skillTopics } from "../Data/skillTopics";

const SkillOnboarding = () => {
  const { skill } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const previousData = location.state || {};

  const [experience, setExperience] = useState("");
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [specialization, setSpecialization] = useState("");

  const experienceOptions = [
    "Just Started",
    "1-3 months",
    "6+ months",
    "1+ year",
  ];

  const skillData = skillTopics[skill] || {};

  const toggleTopic = (topic) => {
    setSelectedTopics((prev) =>
      prev.includes(topic)
        ? prev.filter((t) => t !== topic)
        : [...prev, topic]
    );
  };

  // 🔥 completion calculation (kept your logic, just cleaned)
  const calculateCompletion = () => {
    const experienceScoreMap = {
      "Just Started": 0.1,
      "1-3 months": 0.4,
      "6+ months": 0.7,
      "1+ year": 1,
    };

    const experienceScore = experienceScoreMap[experience] || 0;

    const totalItems =
      skill === "web-development"
        ? skillData.technologies?.length || 0
        : skillData.topics?.length || 0;

    const topicCompletionScore =
      totalItems > 0 ? selectedTopics.length / totalItems : 0;

    const finalScore =
      experienceScore * 0.3 + topicCompletionScore * 0.7;

    return Math.min(100, Math.round(finalScore * 100));
  };

  const handleFinish = () => {
    if (!experience || selectedTopics.length === 0) return;

    const completionPercentage = calculateCompletion();

    const finalData = {
      ...previousData,
      skill,
      experience,
      specialization:
        skill === "web-development" ? specialization : null,
      completedTopics: selectedTopics,
      completionPercentage,
    };

    navigate("/dashboard", { state: finalData });
  };

  return (
    <div className="quiz-container">
      <div className="quiz-inner">
        {/* progress */}
        <div className="progress-bar">
          <div className="progress-fill step-3" />
        </div>

        {/* header */}
        <div className="quiz-header">
          <div className="quiz-badge">Final Step</div>

          <h1 className="quiz-title">
            {skill?.toUpperCase()}{" "}
            <span className="quiz-accent">Deep Dive</span>
          </h1>

          <p className="quiz-subtext">
            Help us understand your current preparation level.
          </p>
        </div>

        {/* Experience */}
        <div className="question-block">
          <h3>
            Since when are you practicing {skill?.toUpperCase()}?
          </h3>
          <div className="options-grid">
            {experienceOptions.map((opt) => (
              <button
                key={opt}
                className={`option-card ${
                  experience === opt ? "active" : ""
                }`}
                onClick={() => setExperience(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Web specialization */}
        {skill === "web-development" && (
          <div className="question-block">
            <h3>What area do you focus on?</h3>
            <div className="options-grid">
              {skillData.specialization?.map((opt) => (
                <button
                  key={opt}
                  className={`option-card ${
                    specialization === opt ? "active" : ""
                  }`}
                  onClick={() => setSpecialization(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Topics */}
        <div className="question-block">
          <h3>
            {skill === "web-development"
              ? "Which technologies do you know?"
              : "Which topics have you completed?"}
          </h3>

          <div className="options-grid">
            {(skill === "web-development"
              ? skillData.technologies
              : skillData.topics
            )?.map((item) => (
              <button
                key={item}
                className={`option-card ${
                  selectedTopics.includes(item) ? "active" : ""
                }`}
                onClick={() => toggleTopic(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <button
          className="continue-btn"
          disabled={
            !experience ||
            selectedTopics.length === 0 ||
            (skill === "web-development" && !specialization)
          }
          onClick={handleFinish}
        >
          Generate Roadmap →
        </button>
      </div>
    </div>
  );
};

export default SkillOnboarding;