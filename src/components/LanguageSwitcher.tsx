import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';

export const LanguageSwitcher = () => {
    const { i18n } = useTranslation();

    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng);
    };

    useEffect(() => {
        document.dir = i18n.dir();
    }, [i18n.language]);

    return (
        <div className="flex gap-2 text-xs md:text-sm font-mono items-center">
            {['en', 'ur', 'ar', 'hi'].map((lng) => (
                <button 
                    key={lng} 
                    onClick={() => changeLanguage(lng)}
                    className={`px-2 py-1 rounded transition-all duration-300 ${
                        i18n.language === lng 
                        ? 'bg-primary text-black font-bold shadow-[0_0_10px_rgba(0,212,255,0.5)]' 
                        : 'text-gray-400 hover:text-white hover:bg-white/10'
                    }`}
                >
                    {lng.toUpperCase()}
                </button>
            ))}
        </div>
    )
}
