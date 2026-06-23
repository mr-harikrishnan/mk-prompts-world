'use client';

import React from 'react';
import { Prompt } from '@/types';
import { useApp } from '@/context/AppContext';

interface PromptCardProps {
  prompt: Prompt;
}

export default function PromptCard({ prompt }: PromptCardProps) {
  const { setModal, setActivePrompt } = useApp();
  
  const isCustomizable = prompt.customizationQuestions && prompt.customizationQuestions.length > 0;

  const handleClick = () => {
    setActivePrompt(prompt);
    setModal('detail');
  };

  return (
    <div 
      className="prompt-card cursor-pointer" 
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleClick();
        }
      }}
    >
      <div className="card-image-wrapper">
        <span className="card-category-badge">{prompt.category}</span>
        {isCustomizable && <span className="customizable-badge">Custom</span>}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={prompt.imageUrl} 
          alt={prompt.title} 
          loading="lazy" 
        />
        <div className="card-hover-overlay">
          <span className="view-prompt-badge">View Prompt</span>
        </div>
      </div>
      <div className="card-content">
        <div className="card-tags">
          {prompt.tags.map((t, idx) => (
            <span key={idx} className="tag">#{t}</span>
          ))}
        </div>
        <h4 className="card-title">{prompt.title}</h4>
        <p className="card-description">{prompt.description}</p>
        <div className="card-footer">
          <span className="copies-count">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
            </svg>
            <span>{prompt.copies || 0} copies</span>
          </span>
          <button className="card-action-btn view-details-trigger">
            <span>Details</span>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
