export interface Question {
  placeholder: string;
  label: string;
  defaultValue: string;
}

export interface Prompt {
  id: string;
  title: string;
  category: string;
  tags: string[];
  description: string;
  imageUrl: string;
  originalPrompt: string;
  customizationQuestions: Question[];
  copies: number;
}

export interface AdminSettings {
  adminName: string;
  instaUsername: string;
  instaLink: string;
  instaFollowers: string;
  adminLogo: string;
}

export interface Feedback {
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export type ModalType = 'detail' | 'customize' | 'feedback' | 'login' | 'dashboard' | 'follow' | null;

export interface Toast {
  id: string;
  message: string;
}
