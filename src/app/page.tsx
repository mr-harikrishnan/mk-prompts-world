'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import FloatingParticles from '@/components/FloatingParticles';
import LandingScreen from '@/components/LandingScreen';
import AppHeader from '@/components/AppHeader';
import SearchHero from '@/components/SearchHero';
import PromptGallery from '@/components/PromptGallery';
import Footer from '@/components/Footer';

// Modals
import PromptDetailModal from '@/components/Modals/PromptDetailModal';
import CustomizeModal from '@/components/Modals/CustomizeModal';
import FollowPopupModal from '@/components/Modals/FollowPopupModal';
import FeedbackModal from '@/components/Modals/FeedbackModal';
import AdminLoginModal from '@/components/Modals/AdminLoginModal';
import AdminDashboardModal from '@/components/Modals/AdminDashboardModal';
import ToastContainer from '@/components/ToastContainer';

export default function Home() {
  const { mounted } = useApp();
  const [entered, setEntered] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  // Prevent SSR hydration flicker by rendering a fallback structure until context initializes on client mount
  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#07030c] flex items-center justify-center">
        <div className="stars-overlay"></div>
        <div className="grid-overlay"></div>
        <div className="text-text-muted text-sm font-semibold tracking-widest uppercase animate-pulse">
          Loading World...
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Background elements */}
      <FloatingParticles />

      {!entered ? (
        <LandingScreen onEnter={() => setEntered(true)} />
      ) : (
        <main id="main-content">
          <AppHeader />
          
          <SearchHero
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />
          
          <PromptGallery
            searchQuery={searchQuery}
            activeCategory={activeCategory}
          />
          
          <Footer />
        </main>
      )}

      {/* Modals and Toasts overlays */}
      <PromptDetailModal />
      <CustomizeModal />
      <FollowPopupModal />
      <FeedbackModal />
      <AdminLoginModal />
      <AdminDashboardModal />
      
      <ToastContainer />
    </>
  );
}
