import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./SignIn.css";

const SignIn = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // ✅ normalize input
    const cleanUsername = username.trim().toLowerCase();
    const cleanPassword = password.trim();

    // 🔥 get users
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // 🔥 match user safely
    const validUser = users.find(
      (u) =>
        (u.email?.toLowerCase() === cleanUsername ||
          u.name?.toLowerCase() === cleanUsername) &&
        u.password === cleanPassword
    );

    if (!validUser) {
      setError("Invalid username or password");
      return;
    }

    // ✅ login success
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("currentUser", JSON.stringify(validUser));

    navigate("/welcome");
  };

  return (
    <div className="signin-container">
      <form className="signin-form" onSubmit={handleSubmit}>
        <div className="signin-header">
          <h2>Welcome Back</h2>
          <p>Sign in to continue to SkillsBridge</p>
        </div>

        {error && <p className="error-text">{error}</p>}

        <div className="input-group">
          <input
            type="text"
            placeholder="Username or Email"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="signin-btn">
          Sign In
        </button>

        <Link to="/forgot-password" className="forgot-link">
          Forgot Password?
        </Link>

        <p className="signup-redirect">
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </form>
    </div>
  );
};

export default SignIn;