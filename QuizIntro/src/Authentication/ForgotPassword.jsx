import { Link } from "react-router-dom";
import "./ForgotPassword.css";

export default function ForgotPassword() {
  return (
    <div className="forgot-page">
      <div className="forgot-card">
        <div className="forgot-header">
          <h1>Reset Password</h1>
          <p>Enter your email and we’ll send a reset link</p>
        </div>

        <form className="forgot-form">
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <button type="submit" className="reset-btn">
            Send Reset Link
          </button>
        </form>

        <Link to="/signin" className="back-link">
          Back to Sign In
        </Link>
      </div>
    </div>
  );
}