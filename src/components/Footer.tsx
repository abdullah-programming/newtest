import { FaGithub, FaInstagram, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

export const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="py-8 bg-black border-t border-white/10 relative overflow-hidden backdrop-blur-md">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-500 text-sm font-mono">
                © {new Date().getFullYear()} Abdullah. {t('footer.rights')}
            </div>
            
            <div className="flex gap-6">
                <a 
                    href="https://github.com/abdullah-programming" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-gray-400 hover:text-white hover:scale-110 transition-all text-xl"
                    aria-label="GitHub"
                >
                    <FaGithub />
                </a>
                <a 
                    href="https://instagram.com/abdullah.programming" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-gray-400 hover:text-[#E1306C] hover:scale-110 transition-all text-xl"
                    aria-label="Instagram"
                >
                    <FaInstagram />
                </a>
                <a 
                    href="https://linkedin.com/in/abdullah-programming" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-gray-400 hover:text-[#0077b5] hover:scale-110 transition-all text-xl"
                    aria-label="LinkedIn"
                >
                    <FaLinkedin />
                </a>
                <a 
                    href="mailto:m.abdullah142@hotmail.com" 
                    className="text-gray-400 hover:text-primary hover:scale-110 transition-all text-xl"
                    aria-label="Email"
                >
                    <FaEnvelope />
                </a>
            </div>
        </div>
    </footer>
  );
};
