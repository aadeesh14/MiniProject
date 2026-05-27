import { useState } from "react";

import { Link } from "react-router-dom";

import "./ForgotPassword.css";

import {
  sendPasswordResetEmail,
} from "firebase/auth";

import { auth }
from "../firebase";

export default function ForgotPassword() {

  const [email, setEmail] =
    useState("");

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  // =============================
  // HANDLE RESET
  // =============================

  const handleReset =
    async (e) => {

    e.preventDefault();

    setError("");
    setMessage("");

    const cleanEmail =
      email
        .trim()
        .toLowerCase();

    if (!cleanEmail) {

      setError(
        "Email is required"
      );

      return;
    }

    try {

      setLoading(true);

      await sendPasswordResetEmail(
        auth,
        cleanEmail
      );

      setMessage(
        "If an account exists with this email, a reset link has been sent."
      );

    } catch (error) {

      console.log(error);

      setError(
        "Something went wrong. Please try again."
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="forgot-page">

      <div className="forgot-overlay"></div>

      <div className="forgot-card">

        {/* HEADER */}

        <div className="forgot-header">

          <div className="lock-icon">
            🔐
          </div>

          <h1>
            Forgot Password?
          </h1>

          <p>
            No worries. Enter your
            registered email and
            we’ll send you a secure
            password reset link.
          </p>

        </div>

        {/* SUCCESS */}

        {message && (

          <div className="success-box">

            {message}

          </div>
        )}

        {/* ERROR */}

        {error && (

          <div className="error-box">

            {error}

          </div>
        )}

        {/* FORM */}

        <form
          className="forgot-form"
          onSubmit={handleReset}
        >

          <div className="input-wrapper">

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              required
            />

          </div>

          <button
            type="submit"
            className="reset-btn"
            disabled={loading}
          >

            {loading
              ? "Sending..."
              : "Send Reset Link"}

          </button>

        </form>

        {/* FOOTER */}

        <div className="forgot-footer">

          <Link
            to="/signin"
            className="back-link"
          >
            ← Back to Sign In
          </Link>

        </div>

      </div>

    </div>
  );
}

