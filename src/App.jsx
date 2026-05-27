
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import SignupPage from "./Authentication/SignUpPage.jsx";
import SignIn from "./Authentication/SignIn.jsx";
import Welcome from "./Authentication/Welcome.jsx";
import ForgotPassword from "./Authentication/ForgotPassword.jsx";

import Dashboard from "./pages/Dashboard.jsx";

import QuizIntro from "./Quiz/QuizIntro.jsx";
import QuizIntro2 from "./Quiz/QuizIntro2.jsx";
import SkillOnboarding from "./Quiz/SkillOnboarding.jsx";

// =================================
// PROTECTED ROUTE
// =================================

const ProtectedRoute = ({
  children,
}) => {
  const currentUser =
    JSON.parse(
      localStorage.getItem(
        "currentUser"
      )
    );

  return currentUser ? (
    children
  ) : (
    <Navigate
      to="/signin"
      replace
    />
  );
};

const App = () => {
  const currentUser =
    JSON.parse(
      localStorage.getItem(
        "currentUser"
      )
    );

  return (
    <BrowserRouter basename="/MiniProject">

      <Routes>

        {/* ROOT */}

        <Route
          path="/"
          element={
            currentUser ? (
              <Navigate
                to="/dashboard"
                replace
              />
            ) : (
              <Navigate
                to="/signin"
                replace
              />
            )
          }
        />

        {/* AUTH ROUTES */}

        <Route
          path="/signup"
          element={<SignupPage />}
        />

        <Route
          path="/signin"
          element={<SignIn />}
        />

        <Route
          path="/forgot-password"
          element={
            <ForgotPassword />
          }
        />

        {/* PROTECTED */}

        <Route
          path="/welcome"
          element={
            <ProtectedRoute>

              <Welcome />

            </ProtectedRoute>
          }
        />

        <Route
          path="/quiz-intro"
          element={
            <ProtectedRoute>

              <QuizIntro />

            </ProtectedRoute>
          }
        />

        <Route
          path="/quiz-intro-2"
          element={
            <ProtectedRoute>

              <QuizIntro2 />

            </ProtectedRoute>
          }
        />

        <Route
          path="/onboarding/:skill"
          element={
            <ProtectedRoute>

              <SkillOnboarding />

            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>

              <Dashboard />

            </ProtectedRoute>
          }
        />

        {/* FALLBACK */}

        <Route
          path="*"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
};

export default App;

