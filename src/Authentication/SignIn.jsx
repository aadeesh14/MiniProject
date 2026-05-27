import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import "./SignIn.css";

import {
  signInWithEmailAndPassword,
} from "firebase/auth";

import { auth }
from "../firebase";

const SignIn = () => {

  const [identifier,
    setIdentifier] =
    useState("");

  const [password,
    setPassword] =
    useState("");

  const [error,
    setError] =
    useState("");

  const navigate =
    useNavigate();

  // =================================
  // HANDLE SUBMIT
  // =================================

  const handleSubmit =
    async (e) => {

    e.preventDefault();

    setError("");

    // =============================
    // CLEAN INPUTS
    // =============================

    const cleanIdentifier =
      identifier
        .trim()
        .toLowerCase();

    const cleanPassword =
      password.trim();

    // =============================
    // VALIDATION
    // =============================

    if (
      !cleanIdentifier
    ) {

      setError(
        "Email is required"
      );

      return;
    }

    if (
      !cleanPassword
    ) {

      setError(
        "Password is required"
      );

      return;
    }

    // =============================
    // FIREBASE LOGIN
    // =============================

    try {

      const userCredential =
        await signInWithEmailAndPassword(
          auth,
          cleanIdentifier,
          cleanPassword
        );

      const user =
        userCredential.user;

      // =============================
      // SAVE USER
      // =============================

      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          uid: user.uid,
          email: user.email,
          name:
            user.displayName ||
            "User",
        })
      );

      // =============================
      // SUCCESS
      // =============================

      navigate("/welcome");

    } catch (error) {

      console.log(error);

      // =============================
      // FIREBASE ERRORS
      // =============================

      if (
        error.code ===
        "auth/invalid-email"
      ) {

        setError(
          "Invalid email address"
        );

      } else if (
        error.code ===
        "auth/user-not-found"
      ) {

        setError(
          "No account found"
        );

      } else if (
        error.code ===
        "auth/wrong-password"
      ) {

        setError(
          "Incorrect password"
        );

      } else if (
        error.code ===
        "auth/invalid-credential"
      ) {

        setError(
          "Invalid email or password"
        );

      } else {

        setError(
          error.message
        );
      }
    }
  };

  return (

    <div className="signin-container">

      <form
        className="signin-form"
        onSubmit={handleSubmit}
      >

        <div className="signin-header">

          <h2>
            Welcome Back
          </h2>

          <p>
            Sign in to continue
            to SkillsBridge
          </p>

        </div>

        {error && (

          <p className="error-text">

            {error}

          </p>
        )}

        {/* EMAIL */}

        <div className="input-group">

          <input
            type="email"
            placeholder="Email Address"
            value={identifier}
            onChange={(e) =>
              setIdentifier(
                e.target.value
              )
            }
            required
          />

        </div>

        {/* PASSWORD */}

        <div className="input-group">

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            required
          />

        </div>

        {/* BUTTON */}

        <button
          type="submit"
          className="signin-btn"
        >
          Sign In
        </button>

        {/* FORGOT PASSWORD */}

        <Link
          to="/forgot-password"
          className="forgot-link"
        >
          Forgot Password?
        </Link>

        {/* SIGNUP */}

        <p className="signup-redirect">

          Don’t have an account?{" "}

          <Link to="/signup">

            Sign up

          </Link>

        </p>

      </form>

    </div>
  );
};

export default SignIn;

