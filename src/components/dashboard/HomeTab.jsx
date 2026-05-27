
// ===============================
// HomeTab.jsx
// ===============================

import {
  skillTopics,
} from "../../Data/skillTopics";

const HomeTab = ({
  skillName,
  completionPercentage,
  experience,
  selectedTopics,
}) => {

  // =================================
  // GET CURRENT SKILL
  // =================================

  const onboardingData =
    JSON.parse(
      localStorage.getItem(
        "onboardingData"
      )
    ) || {};

  const currentSkill =
    onboardingData.skill;

  // =================================
  // ALL TOPICS
  // =================================

  const allTopics =
    skillTopics[currentSkill]
      ?.topics || [];

  // =================================
  // INCOMPLETE TOPICS
  // =================================

  const recommendedTopics =
    allTopics.filter(
      (topic) =>
        !selectedTopics.includes(
          topic
        )
    );

  // =================================
  // NEXT TOPIC
  // =================================

  const nextTopic =
    recommendedTopics[0] ||
    "All Topics Completed 🎉";

  return (
    <>

      {/* Top Stats */}

      <div className="options-grid">

        <div className="option-card stat-card">

          <h3>
            Selected Skill
          </h3>

          <p className="stat-value big-skill">
            {skillName}
          </p>

        </div>

        <div className="option-card stat-card">

          <h3>
            Completion Percentage
          </h3>

          <p className="stat-value big">
            {completionPercentage}%
          </p>

          <div className="progress-wrapper">

            <div
              className="dashboard-progress-fill"

              style={{
                width:
                  `${completionPercentage}%`,
              }}
            />

          </div>

        </div>

        <div className="option-card stat-card">

          <h3>
            Experience Level
          </h3>

          <p className="stat-value">
            {experience}
          </p>

        </div>

      </div>

      {/* Analytics */}

      <div className="analytics-grid">

        <div className="analytics-card streak-card">

          <div className="analytics-icon">
            🔥
          </div>

          <div>

            <h3>
              Learning Streak
            </h3>

            <p className="analytics-big">
              12 Days
            </p>

          </div>

        </div>

        <div className="analytics-card">

          <h3>
            Daily Goal
          </h3>

          <p className="analytics-big">
            3 / 5 Topics
          </p>

          <div className="progress-wrapper">

            <div
              className="dashboard-progress-fill"

              style={{
                width: "60%",
              }}
            />

          </div>

        </div>

        {/* DYNAMIC RECOMMENDATION */}

        <div className="analytics-card">

          <h3>
            Recommended Next
          </h3>

          <p className="analytics-big small">

            {nextTopic}

          </p>

      
<button
  className="quick-btn"

  onClick={() => {

    const searchQuery =
      `${skillName} ${nextTopic} tutorial`;

    const searchURL =
      `https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`;

    window.open(
      searchURL,
      "_blank"
    );
  }}
>

  Continue Learning →

</button>



        </div>

      </div>

      {/* COMPLETED TOPICS */}

      <div className="question-block">

        <h3>
          Completed Topics
        </h3>

        <div className="options-grid topics-grid">

          {selectedTopics.map(
            (topic, index) => (

              <div
                key={index}
                className="topic-pill"
              >

                {topic}

              </div>
            )
          )}

        </div>

      </div>

      {/* SKILL INSIGHTS */}

      <div className="question-block">

        <h3>
          Skill Insights
        </h3>

        <div className="insights-grid">

          {/* COMPLETED */}

          <div className="insight-card">

            <h4>
              Strong Areas
            </h4>

            <ul>

              {selectedTopics
                .slice(0, 3)
                .map((topic) => (

                  <li key={topic}>
                    ✅ {topic}
                  </li>
                ))}

            </ul>

          </div>

          {/* INCOMPLETE */}

          <div className="insight-card warning">

            <h4>
              Needs Improvement
            </h4>

            <ul>

              {recommendedTopics
                .slice(0, 3)
                .map((topic) => (

                  <li key={topic}>
                    ⚠ {topic}
                  </li>
                ))}

            </ul>

          </div>

        </div>

      </div>

      {/* BADGES */}

      <div className="question-block">

        <h3>
          Achievement Badges
        </h3>

        <div className="badges-grid">

          <div className="badge-card">
            🏆 Problem Solver
          </div>

          <div className="badge-card">
            ⚡ Fast Learner
          </div>

          <div className="badge-card">
            🔥 Consistency Master
          </div>

          <div className="badge-card">
            🚀 Rising Developer
          </div>

        </div>

      </div>

    </>
  );
};

export default HomeTab;
