import { useEffect, useState } from "react";

const fallbackJobs = {
  dsa: [
    {
      id: 1,
      title: "Software Engineer Intern",
      company: "Infosys",
      location: "Bangalore, India",
      type: "Internship",
      apply:
        "https://www.infosys.com/careers/",
    },

    {
      id: 2,
      title: "Backend Developer Intern",
      company: "TCS",
      location: "Pune, India",
      type: "Internship",
      apply:
        "https://www.tcs.com/careers",
    },

    {
      id: 3,
      title: "Problem Solving Mentor",
      company: "Scaler",
      location: "Remote India",
      type: "Part Time",
      apply:
        "https://www.scaler.com/careers/",
    },

    {
      id: 4,
      title: "SDE Intern",
      company: "Wipro",
      location: "Hyderabad, India",
      type: "Internship",
      apply:
        "https://careers.wipro.com/",
    },

    {
      id: 5,
      title: "Competitive Programming Intern",
      company: "Coding Ninjas",
      location: "Remote India",
      type: "Internship",
      apply:
        "https://www.codingninjas.com/careers",
    },

    {
      id: 6,
      title: "Junior Software Developer",
      company: "HCL",
      location: "Noida, India",
      type: "Full Time",
      apply:
        "https://www.hcltech.com/careers",
    },
  ],

  "web-development": [
    {
      id: 7,
      title: "Frontend Developer Intern",
      company: "Zomato",
      location: "Gurgaon, India",
      type: "Internship",
      apply:
        "https://www.zomato.com/careers",
    },

    {
      id: 8,
      title: "React Developer",
      company: "Paytm",
      location: "Noida, India",
      type: "Full Time",
      apply:
        "https://paytm.com/careers",
    },

    {
      id: 9,
      title: "UI Developer Intern",
      company: "Swiggy",
      location: "Bangalore, India",
      type: "Internship",
      apply:
        "https://careers.swiggy.com/",
    },

    {
      id: 10,
      title: "Full Stack Developer",
      company: "Razorpay",
      location: "Bangalore, India",
      type: "Full Time",
      apply:
        "https://razorpay.com/jobs/",
    },

    {
      id: 11,
      title: "JavaScript Developer",
      company: "CRED",
      location: "Remote India",
      type: "Full Time",
      apply:
        "https://careers.cred.club/",
    },

    {
      id: 12,
      title: "Web Developer Intern",
      company: "Meesho",
      location: "Bangalore, India",
      type: "Internship",
      apply:
        "https://careers.meesho.com/",
    },
  ],

  "data-science": [
    {
      id: 13,
      title: "Data Science Intern",
      company: "Fractal Analytics",
      location: "Mumbai, India",
      type: "Internship",
      apply:
        "https://fractal.ai/careers/",
    },

    {
      id: 14,
      title: "Data Analyst Intern",
      company: "MuSigma",
      location: "Bangalore, India",
      type: "Internship",
      apply:
        "https://www.mu-sigma.com/careers/",
    },

    {
      id: 15,
      title: "Business Intelligence Analyst",
      company: "Deloitte",
      location: "Hyderabad, India",
      type: "Full Time",
      apply:
        "https://www2.deloitte.com/",
    },

    {
      id: 16,
      title: "Junior Data Scientist",
      company: "Accenture",
      location: "Pune, India",
      type: "Full Time",
      apply:
        "https://www.accenture.com/in-en/careers",
    },
  ],

  "ai-ml": [
    {
      id: 17,
      title: "Machine Learning Intern",
      company: "Wipro",
      location: "Hyderabad, India",
      type: "Internship",
      apply:
        "https://careers.wipro.com/",
    },

    {
      id: 18,
      title: "AI Research Intern",
      company: "NVIDIA",
      location: "Bangalore, India",
      type: "Internship",
      apply:
        "https://www.nvidia.com/en-in/about-nvidia/careers/",
    },

    {
      id: 19,
      title: "Deep Learning Engineer",
      company: "Tata Elxsi",
      location: "Bangalore, India",
      type: "Full Time",
      apply:
        "https://www.tataelxsi.com/careers",
    },

    {
      id: 20,
      title: "Computer Vision Intern",
      company: "Bosch",
      location: "Pune, India",
      type: "Internship",
      apply:
        "https://www.bosch.in/careers/",
    },
  ],

  cybersecurity: [
    {
      id: 21,
      title:
        "Cybersecurity Analyst Intern",

      company: "HCL",

      location: "Chennai, India",

      type: "Internship",

      apply:
        "https://www.hcltech.com/careers",
    },

    {
      id: 22,
      title: "SOC Analyst",

      company: "TCS",

      location: "Mumbai, India",

      type: "Full Time",

      apply:
        "https://www.tcs.com/careers",
    },

    {
      id: 23,
      title: "Security Research Intern",

      company: "Quick Heal",

      location: "Pune, India",

      type: "Internship",

      apply:
        "https://www.quickheal.com/jobs",
    },

    {
      id: 24,
      title: "Ethical Hacker Intern",

      company: "KPMG",

      location: "Gurgaon, India",

      type: "Internship",

      apply:
        "https://kpmg.com/in/en/home/careers.html",
    },
  ],
};

