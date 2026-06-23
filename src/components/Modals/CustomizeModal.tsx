'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '@/context/AppContext';

export default function CustomizeModal() {
  const { activeModal, setModal, activePrompt, incrementCopy, showToast } = useApp();
  const [answers, setAnswers] = useState<Record<string, string>>({});

  // Reset answers when active prompt changes
  useEffect(() => {
    if (activePrompt) {
      const initialAnswers: Record<string, string> = {};
      activePrompt.customizationQuestions.forEach((q) => {
        initialAnswers[q.placeholder] = '';
      });
      setAnswers(initialAnswers);
    }
  }, [activePrompt]);

  const customizedText = useMemo(() => {
    if (!activePrompt) return '';
    let template = activePrompt.originalPrompt;
    activePrompt.customizationQuestions.forEach((q) => {
      const value = answers[q.placeholder]?.trim() || q.defaultValue;
      template = template.split(q.placeholder).join(value);
    });
    return template;
  }, [activePrompt, answers]);

  if (activeModal !== 'customize' || !activePrompt) return null;

  const handleClose = () => {
    setModal(null);
  };

  const handleInputChange = (placeholder: string, val: string) => {
    setAnswers((prev) => ({
      ...prev,
      [placeholder]: val,
    }));
  };

  const handleApply = () => {
    showToast("AI customizer applied modifications! Ready to copy.");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(customizedText);
      incrementCopy(activePrompt.id);
      showToast("Customized prompt copied to clipboard!");
      
      setModal(null);
      setTimeout(() => {
        setModal('follow');
      }, 350);
    } catch (err) {
      showToast("Failed to copy prompt.");
      console.error(err);
    }
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div 
        className="modal active" 
        id="customize-prompt-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close-btn" onClick={handleClose}>&times;</button>
        <div className="modal-header-bar">
          <h3>AI Prompt Customizer</h3>
          <p>Modify specific words of this prompt using our helper bot.</p>
        </div>
        <div className="modal-body-split">
          {/* Left side: Questions Form */}
          <div className="chatbot-form-panel">
            <div className="bot-avatar-intro">
              <div className="bot-avatar">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent-pink">
                  <rect x="3" y="11" width="18" height="10" rx="2" />
                  <circle cx="12" cy="5" r="2" />
                  <path d="M12 7v4M8 15h.01M16 15h.01" strokeLinecap="round" />
                </svg>
              </div>
              <div className="bot-bubble">
                <p>Hey! I am the <strong>MK Prompt Bot</strong>. I can customize this AI prompt for you. Please answer the customization questions below, and I will inject them perfectly into the prompt structure!</p>
              </div>
            </div>

            {/* Dynamic inputs container */}
            <div id="customizer-questions-list" className="customizer-inputs-container">
              {activePrompt.customizationQuestions.map((q, idx) => (
                <div key={idx} className="cust-input-group">
                  <label htmlFor={`cust-q-${idx}`}>{q.label}</label>
                  <input 
                    type="text" 
                    id={`cust-q-${idx}`}
                    placeholder={q.defaultValue}
                    value={answers[q.placeholder] || ''}
                    onChange={(e) => handleInputChange(q.placeholder, e.target.value)}
                    autoComplete="off"
                  />
                </div>
              ))}
            </div>

            <button 
              id="apply-customizations-btn" 
              className="glowing-btn action-btn full-width"
              onClick={handleApply}
            >
              <span>Apply Modifications</span>
            </button>
          </div>

          {/* Right side: Live Preview & Copy Output */}
          <div className="chatbot-preview-panel">
            <div className="mini-preview-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img id="custom-preview-img" src={activePrompt.imageUrl} alt="Prompt Preview" />
              <div className="mini-preview-info">
                <h4 id="custom-preview-title">{activePrompt.title}</h4>
                <span className="preview-tag">Live Customization Preview</span>
              </div>
            </div>

            <div className="prompt-box-container">
              <div className="prompt-box-header">
                <span>Customized Output</span>
                <span className="prompt-version-badge customized">Customized</span>
              </div>
              <div className="prompt-box-wrapper">
                <pre className="prompt-text" id="customized-prompt-output">{customizedText}</pre>
              </div>
            </div>

            <div className="modal-actions">
              <button 
                id="copy-customized-prompt-btn" 
                className="glowing-btn action-btn full-width"
                onClick={handleCopy}
              >
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
                <span>Copy Customized Prompt</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
