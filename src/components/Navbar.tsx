import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/Button';
import { PawPrint, Menu, X } from 'lucide-react';
import { Logo } from './ui/Logo';
import { useNavigate } from 'react-router-dom';
import { AuthModal } from './AuthModal';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Cómo funciona', href: '#how-it-works' },
    { name: 'Mapa', href: '#map' },
    { name: 'Rescates', href: '#rescues' },
    { name: 'Comunidad', href: '#community' },
  ];

  const openAuth = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-black/50 backdrop-blur-lg border-b border-white/10 shadow-xl' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => {
                navigate('/');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <Logo className="w-10 h-10 transform group-hover:scale-105 transition-transform" />
              <span className="text-2xl font-black tracking-tighter text-white">KIZUNA</span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-sm font-medium transition-colors text-kizuna-inactive hover:text-white"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <Button variant="ghost" onClick={() => openAuth('login')}>Iniciar sesión</Button>
              <Button glow onClick={() => openAuth('register')}>Registrarse</Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden text-kizuna-text-primary"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-4 right-4 mt-2 glass-panel rounded-2xl p-4 flex flex-col space-y-4"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-base font-medium text-kizuna-text-primary px-4 py-2 hover:bg-white/5 rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="h-px bg-white/10 my-2" />
            <Button variant="ghost" className="w-full justify-start" onClick={() => openAuth('login')}>Iniciar sesión</Button>
            <Button glow className="w-full" onClick={() => openAuth('register')}>Registrarse</Button>
          </motion.div>
        )}
      </motion.header>

      <AuthModal 
        isOpen={authModalOpen} 
        onClose={() => setAuthModalOpen(false)} 
        initialMode={authMode} 
      />
    </>
  );
};
