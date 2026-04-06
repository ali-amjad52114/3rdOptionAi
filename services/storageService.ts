import { HistoryItem, SavedItem, User } from "../types";

const KEYS = {
  USER: 'third_option_user',
  HISTORY: 'third_option_history',
  SAVED: 'third_option_saved',
  THEME: 'third_option_theme',
};

const DEFAULT_USER: User = {
  name: "Guest User",
  plan: "Free Tier",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
};

export const storageService = {
  // Theme
  getTheme: (): 'dark' | 'light' => {
    const stored = localStorage.getItem(KEYS.THEME);
    if (stored === 'dark' || stored === 'light') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  },
  setTheme: (theme: 'dark' | 'light') => {
    localStorage.setItem(KEYS.THEME, theme);
  },

  // User
  getUser: (): User => {
    const stored = localStorage.getItem(KEYS.USER);
    return stored ? JSON.parse(stored) : DEFAULT_USER;
  },
  saveUser: (user: User) => {
    localStorage.setItem(KEYS.USER, JSON.stringify(user));
  },

  // History
  getHistory: (): HistoryItem[] => {
    const stored = localStorage.getItem(KEYS.HISTORY);
    return stored ? JSON.parse(stored) : [];
  },
  addToHistory: (item: HistoryItem) => {
    const history = storageService.getHistory();
    // Add to beginning, keep max 50
    const newHistory = [item, ...history].slice(0, 50);
    localStorage.setItem(KEYS.HISTORY, JSON.stringify(newHistory));
    return newHistory;
  },
  clearHistory: () => {
    localStorage.removeItem(KEYS.HISTORY);
    return [];
  },

  // Saved
  getSaved: (): SavedItem[] => {
    const stored = localStorage.getItem(KEYS.SAVED);
    return stored ? JSON.parse(stored) : [];
  },
  toggleSaved: (item: SavedItem): SavedItem[] => {
    const saved = storageService.getSaved();
    const existsIndex = saved.findIndex(s => s.option.id === item.option.id);
    
    let newSaved;
    if (existsIndex >= 0) {
      newSaved = saved.filter((_, i) => i !== existsIndex);
    } else {
      newSaved = [item, ...saved];
    }
    
    localStorage.setItem(KEYS.SAVED, JSON.stringify(newSaved));
    return newSaved;
  },
  isSaved: (optionId: string): boolean => {
    const saved = storageService.getSaved();
    return saved.some(s => s.option.id === optionId);
  }
};