import {
useParams,
useNavigate,
} from "react-router-dom";

import {
useState,
} from "react";

import "./QuizIntro.css";

import {
skillTopics,
} from "../Data/skillTopics";

const SkillOnboarding = () => {

const { skill } =
useParams();

const navigate =
useNavigate();

// =================================
// STATES
// =================================

const [
experience,
setExperience,
] = useState("");

const [
selectedTopics,
setSelectedTopics,
] = useState([]);

const [
loading,
setLoading,
] = useState(false);

// =================================
// EXPERIENCE OPTIONS
// =================================

const experienceOptions = [
"Beginner",
"Intermediate",
"Advanced",
];

// =================================
// SKILL DATA
// =================================

const skillData =
skillTopics[skill] || {};

const topics =
skillData.topics || [];

// =================================
// TOGGLE TOPICS
// =================================

const toggleTopic = (
topic
) => {

setSelectedTopics(
  (prev) =>

    prev.includes(topic)

      ? prev.filter(
          (t) =>
            t !== topic
        )

      : [...prev, topic]
);


};

// =================================
// COMPLETION %
// =================================

const calculateCompletion =
() => {


  return Math.min(

    Math.floor(

      (
        selectedTopics.length /

        Math.max(
          topics.length,
          1
        )

      ) * 100
    ),

    100
  );
};


// =================================
// HANDLE FINISH
// =================================

const handleFinish =
async () => {
  if (
    !experience ||
    selectedTopics.length === 0
  ) {

    alert(
      "Please complete all fields"
    );

    return;
  }

  setLoading(true);

  // =============================
  // CURRENT USER
  // =============================

  const currentUser =
    JSON.parse(
      localStorage.getItem(
        "currentUser"
      )
    );

  // =============================
  // FINAL DATA
  // =============================

  const finalData = {

    name:
      currentUser?.name ||
      "Unknown User",

    email:
      currentUser?.email ||
      "No Email",

    skill,

    experience,

    // =============================
    // FIXED
    // =============================

    topics:
      selectedTopics,

    completionPercentage:
      calculateCompletion(),
  };

  try {

    // =========================
    // SAVE TO BACKEND
    // =========================

    const response =
      await fetch(

        "http://localhost:5000/api/quiz/save-result",

        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(
            finalData
          ),
        }
      );

    const data =
      await response.json();

    console.log(
      "Saved Successfully:",
      data
    );

    // =========================
    // SAVE LOCAL STORAGE
    // =========================

    localStorage.setItem(
      "onboardingData",

      JSON.stringify(
        finalData
      )
    );

    // =========================
    // SUCCESS
    // =========================

    alert(
      "Roadmap Generated Successfully"
    );

    navigate(
      "/dashboard"
    );

  } catch (error) {

    console.log(
      "Backend Error:",
      error
    );

    alert(
      "Something went wrong"
    );

  } finally {

    setLoading(false);
  }
};


return (

<div className="quiz-container">

  <div className="quiz-inner">

    {/* HEADER */}

    <div className="quiz-header">

      <div className="quiz-badge">
        Final Step
      </div>

      <h1 className="quiz-title">

        {skill
          ?.replace("-", " ")
          .toUpperCase()}{" "}

        <span className="quiz-accent">

          Deep Dive

        </span>

      </h1>

      <p className="quiz-subtext">

        Help us understand your
        current preparation level.

      </p>

    </div>

    {/* EXPERIENCE */}

    <div className="question-block">

      <h3>
        Experience Level
      </h3>

      <div className="options-grid">

        {experienceOptions.map(
          (option) => (

            <button
              key={option}

              className={`option-card ${
                experience === option
                  ? "active"
                  : ""
              }`}

              onClick={() =>
                setExperience(
                  option
                )
              }
            >

              {option}

            </button>
          )
        )}

      </div>

    </div>

    {/* TOPICS */}

    <div className="question-block">

      <h3>
        Select Completed Topics
      </h3>

      <div className="options-grid topics-grid">

        {topics.map(
          (topic) => (

            <button
              key={topic}

              className={`option-card ${
                selectedTopics.includes(
                  topic
                )
                  ? "active"
                  : ""
              }`}

              onClick={() =>
                toggleTopic(
                  topic
                )
              }
            >

              {topic}

            </button>
          )
        )}

      </div>

    </div>

    {/* BUTTON */}

    <button
      className="continue-btn"

      onClick={
        handleFinish
      }

      disabled={loading}
    >

      {loading
        ? "Generating..."
        : "Generate Roadmap →"}

    </button>

  </div>

</div>


);
};

export default SkillOnboarding;
