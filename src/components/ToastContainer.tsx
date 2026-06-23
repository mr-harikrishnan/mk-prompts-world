'use client';

import React, { useEffect, useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Toast } from '@/types';

function ToastItem({ toast }: { toast: Toast }) {
  const { removeToast } = useApp();
  const [fadeAway, setFadeAway] = useState(false);

  useEffect(() => {
    // Start fade out animation after 3.5s
    const fadeTimer = setTimeout(() => {
      setFadeAway(true);
    }, 3500);

    // Completely remove toast after 3.8s (3.5s display + 300ms fade)
    const removeTimer = setTimeout(() => {
      removeToast(toast.id);
    }, 3800);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [toast, removeToast]);

  return (
    <div className={`toast ${fadeAway ? 'toast-fade-out' : ''}`}>
      <span>{toast.message}</span>
    </div>
  );
}

export default function ToastContainer() {
  const { toasts } = useApp();

  return (
    <div id="toast-container" className="toast-container">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>
  );
}
