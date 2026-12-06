import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MESSAGES = [
  'Preparing your experience...',
  'Loading latest collections...',
  'Setting up your store...',
  'Welcome to AADI SHOP!',
];

export default function LoaderPage() {
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const duration = 2000;
    const intervalTime = 30;
    const increment = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + increment, 100);
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => navigate('/home', { replace: true }), 180);
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [navigate]);

  let loadingText = MESSAGES[3];
  if (progress < 30) loadingText = MESSAGES[0];
  else if (progress < 60) loadingText = MESSAGES[1];
  else if (progress < 90) loadingText = MESSAGES[2];

  return (
    <div className="loader-screen">
      <div className="loader-content">
        <div className="loader-logo">
          <div className="loader-logo-symbol">A</div>
        </div>

        <h1>
          AADI <span>SHOP</span>
        </h1>
        <p className="loader-tagline">FASHION | QUALITY | BEST PRICE</p>

        <div className="loader-spinner"></div>

        <div className="progress-track">
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
        </div>

        <p className="loading-text">{loadingText}</p>
        <p className="percentage">{Math.floor(progress)}%</p>

        <button
          type="button"
          className="skip-loader-btn"
          onClick={() => navigate('/home', { replace: true })}
        >
          Enter Store →
        </button>
      </div>

      <div className="loader-footer">CRAFTED WITH ♡ BY NITESH KUMAR</div>
    </div>
  );
}
