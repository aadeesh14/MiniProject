import React from "react";
import { useNavigate } from "react-router-dom";
import "../pages/Temp.css";

const About = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("isLoggedIn");
    navigate("/signin");
  };

  return (
    <div className="dashboard-container">

      {/* BACKGROUND ORBS */}
      <div className="bg-orb orb1"></div>
      <div className="bg-orb orb2"></div>
      <div className="bg-orb orb3"></div>

      {/* HEADER */}
      <div className="dashboard-header">
        <h1>
          Hello <span className="highlight">{user?.name || "User"}</span>
        </h1>

        <div className="nav-buttons">
          <button onClick={() => navigate("/dashboard")}>Home</button>
          <button onClick={() => navigate("/learn")}>Learn</button>
          <button onClick={() => navigate("/jobs")}>Jobs</button>
          <button className="active">About</button>
        </div>
      </div>

      {/* HERO SECTION */}
      <div className="about-hero">
        <h1>About SkillsBridge</h1>
        <p>
          SkillsBridge is built to help students and developers discover the
          right path based on their skills and goals. Instead of random
          learning, we focus on structured growth and real-world alignment.
        </p>
      </div>

      {/* DEVELOPERS */}
      <div className="section">
        <h2 className="section-title">Meet The Team</h2>

        <div className="card-container">

          <div className="card">
            <div className="avatar">A</div>
            <h3>Aadeesh Jain</h3>
            <p className="role">Software Developer</p>
            <p className="desc">
              Focused on frontend development and UI/UX, Aadeesh built the core
              user experience of SkillsBridge, ensuring it feels smooth,
              modern, and intuitive.
            </p>
            <span className="email">aadeeshjain51@gmail.com</span>
          </div>

          <div className="card">
            <div className="avatar">A</div>
            <h3>Aalok Shrivastav</h3>
            <p className="role">Software Developer</p>
            <p className="desc">
              Worked on system logic and implementation flow, ensuring seamless
              data handling, navigation, and overall functionality of the
              platform.
            </p>
            <span className="email">alokshri571@gmail.com</span>
          </div>

          <div className="card">
            <div className="avatar">A</div>
            <h3>Aashu Chaturvedi</h3>
            <p className="role">Project Manager</p>
            <p className="desc">
              Led the project planning and execution, managing timelines and
              ensuring the team stayed aligned with the vision of building a
              meaningful product.
            </p>
            <span className="email">aashuchaturvedi73@gmail.com</span>
          </div>

        </div>
      </div>

      {/* TEAM THOUGHTS */}
      <div className="section">
        <h2 className="section-title">What Our Team Says</h2>

        <div className="card-container">

          <div className="card">
            <p>
              SkillsBridge was built to solve a problem we personally faced —
              confusion in learning. We wanted to create something that gives
              clarity and direction instead of overwhelming choices.
            </p>
            <h4>Aadeesh Jain</h4>
            <span>Software Developer</span>
          </div>

          <div className="card">
            <p>
              Today, resources are everywhere, but guidance is missing. This
              platform focuses on structured learning and helping users make
              smarter decisions in their journey.
            </p>
            <h4>Aalok Shrivastav</h4>
            <span>Software Developer</span>
          </div>

          <div className="card">
            <p>
              This project reflects teamwork, planning, and execution. It shows
              how a simple idea can evolve into a product when worked on with
              consistency and collaboration.
            </p>
            <h4>Aashu Chaturvedi</h4>
            <span>Project Manager</span>
          </div>

        </div>
      </div>

      {/* LOGOUT */}
      <div style={{ marginTop: "50px", textAlign: "center" }}>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

    </div>
  );
};

export default About;