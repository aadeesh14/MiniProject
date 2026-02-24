import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import SignupPage from "./Authentication/SignUpPage.jsx";
import SignIn from "./Authentication/SignIn.jsx";
import Welcome from "./Authentication/Welcome.jsx";
import ForgotPassword from "./Authentication/ForgotPassword.jsx";

import Dashboard from "./pages/Dashboard.jsx";

import QuizIntro from "./Quiz/QuizIntro.jsx";
import QuizIntro2 from "./Quiz/QuizIntro2.jsx";
import SkillOnboarding from "./Quiz/SkillOnboarding.jsx";


const App = () => {
  const hasSignedUp = localStorage.getItem("hasSignedUp");

  return (
    <BrowserRouter>
      <Routes>
        {/* ROOT decides entry */}
        <Route
          path="/"
          element={
            hasSignedUp
              ? <Navigate to="/signin" replace />
              : <Navigate to="/signup" replace />
          }
        />

        {/* Auth pages (UNGUARDED) */}
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/welcome" element={<Welcome />} />
        

        {/* Quiz */}
        <Route path="/quiz-intro" element={<QuizIntro />} />
        <Route path="/quiz-intro-2" element={<QuizIntro2 />} />
        <Route path="/onboarding/:skill" element={<SkillOnboarding />} />
        <Route path="/dashboard" element={<Dashboard />} />

      </Routes>
    </BrowserRouter>
  );
};

export default App;
