'use client'

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

export type Language = 'fr' | 'en';

const STORAGE_KEY = 'evoubap-lang';

// Pages qui existent dans les deux langues, chacune avec sa propre URL.
const HOME_PATHS: Record<Language, string> = { fr: '/', en: '/en' };
export const AI_PAGE_PATHS: Record<Language, string> = { fr: '/ia-sur-mesure', en: '/en/custom-ai' };

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  /** Lien vers l'accueil dans la langue courante, avec une ancre éventuelle. */
  homeHref: (hash?: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
  /**
   * Langue imposée par l'URL (accueil `/` ou `/en`). Changer de langue change
   * alors d'URL, pour que Google indexe chaque version séparément.
   * Sans cette prop, la langue vient du choix enregistré dans le navigateur.
   */
  urlLanguage?: Language;
  /** URL de la page courante dans chaque langue (par défaut : l'accueil). */
  pagePaths?: Record<Language, string>;
}

export const LanguageProvider = ({ children, urlLanguage, pagePaths = HOME_PATHS }: LanguageProviderProps) => {
  const router = useRouter();
  const [language, setLanguageState] = useState<Language>(urlLanguage ?? 'fr');

  useEffect(() => {
    if (urlLanguage) {
      document.documentElement.lang = urlLanguage;
      return;
    }
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'fr') {
      setLanguageState(stored);
      document.documentElement.lang = stored;
    }
  }, [urlLanguage]);

  const setLanguage = useCallback((lang: Language) => {
    localStorage.setItem(STORAGE_KEY, lang);
    if (urlLanguage) {
      if (lang !== urlLanguage) router.push(pagePaths[lang]);
      return;
    }
    setLanguageState(lang);
    document.documentElement.lang = lang;
  }, [router, urlLanguage, pagePaths]);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'fr' ? 'en' : 'fr');
  }, [language, setLanguage]);

  const homeHref = useCallback((hash?: string) => {
    const base = HOME_PATHS[urlLanguage ?? language];
    return hash ? `${base}#${hash}` : base;
  }, [urlLanguage, language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, homeHref }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
