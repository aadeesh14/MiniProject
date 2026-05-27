import { useState } from "react";

import { useNavigate } from "react-router-dom";

import "../pages/Temp.css";

import HomeTab from "../components/dashboard/HomeTab";
import LearnTab from "../components/dashboard/LearnTab";
import AboutTab from "../components/dashboard/AboutTab";
import JobSection from "../components/JobSection";

import { skillTopics }
from "../Data/skillTopics";

const Dashboard = () => {

  const navigate =
    useNavigate();

  const [
    activeTab,
    setActiveTab,
  ] = useState("home");

  // =================================
  // USER
  // =================================

  const user =
    JSON.parse(
      localStorage.getItem(
        "currentUser"
      )
    ) || {};

  // =================================
  // ONBOARDING DATA
  // =================================

  const onboardingData =
    JSON.parse(
      localStorage.getItem(
        "onboardingData"
      )
    ) || {};

  // =================================
  // SKILL
  // =================================

  const skill =
    onboardingData.skill ||
    "dsa";

  const skillNameMap = {

    dsa:
      "Data Structures & Algorithms",

    "web-development":
      "Web Development",

    "data-science":
      "Data Science",

    "ai-ml":
      "Artificial Intelligence & Machine Learning",

    cybersecurity:
      "Cybersecurity",
  };

  const skillName =
    skillNameMap[skill] || skill;

  // =================================
  // USER SELECTED TOPICS
  // =================================

  const selectedTopics =
    onboardingData.topics || [];

  // =================================
  // ALL TOPICS OF SKILL
  // =================================

  const allTopics =
    skillTopics[skill]?.topics || [];

  // =================================
  // RECOMMENDED TOPICS
  // (Incomplete Topics)
  // =================================

  const recommendedTopics =
    allTopics.filter(

      (topic) =>

        !selectedTopics.includes(
          topic
        )
    );

  // =================================
  // EXPERIENCE
  // =================================

  const experience =
    onboardingData.experience ||
    "Beginner";

  // =================================
  // COMPLETION
  // =================================

  const completionPercentage =
    onboardingData.completionPercentage ||
    0;

  // =================================
  // LOGOUT
  // =================================

  const handleLogout = () => {

    localStorage.removeItem(
      "currentUser"
    );

    localStorage.removeItem(
      "onboardingData"
    );

    localStorage.removeItem(
      "isLoggedIn"
    );

    navigate("/signin");
  };

  return (

    <div className="quiz-container">

      {/* BACKGROUND ORBS */}

      <div className="bg-orb orb1" />
      <div className="bg-orb orb2" />
      <div className="bg-orb orb3" />

      <div className="dashboard-inner">

        {/* HEADER */}

        <div className="dashboard-header">

          <h1 className="dashboard-greeting">

            <span className="hello-text">

              Hello

            </span>{" "}

            <span className="user-name">

              {user.name || "User"}

            </span>

          </h1>

          {/* TABS */}

          <div className="dashboard-tabs">

            <button
              className={`tab ${
                activeTab === "home"
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setActiveTab("home")
              }
            >

              Home

            </button>

            <button
              className={`tab ${
                activeTab === "learn"
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setActiveTab("learn")
              }
            >

              Learn

            </button>

            <button
              className={`tab ${
                activeTab === "jobs"
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setActiveTab("jobs")
              }
            >

              Jobs

            </button>

            <button
              className={`tab ${
                activeTab === "about"
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setActiveTab("about")
              }
            >

              About

            </button>

          </div>

        </div>

        {/* HOME */}

        {activeTab === "home" && (

          <HomeTab

            skillName={
              skillName
            }

            completionPercentage={
              completionPercentage
            }

            experience={
              experience
            }

            selectedTopics={
              selectedTopics
            }

            recommendedTopics={
              recommendedTopics
            }
          />
        )}

        {/* LEARN */}

        {activeTab === "learn" && (

          <LearnTab
            skill={skill}
          />
        )}

        {/* JOBS */}

        {activeTab === "jobs" && (

          <JobSection
            skill={skill}
          />
        )}

        {/* ABOUT */}

        {activeTab === "about" && (

          <AboutTab
            handleLogout={
              handleLogout
            }
          />
        )}

      </div>

    </div>
  );
};

export default Dashboard;

