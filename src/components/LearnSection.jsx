import { learningResources } from "../Data/learningResources";

const LearnSection = ({
  skill,
  completedTopics = [],
}) => {

  // =================================
  // GET RESOURCES
  // =================================

  const resources =
    learningResources[skill] || [];

  // =================================
  // FILTER COMPLETED
  // =================================

  const recommendedTopics =
    resources.filter(
      (topic) =>
        !completedTopics.includes(
          topic.title
        )
    );

  return (
    <div className="learn-section">

      <h2>
        Recommended Learning
      </h2>

      <p className="duration-text">
        Curated resources based on
        your selected skill and
        progress.
      </p>

      <div className="learn-grid">

        {recommendedTopics.length >
        0 ? (
          recommendedTopics.map(
            (topic, index) => (
              <div
                key={index}
                className="learn-card"
              >

                <div className="learn-top">

                  <h3>
                    {topic.title}
                  </h3>

                  <span className="difficulty-badge">

                    {topic.level ||
                      "Beginner"}

                  </span>

                </div>

                <p className="duration-text">

                  {topic.description}

                </p>

                <div className="resource-buttons">

                  <a
                    href={
                      topic.youtube?.link
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="learn-btn"
                  >
                    Video
                  </a>

                  <a
                    href={
                      topic.docs
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="learn-btn secondary"
                  >
                    Docs
                  </a>

                  <a
                    href={
                      topic.practice
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="learn-btn practice"
                  >
                    Practice
                  </a>

                </div>

              </div>
            )
          )
        ) : (
          <p>
            🎉 All topics completed
          </p>
        )}

      </div>

    </div>
  );
};

export default LearnSection;
