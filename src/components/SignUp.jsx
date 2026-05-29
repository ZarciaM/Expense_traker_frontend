import React, { useState } from "react";
import { loginStyles } from "../assets/dummyStyles";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Signup = ({
  onSignup,
  API_URL = `${import.meta.env.VITE_API_URL}`,
}) => {
  const navigate = useNavigate();


  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword,
    setShowConfirmPassword] = useState(false);

  const [rememberMe, setRememberMe] =
    useState(false);

  const [error, setError] = useState("");

  const [isLoading, setIsLoading] =
    useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const persistAuth = (profile, token) => {
    const storage = rememberMe
      ? localStorage
      : sessionStorage;

    try {
      if (profile) {
        storage.setItem(
          "user",
          JSON.stringify(profile)
        );
      }

      if (token) {
        storage.setItem("token", token);
      }
    } catch (err) {
      console.error("Storage error:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (
      formData.password !==
      formData.confirmPassword
    ) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setError(
        "Password must contain at least 6 characters"
      );
      return;
    }

    setIsLoading(true);

    try {
      const res = await axios.post(
        `${API_URL}/api/user/register`,
        {
          name: formData.username,
          email: formData.email,
          password: formData.password,
        },
        {
          headers: {
            "Content-Type":
              "application/json",
          },
        }
      );

      const data = res.data || {};

      const token = data.token || null;

      const profile =
        data.user || {
          name: formData.username,
          email: formData.email,
        };

      persistAuth(profile, token);

      if (typeof onSignup === "function") {
        try {
          onSignup(
            profile,
            rememberMe,
            token
          );
        } catch (callbackErr) {
          console.warn(
            "onSignup callback error:",
            callbackErr
          );

          navigate("/");
        }
      } else {
        navigate("/");
      }

    } catch (err) {
      console.error(
        "Signup error:",
        err?.response || err
      );

      const serverMsg =
        err.response?.data?.message ||
        (err.response?.data
          ? JSON.stringify(
            err.response.data
          )
          : null) ||
        err.message ||
        "Signup failed";

      setError(serverMsg);

    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={loginStyles.pageContainer}>
      <div className={loginStyles.cardContainer}>

        {/* Header */}
        <div className={loginStyles.header}>
          <div className={loginStyles.avatar}>
            <User className="w-10 h-10 text-white" />
          </div>

          <h1 className={loginStyles.headerTitle}>
            Create Account
          </h1>

          <p className={loginStyles.headerSubtitle}>
            Join ExpenseTracker today
          </p>
        </div>

        {/* Form */}
        <div className={loginStyles.formContainer}>

          {/* Error */}
          {error && (
            <div className={loginStyles.errorContainer}>
              <div className={loginStyles.errorIcon}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>

              <span className={loginStyles.errorText}>
                {error}
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* Username */}
            <div className="mb-6">
              <label
                htmlFor="username"
                className={loginStyles.label}
              >
                Username
              </label>

              <div className={loginStyles.inputContainer}>
                <div className={loginStyles.inputIcon}>
                  <User className="w-5 h-5" />
                </div>

                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className={loginStyles.input}
                  placeholder="john_doe"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="mb-6">
              <label
                htmlFor="email"
                className={loginStyles.label}
              >
                Email Address
              </label>

              <div className={loginStyles.inputContainer}>
                <div className={loginStyles.inputIcon}>
                  <Mail className="w-5 h-5" />
                </div>

                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={loginStyles.input}
                  placeholder="your@example.com"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-6">
              <label
                htmlFor="password"
                className={loginStyles.label}
              >
                Password
              </label>

              <div className={loginStyles.inputContainer}>
                <div className={loginStyles.inputIcon}>
                  <Lock className="w-5 h-5" />
                </div>

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={
                    loginStyles.passwordInput
                  }
                  placeholder="•••••••"
                  required
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  className={
                    loginStyles.passwordToggle
                  }
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="mb-6">
              <label
                htmlFor="confirmPassword"
                className={loginStyles.label}
              >
                Confirm Password
              </label>

              <div className={loginStyles.inputContainer}>
                <div className={loginStyles.inputIcon}>
                  <Lock className="w-5 h-5" />
                </div>

                <input
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  id="confirmPassword"
                  name="confirmPassword"
                  value={
                    formData.confirmPassword
                  }
                  onChange={handleChange}
                  className={
                    loginStyles.passwordInput
                  }
                  placeholder="•••••••"
                  required
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                  className={
                    loginStyles.passwordToggle
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div
              className={
                loginStyles.checkboxContainer
              }
            >
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(e) =>
                  setRememberMe(
                    e.target.checked
                  )
                }
                className={
                  loginStyles.checkbox
                }
              />

              <label
                htmlFor="remember"
                className={
                  loginStyles.checkboxLabel
                }
              >
                Remember me
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className={`${loginStyles.button} ${isLoading
                  ? loginStyles.buttonDisabled
                  : ""
                }`}
            >
              {isLoading ? (
                <>
                  <svg
                    className={
                      loginStyles.spinner
                    }
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />

                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 
                      0 0 5.373 0 12h4zm2 
                      5.291A7.962 7.962 0 
                      014 12H0c0 3.042 
                      1.135 5.824 3 
                      7.938l3-2.647z"
                    />
                  </svg>

                  Creating account...
                </>
              ) : (
                "Sign Up"
              )}
            </button>
          </form>

          {/* Login link */}
          <div
            className={
              loginStyles.signUpContainer
            }
          >
            <p
              className={
                loginStyles.signUpText
              }
            >
              Already have an account?{" "}

              <Link
                to="/login"
                className={
                  loginStyles.signUpLink
                }
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;