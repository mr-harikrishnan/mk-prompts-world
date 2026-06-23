'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';

export default function FeedbackModal() {
  const { activeModal, setModal, addFeedback, showToast } = useApp();
  const [rating, setRating] = useState<number>(0);
  const [name, setName] = useState<string>('');
  const [comments, setComments] = useState<string>('');

  if (activeModal !== 'feedback') return null;

  const handleClose = () => {
    setModal(null);
    setRating(0);
    setName('');
    setComments('');
  };

  const handleStarClick = (selectedRating: number) => {
    setRating(selectedRating);
  };

  const getRatingLabel = () => {
    const labels = ["Poor", "Fair", "Good", "Very Good", "Excellent!"];
    if (rating === 0) return "Select rating";
    return `${rating} Star - ${labels[rating - 1]}`;
  };

  const handleSubmit = () => {
    if (rating === 0) {
      showToast("Please choose a rating star!");
      return;
    }

    addFeedback(name, rating, comments);
    showToast("Feedback submitted successfully. Thank you!");
    handleClose();
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div 
        className="modal small-modal active" 
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close-btn" onClick={handleClose}>&times;</button>
        <div className="feedback-container">
          <h3>Feedback & Rating</h3>
          <p>Help us improve MK PROMPTS WORLD. Tell us your thoughts!</p>
          
          <div className="star-rating-wrapper">
            {[1, 2, 3, 4, 5].map((star) => (
              <span 
                key={star}
                className={`rating-star ${rating >= star ? 'selected' : ''}`}
                onClick={() => handleStarClick(star)}
              >
                ★
              </span>
            ))}
          </div>
          <span className="rating-label-text" id="rating-label-text">{getRatingLabel()}</span>

          <div className="input-group">
            <label htmlFor="feedback-name">Your Name (Optional)</label>
            <input 
              type="text" 
              id="feedback-name" 
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="off"
            />
          </div>

          <div className="input-group">
            <label htmlFor="feedback-comments">Comments / Suggestions</label>
            <textarea 
              id="feedback-comments" 
              rows={4} 
              placeholder="What prompts do you want to see next? How can we improve?"
              value={comments}
              onChange={(e) => setComments(e.target.value)}
            />
          </div>

          <button 
            id="submit-feedback-btn" 
            className="glowing-btn action-btn full-width"
            onClick={handleSubmit}
          >
            <span>Submit Feedback</span>
          </button>
        </div>
      </div>
    </div>
  );
}
