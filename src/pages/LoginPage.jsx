import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const { login, showToast } = useShop();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (!password.trim()) {
      setError('Please enter your password.');
      return;
    }
    if (password.trim().length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    login(email.trim());
    showToast('Login successful!');
    navigate('/home');
  };

  return (
    <div className="auth-shell">
      <div className="bg-line line1"></div>
      <div className="bg-line line2"></div>
      <div className="bg-line line3"></div>
      <div className="glow glow1"></div>
      <div className="glow glow2"></div>

      <div className="login-card">
        <div className="auth-logo-box">
          <img src="/home_page/login_page/Aadi_Shop_Logo.png" alt="Aadi Shop Logo" />
        </div>

        <h1>Welcome Back</h1>
        <p className="subtitle">Login to continue shopping with Aadi Shop</p>

        {error && <p className="auth-error">{error}</p>}

        <form onSubmit={handleLogin}>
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
            <i className="fa-solid fa-lock"></i>
            <input
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
            />
            <i
              className={`fa-regular ${showPass ? 'fa-eye-slash' : 'fa-eye'} eye`}
              onClick={() => setShowPass((s) => !s)}
            ></i>
          </div>

          <div className="login-options">
            <label>
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              Remember me
            </label>
            <Link to="/forgot-password">Forgot Password?</Link>
          </div>

          <button type="submit" className="login-btn">
            Login <i className="fa-solid fa-arrow-right"></i>
          </button>
        </form>

        <div className="or">
          <span>OR LOGIN WITH</span>
        </div>

        <div className="social-login">
          <button type="button" onClick={() => { login('google.user@aadishop.in'); navigate('/home'); }}>
            <i className="fa-brands fa-google"></i> Google
          </button>
          <button type="button" onClick={() => { login('apple.user@aadishop.in'); navigate('/home'); }}>
            <i className="fa-brands fa-apple"></i> Apple
          </button>
        </div>

        <p className="signup">
          Don't have an account? <Link to="/create-account">Create Account</Link>
        </p>
      </div>
    </div>
  );
}
