import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className="bg-navy-950 border-t border-sky-300/20 mt-20 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 md:gap-8">
            <Link to="/about" className="text-sky-100/80 hover:text-white transition-colors text-sm">
              {t('About')}
            </Link>
            <Link to="/FAQ" className="text-sky-100/80 hover:text-white transition-colors text-sm">
              {t('FAQ')}
            </Link>
            <Link to="/privacy" className="text-sky-100/80 hover:text-white transition-colors text-sm">
              {t('Privacy Policy')}
            </Link>
            <Link to="/contact" className="text-sky-100/80 hover:text-white transition-colors text-sm">
              {t('Contact')}
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 pt-6 border-t border-sky-300/10 text-center">
          <p className="text-sky-100/60 text-sm">
            {t('© 2025 All rights reserved to Swim Advisor')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;