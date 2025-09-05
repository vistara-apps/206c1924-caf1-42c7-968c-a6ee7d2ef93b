'use client';

interface LanguageSelectorProps {
  selectedLanguage: 'en' | 'es';
  onLanguageChange: (language: 'en' | 'es') => void;
  variant?: 'flagIcons';
}

export function LanguageSelector({ 
  selectedLanguage, 
  onLanguageChange, 
  variant = 'flagIcons' 
}: LanguageSelectorProps) {
  const languages = [
    { code: 'en' as const, name: 'English', flag: '🇺🇸' },
    { code: 'es' as const, name: 'Español', flag: '🇪🇸' },
  ];

  return (
    <div className="flex space-x-2">
      {languages.map((language) => (
        <button
          key={language.code}
          onClick={() => onLanguageChange(language.code)}
          className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
            selectedLanguage === language.code
              ? 'bg-primary text-white'
              : 'bg-gray-100 text-text-primary hover:bg-gray-200'
          }`}
        >
          {variant === 'flagIcons' && (
            <span className="text-lg">{language.flag}</span>
          )}
          <span className="text-sm font-medium">{language.name}</span>
        </button>
      ))}
    </div>
  );
}
