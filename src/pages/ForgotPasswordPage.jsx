import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setStatusMsg('Please enter your email address.');
      return;
    }
    setStatusMsg(`Password reset link sent to ${email.trim()} ✓`);
  };

  return (
    <div className="forgot-container">
      <div className="forgot-box">
        <div className="forgot-logo">
          <img src="/home_page/login_page/Aadi_Shop_Logo.png" alt="Aadi Shop Logo" />
        </div>

        <h1>Forgot Password?</h1>
        <p className="subtitle">
          Enter your email address and we'll send you a link to reset your password.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="input-box">
            <div className="input-icon">
              <i className="fa-regular fa-envelope"></i>
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
            />
          </div>

          {statusMsg && <p className="auth-success">{statusMsg}</p>}

          <button type="submit" className="reset-btn">
            <span>Send Reset Link</span>
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </form>

        <Link to="/login" className="back-login">
          <i className="fa-solid fa-arrow-left"></i> Back to Login
        </Link>
      </div>
    </div>
  );
}
