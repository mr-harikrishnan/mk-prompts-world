'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';

export default function PromptDetailModal() {
  const { activeModal, setModal, activePrompt, incrementCopy, showToast } = useApp();

  if (activeModal !== 'detail' || !activePrompt) return null;

  const isCustomizable = activePrompt.customizationQuestions && activePrompt.customizationQuestions.length > 0;

  const handleClose = () => {
    setModal(null);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activePrompt.originalPrompt);
      incrementCopy(activePrompt.id);
      showToast("Prompt copied to clipboard!");
      
      setModal(null);
      setTimeout(() => {
        setModal('follow');
      }, 350);
    } catch (err) {
      showToast("Failed to copy prompt.");
      console.error(err);
    }
  };

  const handleCustomizeTrigger = () => {
    setModal(null);
    setTimeout(() => {
      setModal('customize');
    }, 350);
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div 
        className="modal active" 
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close-btn" onClick={handleClose}>&times;</button>
        <div className="modal-body-split">
          <div className="modal-image-panel">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img id="detail-image" src={activePrompt.imageUrl} alt="Prompt Preview" />
            <div className="image-overlay-glow"></div>
          </div>
          <div className="modal-info-panel">
            <div className="modal-tags" id="detail-tags">
              {activePrompt.tags.map((t, idx) => (
                <span key={idx} className="tag">#{t}</span>
              ))}
            </div>
            <h2 className="modal-title" id="detail-title">{activePrompt.title}</h2>
            <p className="modal-description" id="detail-desc">{activePrompt.description}</p>
            
            <div className="prompt-box-container">
              <div className="prompt-box-header">
                <span>AI Prompt</span>
                <span className="prompt-version-badge" id="custom-badge-indicator">Original</span>
              </div>
              <div className="prompt-box-wrapper">
                <pre className="prompt-text" id="detail-prompt-text">{activePrompt.originalPrompt}</pre>
              </div>
            </div>

            <div className="modal-actions">
              <button 
                id="copy-prompt-btn" 
                className="glowing-btn action-btn"
                onClick={handleCopy}
              >
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
                <span>Copy Full Prompt</span>
              </button>
              
              {isCustomizable && (
                <button 
                  id="customize-trigger-btn" 
                  className="glowing-btn action-btn outline"
                  onClick={handleCustomizeTrigger}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none">
                    <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                  </svg>
                  <span>Customize Prompt</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
