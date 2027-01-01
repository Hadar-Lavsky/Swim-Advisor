import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Youtube, Wrench, Video, Menu, X, User, LogOut, LogIn, Loader2, WavesLadder   } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import LanguageSwitcher from './LanguageSwitcher';
import logo from '../logo.png';
import { useLanguage } from '../contexts/LanguageContext';

const Navbar = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const { user, profile, signOut, signInWithGoogle } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  
  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/content', label: 'Content', icon: Youtube },
    { path: '/learn', label: 'Fixes', icon: Wrench },
    { path: '/exercise', label: 'Program', icon: WavesLadder  },
   // { path: '/analyze', label: 'Analyze', icon: Video },
  ];

  const isActive = (path) => location.pathname === path;

  // Mobile menu toggle
  const toggleMobileMenu = () => {
  setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
   
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/30 backdrop-blur-md shadow-lg border-b border-gray-200' 
        : 'bg-white shadow-lg border-b-4 border-swim-blue-500'
    }`}>
      <div className="container mx-auto px-4">
        <div className={`flex justify-between items-center transition-all duration-300 ${
          isScrolled ? 'py-2' : 'py-4'
        }`}>
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Swim Advisor" className={`flex-shrink-0 rounded-full transition-all duration-300 ${
              isScrolled ? 'h-8 w-8' : 'h-12 w-12'
            }`} />
            <div>
              <h1 className={`whitespace-nowrap font-bold text-penguin-dark transition-all duration-300 ${
                isScrolled ? 'text-xl' : 'text-xl sm:text-2xl'
              }`}>
                {t('Swim Advisor')}
              </h1>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-4">
            <div className="flex xl:gap-6">
              {navItems.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors duration-200 ${
                    isActive(path)
                      ? 'bg-swim-blue-100 text-swim-blue-700 border-2 border-swim-blue-300'
                      : 'text-gray-700 hover:text-swim-blue-600 hover:bg-swim-blue-50'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{t(label)}</span>
                </Link>
              ))}
            </div>

            {/* Language and Auth Buttons */}
            <div className="flex items-center gap-0 xl:gap-3 border-s border-gray-300 ps-2 xl:ps-4">
              <LanguageSwitcher />
              {user ? (
                <>
                  <Link 
                    to="/profile" 
                    className="flex items-center gap-2 text-gray-700 px-3 py-2 rounded-lg hover:bg-swim-blue-50 hover:text-swim-blue-600 transition-colors duration-200"
                  >
                    <User size={18} />
                    <span className="text-sm font-medium max-w-[6rem] xl:max-w-[10rem] truncate">{profile?.name || t('User')}</span>
                  </Link>
                  <button
                    onClick={async () => {
                      setIsSigningOut(true);
                      await signOut();
                      setIsSigningOut(false);
                    }}
                    disabled={isSigningOut}
                    className="flex items-center gap-1 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSigningOut ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <LogOut size={18} />
                    )}
                    <span className="text-sm">{t('Logout')}</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={signInWithGoogle}
                  className="flex items-center gap-2 px-4 py-2 bg-swim-blue-600 text-white rounded-lg hover:bg-swim-blue-700 transition"
                >
                  <LogIn size={18} />
                  <span className="font-medium">{t('Login')}</span>
                </button>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
<div className="lg:hidden flex items-center gap-2">
  <LanguageSwitcher />
  <button 
    onClick={toggleMobileMenu}
    aria-label={t('Menu')}
    aria-expanded={isMobileMenuOpen}
    className="text-gray-700 hover:text-swim-blue-600 transition-colors duration-200"
  >
    {isMobileMenuOpen ? (
      <X className="w-6 h-6" />
    ) : (
      <Menu className="w-6 h-6" />
    )}
  </button>
</div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden pb-4">
            <div className="flex flex-col space-y-2">
              {navItems.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  onClick={handleLinkClick}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors duration-200 ${
                    isActive(path)
                      ? 'bg-swim-blue-100 text-swim-blue-700 border-2 border-swim-blue-300'
                      : 'text-gray-700 hover:text-swim-blue-600 hover:bg-swim-blue-50'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{t(label)}</span>
                </Link>
              ))}

              {/* Mobile Auth Buttons */}
              <div className="border-t border-gray-300 pt-2 mt-2">
                {user ? (
                  <>
                    <Link 
                      to="/profile" 
                      onClick={handleLinkClick}
                      className="flex items-center gap-2 px-3 py-2 text-gray-700 hover:bg-swim-blue-50 hover:text-swim-blue-600 rounded-lg transition"
                    >
                      <User size={20} />
                      <span className="font-medium">{profile?.name || t('User')}</span>
                    </Link>
                    <button
                      onClick={async () => {
                        setIsSigningOut(true);
                        await signOut();
                        setIsSigningOut(false);
                        handleLinkClick();
                      }}
                      disabled={isSigningOut}
                      className="flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition w-full disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSigningOut ? (
                        <Loader2 size={20} className="animate-spin" />
                      ) : (
                        <LogOut size={20} />
                      )}
                      <span className="font-medium">{t('Logout')}</span>
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => {
                      signInWithGoogle();
                      handleLinkClick();
                    }}
                    className="flex items-center gap-2 px-3 py-2 bg-swim-blue-600 text-white rounded-lg hover:bg-swim-blue-700 transition"
                  >
                    <LogIn size={20} />
                    <span className="font-medium">{t('Login')}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;