
// ===============================
// AboutTab.jsx
// ===============================

const AboutTab = ({ handleLogout }) => {
  return (
    <div className="about-section">

      <h2>
        About Developers
      </h2>

      <div className="options-grid">

        <div className="option-card">

          <h3>
            Aadeesh Jain
          </h3>

          <p>
            Software Developer
          </p>

          <p>
            aadeeshjain51@gmail.com
          </p>

        </div>

        <div className="option-card">

          <h3>
            Aalok Shrivastav
          </h3>

          <p>
            Software Developer
          </p>

          <p>
            alokshri571@gmail.com
          </p>

        </div>

        <div className="option-card">

          <h3>
            Aashu Chaturvedi
          </h3>

          <p>
            Project Manager
          </p>

          <p>
            aashuchaturvedi73@gmail.com
          </p>

        </div>

      </div>

      <div className="question-block">

        <h3>
          What Our Team Says
        </h3>

        <div className="options-grid">

          <div className="option-card">

            <p>
              Built this platform to help
              students avoid confusion
              and follow a clear roadmap.
            </p>

            <h4>
              Aadeesh Jain
            </h4>

          </div>

          <div className="option-card">

            <p>
              Focused on building a clean
              UI and smooth user
              experience.
            </p>

            <h4>
              Aalok Shrivastav
            </h4>

          </div>

          <div className="option-card">

            <p>
              Managed the project flow
              and ensured proper
              coordination across the
              team.
            </p>

            <h4>
              Aashu Chaturvedi
            </h4>

          </div>

        </div>

      </div>

      <div className="logout-wrapper">

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </div>
  );
};

export default AboutTab;
