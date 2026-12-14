import React, { useState } from "react";
import "./auth.css";
import {
  EmailOutlined,
  LockOutlined,
  VisibilityOutlined,
  VisibilityOffOutlined,
  Inventory2Outlined,
} from "@mui/icons-material";
import { Link } from "react-router-dom";

function Login() {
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
          <h1>Welcome Back!</h1>
          <p>Sign in to manage your inventory.</p>
        </div>

        <form className="authForm">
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
            <div className="authLabelRow">
              <label>Password</label>
              <Link to="/forget-password">
                Forgot Password?
              </Link>
            </div>

            <div className="authInputWrapper">
              <LockOutlined />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                required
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

          <div className="authRemember">
            <label>
              <input type="checkbox" />
              Remember me
            </label>
          </div>

          <button type="submit" className="authSubmit">
            Sign In
          </button>
        </form>

        <div className="authFooter">
          Don't have an account?
          <Link to="/signup"> Create Account</Link>
        </div>

      </div>
    </div>
  );
}

export default Login;
