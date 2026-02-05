import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./QuizIntro.css";

const QuizIntro2 = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // data coming from QuizIntro (page 1)
  const { role, org, level } = location.state || {};

  const [answers, setAnswers] = useState({
    strength: "",
    confidence: 0,
    time: 0,
  });

  const confidenceLevels = ["Basic", "Fair", "Confident", "Strong"];
  const timeLevels = ["<1 hrs", "2 hrs", "3 hrs", "4+ hrs"];

  const update = (key, value) => {
    setAnswers({ ...answers, [key]: value });
  };

  const Question = ({ title, options, value, keyName }) => (
    <div className="question-block">
      <h3>{title}</h3>
      <div className="options-grid">
        {options.map((opt) => (
          <button
            key={opt}
            className={`option-card ${value === opt ? "active" : ""}`}
            onClick={() => update(keyName, opt)}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );

  const handleFinish = () => {
    const finalData = {
      role,
      org,
      level,
      ...answers,
    };

    console.log("FINAL QUIZ DATA:", finalData);

    // later you can navigate to result/dashboard page
    // navigate("/results", { state: finalData });
  };

  return (
    <div className="quiz-container">
      <h1 className="quiz-title quizstyle">Almost There</h1>

      {/* Q4 */}
      <Question
        title="Which skill are you most confident in?"
        options={["DSA", "Web Development", "Data Science", "AI / ML"]}
        value={answers.strength}
        keyName="strength"
      />

      {/* Q5 */}
      <div className="question-block">
        <h3>How confident are you in your selected skill?</h3>

        <div className="slider-wrapper">
          <input
            type="range"
            min="0"
            max="3"
            step="1"
            value={answers.confidence}
            onChange={(e) =>
              update("confidence", Number(e.target.value))
            }
            className="level-slider"
          />

          <div className="slider-labels">
            {confidenceLevels.map((l, i) => (
              <span
                key={l}
                className={i === answers.confidence ? "active" : ""}
              >
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Q6 */}
      <div className="question-block">
        <h3>How much time can you dedicate daily?</h3>

        <div className="slider-wrapper">
          <input
            type="range"
            min="0"
            max="3"
            step="1"
            value={answers.time}
            onChange={(e) =>
              update("time", Number(e.target.value))
            }
            className="level-slider"
          />

          <div className="slider-labels">
            {timeLevels.map((l, i) => (
              <span
                key={l}
                className={i === answers.time ? "active" : ""}
              >
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>

      <button
        className="continue-btn"
        disabled={!answers.strength}
        onClick={handleFinish}
      >
        Finish →
      </button>
    </div>
  );
};

export default QuizIntro2;
