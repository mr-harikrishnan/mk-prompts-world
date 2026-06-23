'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';

export default function FollowPopupModal() {
  const { activeModal, setModal, adminSettings } = useApp();

  if (activeModal !== 'follow') return null;

  const handleClose = () => {
    setModal(null);
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div 
        className="popup-modal active" 
        onClick={(e) => e.stopPropagation()}
      >
        <button className="popup-close-btn" onClick={handleClose}>&times;</button>
        <div className="popup-header-icon flex justify-center items-center mx-auto mb-4 text-accent-pink">
          <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="20 6 9 17 4 12" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2>Prompt Copied Successfully!</h2>
        <p className="popup-subtext">The AI Prompt is saved to your clipboard. Paste it in Midjourney, Bing Image Creator, or DALL-E 3.</p>
        
        <div className="follow-promo-card">
          <div className="promo-bg-glow"></div>
          <h3>Follow for MORE updates</h3>
          <p>Get daily fresh AI image ideas and prompts on our official Instagram page.</p>
          
          <a 
            href={adminSettings.instaLink} 
            target="_blank" 
            className="glowing-btn insta-promo-btn" 
            id="follow-promo-insta-link" 
            rel="noopener noreferrer"
            onClick={handleClose}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" className="insta-svg">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
            </svg>
            <span>Connect with MK Love Art</span>
          </a>
        </div>
      </div>
    </div>
  );
}
