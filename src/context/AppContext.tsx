'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Prompt, AdminSettings, Feedback, ModalType, Toast } from '../types';

const DEFAULT_PROMPTS: Prompt[] = [
  {
    id: "prompt_1",
    title: "Long Distance Love Flight Art",
    category: "long-distance",
    tags: ["love", "flight", "distance", "world-map", "aesthetic"],
    description: "Two lovers connected across the world via a glowing golden flight and soft red flowers.",
    imageUrl: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&auto=format&fit=crop&q=80",
    originalPrompt: "A stunning 4K realistic digital illustration, long-distance love story, a boy sitting in {boy_city} looking at his phone, and a girl sitting in {girl_city} looking at her phone, connected by a glowing golden trail of a flying flight with flying pink hearts and {flower_type}, backdrop is a starry night sky with a luminous world map overlay, highly detailed, aesthetic vibes, realistic art style, cinematic lighting --ar 16:9",
    customizationQuestions: [
      { placeholder: "{boy_city}", label: "Boy's City Name", defaultValue: "New York" },
      { placeholder: "{girl_city}", label: "Girl's City Name", defaultValue: "Tokyo" },
      { placeholder: "{flower_type}", label: "Flowing Flowers", defaultValue: "red roses" }
    ],
    copies: 245
  },
  {
    id: "prompt_2",
    title: "Realistic Pixar Style Couple Poster",
    category: "poster",
    tags: ["couple", "pixar-style", "3d", "love", "realistic"],
    description: "A beautiful 3D cartoon style realistic poster of a couple sitting on a giant cloud next to a window plane.",
    imageUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80",
    originalPrompt: "A beautiful 3D digital illustration, realistic 4K poster of a couple: a boy wearing a {boy_outfit} and a girl wearing a {girl_outfit}, sitting together on a soft fluffy cloud next to a window of a flying flight, holding hands, romantic expression, flowers and hearts flowing in the air, glowing {lighting_style} light, deep purple sky in the background, art style inspired by Disney Pixar, 8k resolution --ar 4:5",
    customizationQuestions: [
      { placeholder: "{boy_outfit}", label: "Boy's Clothing", defaultValue: "black hoodie" },
      { placeholder: "{girl_outfit}", label: "Girl's Clothing", defaultValue: "pink sweater" },
      { placeholder: "{lighting_style}", label: "Lighting Aura", defaultValue: "golden hours" }
    ],
    copies: 389
  },
  {
    id: "prompt_3",
    title: "Aesthetic Sunset Lovers Silhouette",
    category: "love",
    tags: ["sunset", "couple", "silhouette", "love", "aesthetic"],
    description: "Warm sunset silhouette of two lovers standing under a glowing arch of flowers.",
    imageUrl: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&auto=format&fit=crop&q=80",
    originalPrompt: "A scenic romantic digital art illustration of two lovers in silhouette standing under a beautiful glowing archway of {arch_flowers}, {sunset_colors} sunset sky, flying birds, gentle warm light rays, dreamy aesthetic style, highly detailed, realistic texture, 4K resolution --ar 16:9",
    customizationQuestions: [
      { placeholder: "{arch_flowers}", label: "Flowers on Arch", defaultValue: "red roses and white lilies" },
      { placeholder: "{sunset_colors}", label: "Sunset Sky Colors", defaultValue: "warm orange and deep magenta" }
    ],
    copies: 154
  },
  {
    id: "prompt_4",
    title: "Paper airplane Map Love Path",
    category: "long-distance",
    tags: ["flight", "paper-plane", "world-map", "love", "art"],
    description: "A world map with flight paths forming a giant heart, surrounded by spring flowers.",
    imageUrl: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&auto=format&fit=crop&q=80",
    originalPrompt: "An aesthetic realistic poster of a {table_material} background, a glowing paper world map resting on it, multiple golden glowing flight paths connecting various cities and forming a giant shining heart outline, red roses and {flower_type} flowing around the borders, magical atmosphere, warm cinematic lighting, high-detail texture --ar 16:9",
    customizationQuestions: [
      { placeholder: "{table_material}", label: "Table Background Material", defaultValue: "dark wooden table" },
      { placeholder: "{flower_type}", label: "Flowering Blossom Type", defaultValue: "pink cherry blossoms" }
    ],
    copies: 112
  },
  {
    id: "prompt_5",
    title: "Aesthetic Vintage Long Distance Love Letter",
    category: "aesthetic",
    tags: ["vintage", "love-letter", "rose", "aesthetic"],
    description: "A vintage letter written in cursive on a desk surrounded by petals and a flying paper plane.",
    imageUrl: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80",
    originalPrompt: "Flatlay aesthetic photo of a vintage love letter with elegant cursive handwriting, resting on a dark rustic table, surrounded by scattered {petal_color} rose petals, a single burning candle, a miniature brass compass, and a small {metal_type} paper airplane, soft warm shadows, romantic moody lighting, 4K realistic shot --ar 16:9",
    customizationQuestions: [
      { placeholder: "{petal_color}", label: "Rose Petals Color", defaultValue: "crimson red" },
      { placeholder: "{metal_type}", label: "Compass/Plane Metal", defaultValue: "antique gold" }
    ],
    copies: 98
  }
];

