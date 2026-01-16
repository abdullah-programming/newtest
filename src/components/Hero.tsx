import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export const Hero = () => {
  const { t } = useTranslation();

  return (
    <section className="min-h-screen flex items-center justify-center relative pt-20 overflow-hidden">
       {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 text-center z-10 relative flex flex-col items-center">
        
        {/* HELLO, I'M */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-gray-400 tracking-[0.2em] mb-3 uppercase text-sm md:text-base font-light"
        >
          {t('hero.hello')}
        </motion.p>

        {/* Name */}
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] via-[#5c9dff] to-[#a78bfa] relative inline-block drop-shadow-[0_0_30px_rgba(0,212,255,0.2)]"
        >
          {t('hero.name')}
        </motion.h1>

        {/* Role Pill */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.3, duration: 0.6 }}
           className="mb-6"
        >
            <span className="px-6 py-2 rounded-full border border-primary/30 text-primary bg-primary/5 tracking-wider font-medium text-sm md:text-base shadow-[0_0_15px_rgba(0,212,255,0.1)]">
                {t('hero.developer')}
            </span>
        </motion.div>

        {/* Description */}
        <motion.p
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.4, duration: 0.6 }}
           className="max-w-2xl text-lg md:text-xl text-gray-400 font-light leading-relaxed mb-8"
        >
            {t('hero.description')}
        </motion.p>

        {/* Buttons */}
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-col md:flex-row gap-5 items-center justify-center mb-12"
        >
            <Link 
                to="/portfolio"
                className="bg-primary text-black px-8 py-3.5 rounded-full font-bold text-lg hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
                {t('hero.view_work')} <FaArrowRight className="text-sm" />
            </Link>
            
            <Link 
                to="/contact"
                className="bg-transparent border border-white/20 text-white px-8 py-3.5 rounded-full font-bold text-lg hover:bg-white/10 hover:border-white/40 transition-all duration-300"
            >
                {t('hero.contact_me')}
            </Link>
        </motion.div>
        
        {/* Scroll Indicator */}
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
            <span className="text-xs text-gray-500 tracking-widest uppercase animate-pulse">Scroll Down</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-primary/50 to-transparent"></div>
        </motion.div>
      </div>
    </section>
  );
};
