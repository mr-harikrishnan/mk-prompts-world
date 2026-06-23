'use client';

import React, { useRef } from 'react';

interface SearchHeroProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

export default function SearchHero({
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
}: SearchHeroProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClear = () => {
    setSearchQuery('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const categories = [
    { id: 'all', label: 'All Collection' },
    { id: 'love', label: 'Love & Couples' },
    { id: 'long-distance', label: 'Long Distance' },
    { id: 'aesthetic', label: 'Aesthetic Art' },
    { id: 'poster', label: '4K Posters' },
    { id: 'customizable', label: 'Customizable' },
  ];

  return (
    <section className="search-hero">
      <div className="hero-bg-glow"></div>
      <div className="search-wrapper">
        <svg className="search-icon" viewBox="0 0 24 24" width="20" height="20">
          <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" fill="none"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <input 
          ref={inputRef}
          type="text" 
          id="search-bar" 
          placeholder="Search prompts (e.g. long distance, anime, poster, love)..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          autoComplete="off"
        />
        {searchQuery.length > 0 && (
          <button 
            id="clear-search-btn" 
            className="clear-btn"
            onClick={handleClear}
          >
            <svg viewBox="0 0 24 24" width="16" height="16">
              <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        )}
      </div>

      {/* Categories Tags */}
      <div className="categories-container">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`cat-tag ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </section>
  );
}