const DEFAULT_ADMIN: AdminSettings = {
  adminName: "MK PROMPTS WORLD",
  instaUsername: process.env.NEXT_PUBLIC_INSTAGRAM_USERNAME || "@mk_creative_art_17",
  instaLink: process.env.NEXT_PUBLIC_INSTAGRAM_LINK || "https://www.instagram.com/mk_creative_art_17?igsh=MTl5Y3d3eXNjeWtscQ==",
  instaFollowers: process.env.NEXT_PUBLIC_INSTAGRAM_FOLLOWERS || "120K followers",
  adminLogo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80"
};

interface AppContextProps {
  prompts: Prompt[];
  adminSettings: AdminSettings;
  visits: number;
  feedbacks: Feedback[];
  isLoggedIn: boolean;
  activeModal: ModalType;
  activePrompt: Prompt | null;
  customizedText: string;
  toasts: Toast[];
  mounted: boolean;
  
  incrementVisits: () => void;
  incrementCopy: (promptId: string) => void;
  addFeedback: (name: string, rating: number, comment: string) => void;
  deleteFeedbackAll: () => void;
  addPrompt: (promptObj: Prompt) => void;
  deletePrompt: (promptId: string) => void;
  saveAdminSettings: (settings: AdminSettings, newPass?: string) => void;
  showToast: (message: string) => void;
  removeToast: (id: string) => void;
  setModal: (modal: ModalType) => void;
  setActivePrompt: (prompt: Prompt | null) => void;
  setCustomizedText: (text: string) => void;
  logIn: (password: string) => boolean;
  logOut: () => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [adminSettings, setAdminSettings] = useState<AdminSettings>(DEFAULT_ADMIN);
  const [visits, setVisits] = useState<number>(0);
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [activeModal, setModal] = useState<ModalType>(null);
  const [activePrompt, setActivePrompt] = useState<Prompt | null>(null);
  const [customizedText, setCustomizedText] = useState<string>('');
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [mounted, setMounted] = useState<boolean>(false);

  // Initialize and load from LocalStorage
  useEffect(() => {
    try {
      // 1. Prompts
      const localPrompts = localStorage.getItem("mk_prompts");
      if (localPrompts) {
        setPrompts(JSON.parse(localPrompts));
      } else {
        setPrompts(DEFAULT_PROMPTS);
        localStorage.setItem("mk_prompts", JSON.stringify(DEFAULT_PROMPTS));
      }

      // 2. Admin Settings
      const localAdmin = localStorage.getItem("mk_admin");
      let adminObj = DEFAULT_ADMIN;
      if (localAdmin) {
        try {
          adminObj = JSON.parse(localAdmin);
          // Apply env overrides if they exist in the environment to keep local storage synced
          if (process.env.NEXT_PUBLIC_INSTAGRAM_LINK) {
            adminObj.instaLink = process.env.NEXT_PUBLIC_INSTAGRAM_LINK;
          }
          if (process.env.NEXT_PUBLIC_INSTAGRAM_USERNAME) {
            adminObj.instaUsername = process.env.NEXT_PUBLIC_INSTAGRAM_USERNAME;
          }
          if (process.env.NEXT_PUBLIC_INSTAGRAM_FOLLOWERS) {
            adminObj.instaFollowers = process.env.NEXT_PUBLIC_INSTAGRAM_FOLLOWERS;
          }
        } catch (e) {
          adminObj = DEFAULT_ADMIN;
        }
      }
      setAdminSettings(adminObj);
      localStorage.setItem("mk_admin", JSON.stringify(adminObj));

      // 3. Visits
      const localVisits = localStorage.getItem("mk_visits");
      const currentVisits = localVisits ? parseInt(localVisits, 10) + 1 : 1;
      setVisits(currentVisits);
      localStorage.setItem("mk_visits", currentVisits.toString());

      // 4. Feedbacks
      const localFeedbacks = localStorage.getItem("mk_feedbacks");
      if (localFeedbacks) {
        setFeedbacks(JSON.parse(localFeedbacks));
      } else {
        setFeedbacks([]);
        localStorage.setItem("mk_feedbacks", JSON.stringify([]));
      }

      // 5. Fallback session state (removed persistence)
    } catch (e) {
      console.warn("localStorage access is restricted. Falling back to memory storage.", e);
      setPrompts(DEFAULT_PROMPTS);
      setAdminSettings(DEFAULT_ADMIN);
      setVisits(1);
      setFeedbacks([]);
    }
    setMounted(true);
  }, []);

