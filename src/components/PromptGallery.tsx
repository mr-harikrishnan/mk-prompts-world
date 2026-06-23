'use client';

import React, { useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import PromptCard from './PromptCard';

interface PromptGalleryProps {
  searchQuery: string;
  activeCategory: string;
}

export default function PromptGallery({ searchQuery, activeCategory }: PromptGalleryProps) {
  const { prompts } = useApp();

  const filteredPrompts = useMemo(() => {
    let result = prompts;

    // Filter by Category
    if (activeCategory !== 'all') {
      if (activeCategory === 'customizable') {
        result = result.filter(
          (p) => p.customizationQuestions && p.customizationQuestions.length > 0
        );
      } else {
        result = result.filter((p) => p.category === activeCategory);
      }
    }

    // Filter by Search Query
    const query = searchQuery.trim().toLowerCase();
    if (query.length > 0) {
      result = result.filter((p) => {
        return (
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.originalPrompt.toLowerCase().includes(query) ||
          p.tags.some((t) => t.toLowerCase().includes(query)) ||
          p.category.toLowerCase().includes(query)
        );
      });
    }

    return result;
  }, [prompts, activeCategory, searchQuery]);

  return (
    <section className="gallery-section">
      <div className="section-header">
        <h3 className="section-title">Aesthetic Prompt Gallery</h3>
        <span className="results-count" id="results-counter">
          {filteredPrompts.length} {filteredPrompts.length === 1 ? 'Prompt' : 'Prompts'} Found
        </span>
      </div>
      
      {filteredPrompts.length === 0 ? (
        <div className="no-results" id="no-results-view">
          <svg className="no-results-icon mx-auto opacity-40 mb-4" viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <h4>No matching prompts found</h4>
          <p>Try searching another keyword or choose a different category above.</p>
        </div>
      ) : (
        <div className="gallery-grid" id="gallery-grid">
          {filteredPrompts.map((prompt) => (
            <PromptCard key={prompt.id} prompt={prompt} />
          ))}
        </div>
      )}
    </section>
  );
}
