import React, { useState } from "react";
import "./auth.css";
import {
  PersonOutlined,
  EmailOutlined,
  LockOutlined,
  VisibilityOutlined,
  VisibilityOffOutlined,
  Inventory2Outlined,
} from "@mui/icons-material";
import { Link } from "react-router-dom";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="authPage">
      <div className="authContainer">

        <div className="authBrand">
          <div className="authLogo">
            <Inventory2Outlined />
          </div>
          <h2>StockPro</h2>
        </div>

        <div className="authHeader">
          <h1>Create Account</h1>
          <p>Start managing your inventory efficiently.</p>
        </div>

        <form className="authForm">

          <div className="authInputGroup">
            <label>Full Name</label>
            <div className="authInputWrapper">
              <PersonOutlined />
              <input
                type="text"
                placeholder="Enter your full name"
                required
              />
            </div>
          </div>

          <div className="authInputGroup">
            <label>Email Address</label>
            <div className="authInputWrapper">
              <EmailOutlined />
              <input
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="authInputGroup">
            <label>Password</label>
            <div className="authInputWrapper">
              <LockOutlined />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                required
                minLength={8}
              />

              <button
                type="button"
                className="authPasswordToggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <VisibilityOffOutlined />
                ) : (
                  <VisibilityOutlined />
                )}
              </button>
            </div>
          </div>

          <div className="authTerms">
            <label>
              <input type="checkbox" required />
              I agree to the Terms and Conditions
            </label>
          </div>

          <button type="submit" className="authSubmit">
            Create Account
          </button>

        </form>

        <div className="authFooter">
          Already have an account?
          <Link to="/login"> Sign In</Link>
        </div>

      </div>
    </div>
  );
}

export default Signup;
