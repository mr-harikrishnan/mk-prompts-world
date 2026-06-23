'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';

export default function Footer() {
  const { isLoggedIn, setModal } = useApp();

  const handlePortalClick = () => {
    if (isLoggedIn) {
      setModal('dashboard');
    } else {
      setModal('login');
    }
  };

  return (
    <footer className="app-footer">
      <div className="footer-left">
        <p>&copy; 2026 <span className="gradient-text">MK PROMPTS WORLD</span>. Built for creators & romantic souls.</p>
      </div>
      <div className="footer-right">
        <button 
          id="feedback-trigger-btn" 
          className="footer-btn"
          onClick={() => setModal('feedback')}
        >
          <svg className="footer-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          Feedback & Rating
        </button>
        <button 
          id="creator-portal-btn" 
          className="footer-btn highlight"
          onClick={handlePortalClick}
        >
          <svg className="footer-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          Creator Portal
        </button>
      </div>
    </footer>
  );
}