  const incrementVisits = () => {
    setVisits((prev) => {
      const updated = prev + 1;
      try {
        localStorage.setItem("mk_visits", updated.toString());
      } catch (e) {
        console.warn(e);
      }
      return updated;
    });
  };

  const incrementCopy = (promptId: string) => {
    setPrompts((prevPrompts) => {
      const updated = prevPrompts.map((p) =>
        p.id === promptId ? { ...p, copies: (p.copies || 0) + 1 } : p
      );
      try {
        localStorage.setItem("mk_prompts", JSON.stringify(updated));
      } catch (e) {
        console.warn(e);
      }
      return updated;
    });
  };

  const addFeedback = (name: string, rating: number, comment: string) => {
    const newFeedback: Feedback = {
      name: name.trim() || "Anonymous User",
      rating: Number(rating),
      comment: comment.trim() || "",
      date: new Date().toLocaleDateString()
    };
    setFeedbacks((prev) => {
      const updated = [...prev, newFeedback];
      try {
        localStorage.setItem("mk_feedbacks", JSON.stringify(updated));
      } catch (e) {
        console.warn(e);
      }
      return updated;
    });
  };

  const deleteFeedbackAll = () => {
    setFeedbacks([]);
    try {
      localStorage.setItem("mk_feedbacks", JSON.stringify([]));
    } catch (e) {
      console.warn(e);
    }
  };

  const addPrompt = (promptObj: Prompt) => {
    setPrompts((prev) => {
      const updated = [promptObj, ...prev];
      try {
        localStorage.setItem("mk_prompts", JSON.stringify(updated));
      } catch (e) {
        console.warn(e);
      }
      return updated;
    });
  };

  const deletePrompt = (promptId: string) => {
    setPrompts((prev) => {
      const updated = prev.filter((p) => p.id !== promptId);
      try {
        localStorage.setItem("mk_prompts", JSON.stringify(updated));
      } catch (e) {
        console.warn(e);
      }
      return updated;
    });
  };

  const saveAdminSettings = (settings: AdminSettings, newPass?: string) => {
    setAdminSettings(settings);
    try {
      localStorage.setItem("mk_admin", JSON.stringify(settings));
      if (newPass) {
        localStorage.setItem("mk_admin_password", newPass);
      }
    } catch (e) {
      console.warn(e);
    }
  };

  const showToast = (message: string) => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message }]);
    
    // Auto-remove toast after 3.8s
    setTimeout(() => {
      removeToast(id);
    }, 3800);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const logIn = (password: string): boolean => {
    try {
      const currentPassword = localStorage.getItem("mk_admin_password") || "mkloveart";
      if (password === currentPassword) {
        setIsLoggedIn(true);
        return true;
      }
    } catch (e) {
      // Fallback
      if (password === "mkloveart") {
        setIsLoggedIn(true);
        return true;
      }
    }
    return false;
  };

  const logOut = () => {
    setIsLoggedIn(false);
  };

  return (
    <AppContext.Provider
      value={{
        prompts,
        adminSettings,
        visits,
        feedbacks,
        isLoggedIn,
        activeModal,
        activePrompt,
        customizedText,
        toasts,
        mounted,
        incrementVisits,
        incrementCopy,
        addFeedback,
        deleteFeedbackAll,
        addPrompt,
        deletePrompt,
        saveAdminSettings,
        showToast,
        removeToast,
        setModal,
        setActivePrompt,
        setCustomizedText,
        logIn,
        logOut
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
