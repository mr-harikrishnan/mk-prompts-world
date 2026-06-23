'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';

export default function AppHeader() {
  const { adminSettings, isLoggedIn, setModal } = useApp();

  const handleLogoClick = () => {
    if (isLoggedIn) {
      setModal('dashboard');
    } else {
      setModal('login');
    }
  };

  return (
    <header className="app-header">
      <div className="header-logo-container">
        <div 
          className="admin-logo-wrapper" 
          id="admin-logo-click"
          onClick={handleLogoClick}
          role="button"
          tabIndex={0}
          aria-label="Creator Portal"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              handleLogoClick();
            }
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            id="admin-logo-img" 
            src={adminSettings.adminLogo} 
            alt="MK Prompts World Logo" 
          />
          <div className="logo-ring"></div>
        </div>
        <div className="logo-text">
          <h2 id="header-admin-name">{adminSettings.adminName}</h2>
          <span className="logo-sub">AI Art Prompt Hub</span>
        </div>
      </div>

      {/* Instagram Stats Badge */}
      <a 
        href={adminSettings.instaLink} 
        target="_blank" 
        className="instagram-badge" 
        id="insta-badge-link" 
        rel="noopener noreferrer"
      >
        <div className="insta-icon-wrapper">
          <svg className="insta-svg" viewBox="0 0 24 24" width="20" height="20">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="2" fill="none"/>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke="currentColor" strokeWidth="2" fill="none"/>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        <div className="insta-info">
          <span className="insta-username" id="insta-username-text">{adminSettings.instaUsername}</span>
          <span className="insta-followers" id="insta-followers-text">{adminSettings.instaFollowers}</span>
        </div>
        <div className="badge-arrow">
          <svg viewBox="0 0 24 24" width="16" height="16">
            <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </svg>
        </div>
      </a>
    </header>
  );
}