const JobSection = ({ skill }) => {
  const [jobs, setJobs] = useState([]);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const API_KEY =
    import.meta.env.VITE_RAPIDAPI_KEY;

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);

      setError("");

      try {
        // =============================
        // Fallback jobs
        // =============================

        const fallback =
          fallbackJobs[skill] || [];

        // =============================
        // Skill Mapping
        // =============================

        const skillQueries = {
          dsa:
            "software engineer intern jobs in India",

          "web-development":
            "frontend developer intern jobs in India",

          "data-science":
            "data science intern jobs in India",

          "ai-ml":
            "machine learning intern jobs in India",

          cybersecurity:
            "cybersecurity analyst intern jobs in India",
        };

        const query =
          skillQueries[skill] ||
          "software developer intern India";

        // =============================
        // No API Key
        // =============================

        if (!API_KEY) {
          setJobs(fallback);

          setError(
            "Showing curated opportunities."
          );

          return;
        }

        // =============================
        // API Request
        // =============================

        const response = await fetch(
          `https://jsearch.p.rapidapi.com/search?query=${encodeURIComponent(
            query
          )}&num_pages=1`,
          {
            method: "GET",

            headers: {
              "X-RapidAPI-Key":
                API_KEY,

              "X-RapidAPI-Host":
                "jsearch.p.rapidapi.com",
            },
          }
        );

        if (!response.ok) {
          throw new Error(
            "API request failed"
          );
        }

        const data =
          await response.json();

        // =============================
        // Filtering
        // =============================

        const blockedKeywords = [
          "senior",
          "staff",
          "lead",
          "manager",
          "principal",
          "architect",
          "director",
        ];

        const indiaKeywords = [
          "india",
          "bangalore",
          "bengaluru",
          "hyderabad",
          "pune",
          "gurgaon",
          "noida",
          "mumbai",
          "delhi",
          "remote",
        ];

        const filteredJobs =
          data?.data
            ?.filter((job) => {
              const title =
                job.job_title?.toLowerCase() ||
                "";

              const location = `${job.job_city || ""} ${job.job_country || ""}`
                .toLowerCase();

              const isSenior =
                blockedKeywords.some(
                  (word) =>
                    title.includes(word)
                );

              const isIndiaJob =
                indiaKeywords.some(
                  (place) =>
                    location.includes(
                      place
                    )
                );

              return (
                !isSenior &&
                isIndiaJob
              );
            })

            .slice(0, 12)

            .map((job) => ({
              id: job.job_id,

              title: job.job_title,

              company:
                job.employer_name,

              location:
                job.job_city ||
                job.job_country ||
                "Remote India",

              type:
                job.job_employment_type ||
                "Not Specified",

              apply:
                job.job_apply_link,
            })) || [];

        // =============================
        // Final Jobs
        // =============================

        if (filteredJobs.length > 0) {
          setJobs(filteredJobs);
        } else {
          setJobs(fallback);

          setError(
            "Showing curated opportunities."
          );
        }
      } catch (err) {
        console.error(err);

        setJobs(
          fallbackJobs[skill] || []
        );

        setError(
          "Showing curated opportunities."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [skill, API_KEY]);

  return (
    <div className="question-block">

      <h3>
        Recommended Opportunities
      </h3>

      <div className="options-grid topics-grid">

        {/* Loading */}

        {loading && (
          <div className="option-card stat-card">

            <p>
              Loading opportunities...
            </p>

          </div>
        )}

        {/* Error */}

        {!loading && error && (
          <div className="option-card stat-card">

            <p>{error}</p>

          </div>
        )}

        {/* Jobs */}

        {!loading &&
          jobs.map((job) => (
            <div
              key={job.id}
              className="option-card stat-card job-card"
            >

              <div className="job-top">

                <div>

                  <h3 className="job-title">
                    {job.title}
                  </h3>

                  <p className="company-name">
                    {job.company}
                  </p>

                </div>

                <span className="job-type">
                  {job.type}
                </span>

              </div>

              <div className="job-info">

                <p>
                  📍 {job.location}
                </p>

                <p>
                  🎯 Recommended
                  based on your
                  selected skill
                </p>

              </div>

              <a
                href={job.apply}
                target="_blank"
                rel="noopener noreferrer"
                className="apply-btn"
              >
                Apply Now →
              </a>

            </div>
          ))}

        {/* No Jobs */}

        {!loading &&
          jobs.length === 0 && (
            <div className="option-card stat-card">

              <p>
                No opportunities
                found right now.
              </p>

            </div>
          )}

      </div>

    </div>
  );
};

export default JobSection;
