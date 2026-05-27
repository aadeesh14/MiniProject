import LearnSection from "../LearnSection";

const LearnTab = ({
  skill,
  completedTopics,
}) => {
  return (
    <div className="learn-section">

      <LearnSection
        skill={skill}
        completedTopics={
          completedTopics
        }
      />

    </div>
  );
};

export default LearnTab;

