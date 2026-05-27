# SkillsBridge

## Project Overview

SkillsBridge is a personalized learning and skill development platform designed to help users track their learning journey, identify weak areas, and access curated learning resources based on their selected domain and progress.

The platform provides dynamic recommendations, progress analytics, authentication, onboarding quizzes, and personalized dashboards for users.


# Features Implemented

## Authentication System

* Firebase Authentication
* User Signup
* User Signin
* Forgot Password via Email
* Logout Functionality

## Personalized Skill Onboarding

* Skill Selection
* Experience Level Selection
* Topic Selection
* Completion Percentage Tracking

## Dynamic Dashboard

* Learning Progress Analytics
* Recommended Topics
* Strong Areas
* Needs Improvement Section
* Achievement Badges
* Daily Goal Tracking

## Learning Recommendation System

* Dynamic topic recommendations
* Curated learning resources
* Video, Documentation, and Practice links
* Continue Learning functionality

## Backend Integration

* Express.js REST APIs
* MongoDB Atlas Database
* Quiz/User Progress Storage
* API-based Data Handling

## Responsive UI/UX

* Modern dark-themed UI
* Responsive design
* Smooth animations
* Professional dashboard interface

---

# Technology Stack

## Frontend

* React.js
* React Router DOM
* CSS3
* LocalStorage

## Backend

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose

## Authentication

* Firebase Authentication

## Tools & Platforms

* GitHub
* VS Code
* Vite

---

# Project Structure

```bash
SkillsBridge/
│
├── Backend/
│   ├── models/
│   ├── routes/
│   ├── server.js
│
├── public/
├── src/
│   ├── Authentication/
│   ├── components/
│   ├── Data/
│   ├── pages/
│   ├── Quiz/
│
├── package.json
├── vite.config.js
├── README.md
```

# Installation & Execution Steps

## Frontend Setup

```bash
npm install
npm run dev
```

## Backend Setup

```bash
cd Backend
npm install
node server.js
```

---

# API Routes

## POST

`/api/quiz/save-result`

Stores:

* User Name
* Email
* Skill
* Experience
* Selected Topics
* Completion Percentage

## GET

`/api/quiz/all-results`

Fetches all stored user onboarding data.

---

# Future Improvements

* JWT Authentication
* AI-based Recommendation Engine
* Resume Builder
* Learning Streak System
* Notes Feature
* Leaderboards
* Admin Dashboard
* Deployment

---

# Team Members

* Aadeesh Jain
* Aalok Shrivastav
* Aashu Chaturvedi


# Screenshots / Output
About - ![Sign Up](./screenshots/Signup.png)
About - ![Sign In](./screenshots/Signin.png)
About - ![Intro](./screenshots/Intro.png)
About - ![Quiz 1](./screenshots/Quiz1.png)
About - ![Quiz 2](./screenshots/Quiz2.png)
About - ![Quiz 3](./screenshots/Quiz3.png)
About - ![Dashboard](./screenshots/Dashboard.png)
About - ![Dashboard(2)](./screenshots/dashboard(2).png)
About - ![Learn](./screenshots/Learn.png)
About - ![Jobs](./screenshots/Jobs.png)
About - ![About](./screenshots/About.png)

# Conclusion

SkillsBridge aims to bridge the gap between learning and skill development by providing users with a personalized and interactive learning experience through dynamic recommendations, analytics, and structured learning resources.
