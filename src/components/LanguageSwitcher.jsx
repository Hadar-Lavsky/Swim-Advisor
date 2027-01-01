import React from 'react';
import { Languages } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

// Shows the language you can switch to, written in that language
const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage();
  const next = language === 'he' ? 'en' : 'he';
  const label = next === 'he' ? 'עברית' : 'English';

  return (
    <button
      type="button"
      lang={next}
      aria-label={label}
      onClick={() => setLanguage(next)}
      className="flex items-center gap-1 px-3 py-2 text-sky-100 hover:text-white hover:bg-white/10 rounded-lg transition-colors duration-200"
    >
      <Languages size={18} aria-hidden="true" />
      <span className="hidden min-[360px]:inline text-sm font-medium">{label}</span>
    </button>
  );
};

export default LanguageSwitcher;
