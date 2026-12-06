import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export default function CreateAccountPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState('');
  const { register, showToast } = useShop();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !mobile.trim() || !password) {
      setError('Please fill in all required fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!terms) {
      setError('Please accept the Terms & Conditions.');
      return;
    }
    setError('');
    register({ name: name.trim(), email: email.trim(), mobile: mobile.trim() });
    showToast('Account created successfully!');
    navigate('/home');
  };

  return (
    <div className="auth-shell">
      <div className="bg-line line1"></div>
      <div className="bg-line line2"></div>
      <div className="bg-line line3"></div>
      <div className="glow glow1"></div>
      <div className="glow glow2"></div>

      <div className="account-card">
        <div className="auth-logo-box">
          <img src="/home_page/login_page/Aadi_Shop_Logo.png" alt="Aadi Shop" />
        </div>

        <h1>Create Account</h1>
        <p className="subtitle">Create your Aadi Shop account</p>

        {error && <p className="auth-error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="input-box">
            <i className="fa-regular fa-user"></i>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
            />
          </div>

          <div className="input-box">
            <i className="fa-regular fa-envelope"></i>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
            />
          </div>

          <div className="input-box">
            <i className="fa-solid fa-phone"></i>
            <input
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="Mobile Number"
              maxLength={10}
            />
          </div>

          <div className="input-box">
            <i className="fa-solid fa-lock"></i>
            <input
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create Password"
            />
            <i
              className={`fa-regular ${showPass ? 'fa-eye-slash' : 'fa-eye'} eye`}
              onClick={() => setShowPass((s) => !s)}
            ></i>
          </div>

          <div className="input-box">
            <i className="fa-solid fa-lock"></i>
            <input
              type={showPass ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm Password"
            />
          </div>

          <div className="terms">
            <input
              type="checkbox"
              id="terms"
              checked={terms}
              onChange={(e) => setTerms(e.target.checked)}
            />
            <label htmlFor="terms">
              I agree to the <a href="#terms" onClick={(e) => e.preventDefault()}>Terms &amp; Conditions</a>
            </label>
          </div>

          <button type="submit" className="create-btn">
            Create Account <i className="fa-solid fa-arrow-right"></i>
          </button>
        </form>

        <p className="login-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
