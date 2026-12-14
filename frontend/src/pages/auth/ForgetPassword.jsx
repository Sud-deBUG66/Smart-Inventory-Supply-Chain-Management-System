import React from "react";
import "./auth.css";
import {
  EmailOutlined,
  Inventory2Outlined,
  ArrowBackOutlined,
} from "@mui/icons-material";
import { Link } from "react-router-dom";

function ForgetPassword() {
  return (
    <div className="authPage">
      <div className="authContainer">
        <div className="authBrand">
          <div className="authLogo">
            <Inventory2Outlined />
          </div>
          <h2>StockPro</h2>
        </div>

        <div className="authForgotIcon">
          <EmailOutlined />
        </div>

        <div className="authHeader">
          <h1>Forgot Password?</h1>
          <p>
            No worries! Enter your registered email address and we'll help you
            reset your password.
          </p>
        </div>

        <form className="authForm">
          <div className="authInputGroup">
            <label>Email Address</label>

            <div className="authInputWrapper">
              <EmailOutlined />
              <input
                type="email"
                placeholder="Enter your registered email"
                required
              />
            </div>
          </div>

          <button type="submit" className="authSubmit">
            Send Reset Link
          </button>
        </form>

        <div className="authFooter">
          <Link to="/login" className="authBackLink">
            <ArrowBackOutlined />
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ForgetPassword;
