import React from 'react';
import { Languages, Globe } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

interface LanguageSwitcherProps {
  variant?: 'header' | 'sidebar' | 'compact' | 'pill';
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  variant = 'header',
  className = '',
}) => {
  const { language, setLanguage } = useLanguage();

  if (variant === 'pill') {
    return (
      <div
        className={`inline-flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs font-semibold ${className}`}
        dir="ltr"
      >
        <button
          type="button"
          onClick={() => setLanguage('en')}
          className={`px-2.5 py-1 rounded-md transition cursor-pointer ${
            language === 'en'
              ? 'bg-white text-slate-900 shadow-xs font-bold'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          English
        </button>
        <button
          type="button"
          onClick={() => setLanguage('ar')}
          className={`px-2.5 py-1 rounded-md transition cursor-pointer ${
            language === 'ar'
              ? 'bg-blue-600 text-white shadow-xs font-bold'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          العربية
        </button>
      </div>
    );
  }

  if (variant === 'sidebar') {
    return (
      <div className={`p-3 bg-slate-50 rounded-xl border border-slate-200 ${className}`}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-1.5 rtl:space-x-reverse text-xs font-semibold text-slate-600">
            <Globe className="w-3.5 h-3.5 text-blue-600" />
            <span>{language === 'ar' ? 'اللغة / Language' : 'Language / اللغة'}</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-200/60 rounded-lg text-xs" dir="ltr">
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={`py-1.5 px-2 rounded-md font-semibold transition text-center cursor-pointer ${
              language === 'en'
                ? 'bg-white text-slate-900 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLanguage('ar')}
            className={`py-1.5 px-2 rounded-md font-semibold transition text-center cursor-pointer ${
              language === 'ar'
                ? 'bg-blue-600 text-white shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            العربية
          </button>
        </div>
      </div>
    );
  }

  // Header default variant
  return (
    <div
      className={`flex items-center bg-slate-100 hover:bg-slate-200/80 rounded-lg p-0.5 border border-slate-200/80 transition ${className}`}
      dir="ltr"
    >
      <button
        type="button"
        id="btn-lang-en"
        onClick={() => setLanguage('en')}
        className={`flex items-center space-x-1 px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
          language === 'en'
            ? 'bg-white text-slate-900 shadow-xs font-bold'
            : 'text-slate-600 hover:text-slate-900'
        }`}
        title="Switch to English"
      >
        <span>EN</span>
      </button>
      <span className="text-slate-300 text-xs select-none">|</span>
      <button
        type="button"
        id="btn-lang-ar"
        onClick={() => setLanguage('ar')}
        className={`flex items-center space-x-1 px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
          language === 'ar'
            ? 'bg-blue-600 text-white shadow-xs font-bold'
            : 'text-slate-600 hover:text-slate-900'
        }`}
        title="التبديل إلى العربية"
      >
        <span>العربية</span>
      </button>
    </div>
  );
};
