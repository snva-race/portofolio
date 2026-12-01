import { useEffect, useState, type ReactNode } from 'react';
import { LanguageContext, type Language } from '../hooks/useLanguage';

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate: {
        TranslateElement: new (
          options: { pageLanguage: string; includedLanguages: string; autoDisplay: boolean },
          elementId: string
        ) => void;
      };
    };
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('app_lang') as Language | null;
    return saved === 'id' || saved === 'en' ? saved : 'en';
  });

  useEffect(() => {
    window.googleTranslateElementInit = () => {
      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: 'en,id',
            autoDisplay: false,
          },
          'google_translate_element'
        );
      }
    };

    if (!document.getElementById('google-translate-script')) {
      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const applyTranslation = (targetLang: Language) => {
    const cookieValue = targetLang === 'id' ? '/en/id' : '/en/en';
    document.cookie = `googtrans=${cookieValue}; path=/`;
    document.cookie = `googtrans=${cookieValue}; domain=${window.location.hostname}; path=/`;

    const selectEl = document.querySelector('.goog-te-combo') as HTMLSelectElement | null;
    if (selectEl) {
      selectEl.value = targetLang;
      selectEl.dispatchEvent(new Event('change'));
    } else {
      window.location.reload();
    }
  };

  const toggleLanguage = () => {
    const nextLang: Language = lang === 'en' ? 'id' : 'en';
    setLang(nextLang);
    localStorage.setItem('app_lang', nextLang);
    applyTranslation(nextLang);
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage }}>
      <div id="google_translate_element" className="hidden" />
      {children}
    </LanguageContext.Provider>
  );
}