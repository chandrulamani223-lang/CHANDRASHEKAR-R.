import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, UserProfile, UserRole } from '../types';

interface Translations {
  tagline: string;
  home: string;
  aiAssistant: string;
  farmerCentre: string;
  educationCentre: string;
  employmentCentre: string;
  governmentSchemes: string;
  businessToolkit: string;
  smartCalculators: string;
  community: string;
  localServices: string;
  founder: string;
  admin: string;
  signIn: string;
  signOut: string;
  searchPlaceholder: string;
  freePublicAccess: string;
  verifiedGovtInfo: string;
  karnatakaAndIndia: string;
  saveBookmark: string;
  saved: string;
}

const UI_TEXT: Record<Language, Translations> = {
  en: {
    tagline: 'Connecting People, Empowering Villages, Building a Smarter Future.',
    home: 'Home',
    aiAssistant: 'AI Assistant',
    farmerCentre: 'Farmer Centre',
    educationCentre: 'Education',
    employmentCentre: 'Jobs & Careers',
    governmentSchemes: 'Govt Schemes',
    businessToolkit: 'Business Toolkit',
    smartCalculators: 'Calculators',
    community: 'Community',
    localServices: 'Local Directory',
    founder: 'Founder & Vision',
    admin: 'Admin Console',
    signIn: 'Sign In',
    signOut: 'Sign Out',
    searchPlaceholder: 'Search schemes, crop guides, scholarships, jobs, calculators...',
    freePublicAccess: '100% Free Public Platform',
    verifiedGovtInfo: 'Verified Government Portals',
    karnatakaAndIndia: 'Serving Rural Karnataka & India',
    saveBookmark: 'Save',
    saved: 'Saved',
  },
  kn: {
    tagline: 'ಜನರನ್ನು ಸಂಪರ್ಕಿಸುವುದು, ಹಳ್ಳಿಗಳನ್ನು ಸಶಕ್ತಗೊಳಿಸುವುದು, ಸ್ಮಾರ್ಟ್ ಭವಿಷ್ಯವನ್ನು ನಿರ್ಮಿಸುವುದು.',
    home: 'ಮುಖಪುಟ',
    aiAssistant: 'ಎಐ ಸಹಾಯಕ',
    farmerCentre: 'ರೈತ ಕೇಂದ್ರ',
    educationCentre: 'ಶಿಕ್ಷಣ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ',
    employmentCentre: 'ಉದ್ಯೋಗ ಮಾಹಿತಿ',
    governmentSchemes: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
    businessToolkit: 'ವ್ಯಾಪಾರ ಪರಿಕರಗಳು',
    smartCalculators: 'ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗಳು',
    community: 'ಸಮುದಾಯ ಚರ್ಚೆ',
    localServices: 'ಸ್ಥಳೀಯ ಸೇವೆಗಳು',
    founder: 'ಸಂಸ್ಥಾಪಕರ ದೃಷ್ಟಿಕೋನ',
    admin: 'ನಿರ್ವಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    signIn: 'ಲಾಗಿನ್',
    signOut: 'ಲಾಗ್‌ಔಟ್',
    searchPlaceholder: 'ಯೋಜನೆಗಳು, ಬೆಳೆ ಮಾಹಿತಿ, ವಿದ್ಯಾರ್ಥಿವೇತನ, ಉದ್ಯೋಗಗಳನ್ನು ಹುಡುಕಿ...',
    freePublicAccess: '100% ಉಚಿತ ಸಾರ್ವಜನಿಕ ವೇದಿಕೆ',
    verifiedGovtInfo: 'ಸರ್ಕಾರದಿಂದ ಪರಿಶೀಲಿಸಲ್ಪಟ್ಟ ಮಾಹಿತಿ',
    karnatakaAndIndia: 'ಗ್ರಾಮೀಣ ಕರ್ನಾಟಕ ಮತ್ತು ಭಾರತದ ಸೇವೆ',
    saveBookmark: 'ಉಳಿಸಿ',
    saved: 'ಉಳಿಸಲಾಗಿದೆ',
  },
  hi: {
    tagline: 'लोगों को जोड़ना, गांवों को सशक्त बनाना, एक बेहतर भविष्य का निर्माण करना।',
    home: 'होम',
    aiAssistant: 'एआई सहायक',
    farmerCentre: 'किसान केंद्र',
    educationCentre: 'शिक्षा एवं छात्रवृत्ति',
    employmentCentre: 'रोजगार व करियर',
    governmentSchemes: 'सरकारी योजनाएं',
    businessToolkit: 'व्यापार टूलकिट',
    smartCalculators: 'कैलकुलेटर',
    community: 'समुदाय मंच',
    localServices: 'स्थानीय सेवाएं',
    founder: 'संस्थापक और विजन',
    admin: 'व्यवस्थापक कंसोल',
    signIn: 'लॉग इन',
    signOut: 'लॉग आउट',
    searchPlaceholder: 'सरकारी योजनाएं, फसल सलाह, छात्रवृत्ति, नौकरी खोजें...',
    freePublicAccess: '100% नि:शुल्क सार्वजनिक मंच',
    verifiedGovtInfo: 'सत्यापित सरकारी स्रोत',
    karnatakaAndIndia: 'ग्रामीण भारत और कर्नाटक की सेवा में',
    saveBookmark: 'सहेजें',
    saved: 'सहेजा गया',
  },
};

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  currentUser: UserProfile | null;
  loginAs: (role: UserRole, isFounder?: boolean) => void;
  logout: () => void;
  bookmarks: string[];
  toggleBookmark: (id: string) => void;
  isBookmarked: (id: string) => boolean;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  openAuthModal: boolean;
  setOpenAuthModal: (open: boolean) => void;
  t: Translations;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('smartvillage_lang') as Language) || 'en';
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('smartvillage_theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('smartvillage_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem('smartvillage_bookmarks');
    return saved ? JSON.parse(saved) : ['gruha-lakshmi', 'pm-kisan', 'kpsc-sda-fda'];
  });

  const [activeTab, setActiveTab] = useState<string>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openAuthModal, setOpenAuthModal] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('smartvillage_lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('smartvillage_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const loginAs = (role: UserRole, isFounder: boolean = false) => {
    const user: UserProfile = {
      id: isFounder ? 'founder-chandru' : `user-${Date.now()}`,
      name: isFounder ? 'Chandru Lamani' : role === 'farmer' ? 'Ramesh Patil' : role === 'student' ? 'Pooja Naik' : 'Anand Kumar',
      email: isFounder ? 'chandrulamani792@gmail.com' : `${role}@smartvillage.in`,
      role: isFounder ? 'admin' : role,
      language,
      district: 'Dharwad',
      state: 'Karnataka',
      isFounder,
    };
    setCurrentUser(user);
    localStorage.setItem('smartvillage_user', JSON.stringify(user));
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('smartvillage_user');
    if (activeTab === 'admin') {
      setActiveTab('home');
    }
  };

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => {
      const updated = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      localStorage.setItem('smartvillage_bookmarks', JSON.stringify(updated));
      return updated;
    });
  };

  const isBookmarked = (id: string) => bookmarks.includes(id);

  const t = UI_TEXT[language] || UI_TEXT.en;

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        theme,
        toggleTheme,
        currentUser,
        loginAs,
        logout,
        bookmarks,
        toggleBookmark,
        isBookmarked,
        activeTab,
        setActiveTab,
        searchQuery,
        setSearchQuery,
        openAuthModal,
        setOpenAuthModal,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
