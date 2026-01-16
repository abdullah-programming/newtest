import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageSwitcher } from './LanguageSwitcher';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';

export const Header = () => {
    const { t } = useTranslation();
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: t('nav.about'), href: '/about' },
        { name: t('nav.skills'), href: '/skills' },
        { name: t('nav.portfolio'), href: '/portfolio' },
        { name: t('nav.certifications'), href: '/certifications' },
        { name: t('nav.contact'), href: '/contact' },
    ];

    return (
        <motion.header 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ease-out ${
                scrolled 
                ? 'bg-dark/80 backdrop-blur-xl py-6 border-b border-primary/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)]' 
                : 'bg-transparent py-4'
            }`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="text-3xl font-display font-bold text-primary tracking-tighter hover:scale-105 transition-transform duration-300">
                    MA
                </Link>
                
                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map(link => (
                        <Link 
                            key={link.name} 
                            to={link.href} 
                            className={`text-sm font-medium transition-colors relative group ${
                                location.pathname === link.href ? 'text-primary' : 'text-gray-300 hover:text-primary'
                            }`}
                        >
                            {link.name}
                            <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${
                                location.pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                            }`}></span>
                        </Link>
                    ))}
                    <div className="w-px h-6 bg-white/10 mx-2"></div>
                    <LanguageSwitcher />
                </nav>

                {/* Mobile Toggle */}
                <button 
                    className="md:hidden text-3xl text-primary" 
                    onClick={() => setMobileMenuOpen(true)}
                >
                    <HiMenuAlt3 />
                </button>
            </div>

            {/* Mobile Menu Overlay - Centered Popup */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl p-4"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        <motion.div 
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ type: "spring", duration: 0.5 }}
                            className="bg-dark/90 border border-primary/20 rounded-2xl p-8 w-full max-w-sm flex flex-col items-center gap-6 shadow-2xl relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                             <button 
                                onClick={() => setMobileMenuOpen(false)} 
                                className="absolute top-4 right-4 text-2xl text-white/50 hover:text-primary transition-colors"
                            >
                                <HiX />
                            </button>

                            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-4xl font-display font-bold text-primary mb-4">MA</Link>
                            
                            <nav className="flex flex-col items-center gap-6 w-full">
                                {navLinks.map(link => (
                                    <Link 
                                        key={link.name} 
                                        to={link.href} 
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={`text-xl font-medium transition-colors ${
                                            location.pathname === link.href ? 'text-primary' : 'text-gray-300 hover:text-white'
                                        }`}
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </nav>

                            <div className="pt-6 border-t border-white/10 w-full flex justify-center">
                                <LanguageSwitcher />
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
