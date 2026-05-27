import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import "./SignupPage.css";

import {
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";

import { auth } from "../firebase";

export default function SignupPage() {

  const [formData, setFormData] =
    useState({
      name: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

  const [error, setError] =
    useState("");

  const navigate =
    useNavigate();

  // =============================
  // HANDLE INPUT
  // =============================

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  // =============================
  // SUBMIT
  // =============================

  const handleSubmit =
    async (e) => {

    e.preventDefault();

    setError("");

    const name =
      formData.name.trim();

    const username =
      formData.username
        .trim()
        .toLowerCase();

    const email =
      formData.email
        .trim()
        .toLowerCase();

    const password =
      formData.password.trim();

    // =============================
    // VALIDATION
    // =============================

    if (!name) {

      setError(
        "Full name is required"
      );

      return;
    }

    if (!username) {

      setError(
        "Username is required"
      );

      return;
    }

    if (
      username.length < 3
    ) {

      setError(
        "Username must be at least 3 characters"
      );

      return;
    }

    if (
      !/\S+@\S+\.\S+/.test(
        email
      )
    ) {

      setError(
        "Invalid email address"
      );

      return;
    }

    if (
      password.length < 6
    ) {

      setError(
        "Password must be at least 6 characters"
      );

      return;
    }

    if (
      password !==
      formData.confirmPassword
    ) {

      setError(
        "Passwords do not match"
      );

      return;
    }

    // =============================
    // FIREBASE SIGNUP
    // =============================

    try {

      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      const user =
        userCredential.user;

      // =============================
      // UPDATE PROFILE
      // =============================

      await updateProfile(
        user,
        {
          displayName: name,
        }
      );

      // =============================
      // OPTIONAL LOCAL USER DATA
      // =============================

      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          uid: user.uid,
          name,
          username,
          email,
        })
      );

      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      // =============================
      // SUCCESS
      // =============================

      alert(
        "Account created successfully!"
      );

      navigate("/welcome");

    } catch (error) {

      console.log(error);

      if (
        error.code ===
        "auth/email-already-in-use"
      ) {

        setError(
          "Email already registered"
        );

      } else if (
        error.code ===
        "auth/invalid-email"
      ) {

        setError(
          "Invalid email format"
        );

      } else if (
        error.code ===
        "auth/weak-password"
      ) {

        setError(
          "Password should be at least 6 characters"
        );

      } else {

        setError(
          error.message
        );
      }
    }
  };

  return (

    <div className="signup-page">

      <div className="signup-card">

        <div className="signup-header">

          <h1>
            Create Account
          </h1>

          <p>
            Join SkillsBridge and
            start building
          </p>

        </div>

        {error && (

          <p className="error-text">

            {error}

          </p>
        )}

        <form
          onSubmit={handleSubmit}
          noValidate
        >

          {/* FULL NAME */}

          <div className="input-group">

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={
                formData.name
              }
              onChange={
                handleChange
              }
            />

          </div>

          {/* USERNAME */}

          <div className="input-group">

            <input
              type="text"
              name="username"
              placeholder="Username"
              value={
                formData.username
              }
              onChange={
                handleChange
              }
            />

          </div>

          {/* EMAIL */}

          <div className="input-group">

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={
                formData.email
              }
              onChange={
                handleChange
              }
            />

          </div>

          {/* PASSWORD */}

          <div className="input-group">

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={
                formData.password
              }
              onChange={
                handleChange
              }
            />

          </div>

          {/* CONFIRM PASSWORD */}

          <div className="input-group">

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={
                formData.confirmPassword
              }
              onChange={
                handleChange
              }
            />

          </div>

          <button
            type="submit"
            className="signup-btn"
          >
            Create Account
          </button>

        </form>

        <Link
          to="/signin"
          className="signin-link"
        >

          Already have an account?{" "}

          <span>
            Sign in
          </span>

        </Link>

      </div>

    </div>
  );
}

