'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';

export default function AdminLoginModal() {
  const { activeModal, setModal, logIn, showToast } = useApp();
  const [password, setPassword] = useState<string>('');
  const [hasError, setHasError] = useState<boolean>(false);

  if (activeModal !== 'login') return null;

  const handleClose = () => {
    setModal(null);
    setPassword('');
    setHasError(false);
  };

  const handleSubmit = () => {
    const success = logIn(password);
    if (success) {
      setHasError(false);
      setPassword('');
      showToast("Access key verified! Opening dashboard.");
      setModal(null);
      setTimeout(() => {
        setModal('dashboard');
      }, 350);
    } else {
      setHasError(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div 
        className="modal small-modal active" 
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close-btn" onClick={handleClose}>&times;</button>
        <div className="admin-login-container">
          <div className="portal-header">
            <div className="portal-icon flex justify-center items-center mx-auto mb-2 text-accent-pink">
              <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="8" cy="16" r="5" />
                <path d="M11.5 12.5L18 6l3 3m-2-5l3 3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3>Creator Access Code</h3>
            <p>Please enter your access key to enter the dashboard.</p>
          </div>
          
          <div className="input-group">
            <label htmlFor="admin-password">Creator Access Key</label>
            <input 
              type="password" 
              id="admin-password" 
              placeholder="Enter Access Key..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
            />
            {hasError && (
              <span id="login-error-msg" className="error-text">
                Incorrect access key. Try again.
              </span>
            )}
          </div>

          <button 
            id="admin-login-btn" 
            className="glowing-btn action-btn full-width"
            onClick={handleSubmit}
          >
            <span>Unlock Dashboard</span>
          </button>
        </div>
      </div>
    </div>
  );
}
