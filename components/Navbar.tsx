/**
 * Navbar Component
 * 
 * Navigation bar with logo, menu items, language selector, and auth buttons.
 * Supports sticky behavior when scrolling past hero section.
 * 
 * Validates Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 5.3, 8.2, 8.3
 */

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { NavbarConfig } from '../types/config';
import { LanguageManager, Language } from '../utils/languageManager';

interface NavbarProps {
  config: NavbarConfig;
  languageManager: LanguageManager;
  onLanguageChange: (lang: Language) => void;
  onLogin?: () => void;
  onRegister?: () => void;
}

/**
 * Navbar Component
 * 
 * Renders navigation bar with:
 * - Logo from config
 * - Menu items (Our Service, Our Clients, News, Contact Us, FAQ)
 * - Language selector (ID, EN, 中文)
 * - Login and Register buttons
 * - Sticky behavior when scrolling past hero section
 * - GSAP animation for sticky transition
 */
export const Navbar: React.FC<NavbarProps> = ({
  config,
  languageManager,
  onLanguageChange,
  onLogin,
  onRegister
}) => {
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const currentLanguage = languageManager.getLanguage();

  // Sticky behavior: scroll event listener
  useEffect(() => {
    const handleScroll = () => {
      // Detect threshold: viewport height (hero section height)
      const scrollThreshold = window.innerHeight;
      const scrollY = window.scrollY;

      // Toggle sticky state when scrolling past threshold
      if (scrollY > scrollThreshold && !isSticky) {
        setIsSticky(true);
        
        // GSAP animation: fade in + slide down
        if (navRef.current) {
          gsap.fromTo(
            navRef.current,
            {
              opacity: 0,
              y: -20
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              ease: 'power2.out'
            }
          );
        }
      } else if (scrollY <= scrollThreshold && isSticky) {
        setIsSticky(false);
      }
    };

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);

    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isSticky]);

  // Language selector functionality
  const handleLanguageSelect = (lang: Language) => {
    // Update language in language manager
    languageManager.setLanguage(lang);
    
    // Call onLanguageChange callback
    onLanguageChange(lang);
    
    // Update UI: close dropdown
    setIsLanguageDropdownOpen(false);
  };

  // Get logo URL with fallback
  const logoUrl = languageManager.getImageUrl(config.logo, 'logo');
  const logoAlt = config.logo?.fileData?.altText || 'Logo';

  // Get menu item texts
  const menuItems = [
    { key: 'our_service', text: languageManager.getText(config.our_service) },
    { key: 'our_clients', text: languageManager.getText(config.our_clients) },
    { key: 'news', text: languageManager.getText(config.news) },
    { key: 'contact_us', text: languageManager.getText(config.contact_us) },
    { key: 'faq', text: languageManager.getText(config.faq) }
  ];

  // Get button texts
  const loginText = languageManager.getText(config.login);
  const registerText = languageManager.getText(config.register);

  // Language options
  const languageOptions: { code: Language; label: string }[] = [
    { code: 'Bahasa', label: 'Bahasa Indonesia' },
    { code: 'English', label: 'English' },
    { code: 'Chinese', label: '中文' }
  ];

  const getCurrentLanguageLabel = () => {
    const option = languageOptions.find(opt => opt.code === currentLanguage);
    return option?.label || 'Bahasa Indonesia';
  };

  return (
    <nav 
      ref={navRef}
      className={`lp-w-full lp-transition-all lp-duration-300 ${
        isSticky 
          ? 'lp-fixed lp-top-0 lp-bg-white lp-shadow-md lp-z-50 lp-py-4 lp-px-8' 
          : 'lp-hidden'
      }`}
    >
      <div className="lp-max-w-7xl lp-mx-auto lp-flex lp-items-center lp-justify-between">
        {/* Logo - only show when sticky */}
        {isSticky && (
          <div className="lp-flex lp-items-center">
            <div className="lp-relative lp-w-48 lp-h-12">
              <Image
                src={logoUrl}
                alt={logoAlt}
                fill
                style={{ objectFit: 'contain' }}
                priority
              />
            </div>
          </div>
        )}

        {/* Menu Items - centered when not sticky, left when sticky */}
        <div className={`lp-hidden lg:lp-flex lp-gap-8 lp-items-center ${
          !isSticky ? 'lp-mx-auto' : ''
        }`}>
          {menuItems.map((item) => (
            <a
              key={item.key}
              href={`#${item.key}`}
              className={`lp-transition-colors lp-font-medium ${
                isSticky 
                  ? 'lp-text-gray-700 hover:lp-text-blue-600 lp-text-sm' 
                  : 'lp-text-white hover:lp-text-blue-200 lp-text-base'
              }`}
            >
              {item.text}
            </a>
          ))}
        </div>

        {/* Right Section: Language Selector + Auth Buttons */}
        <div className="lp-flex lp-items-center lp-gap-4">
          {/* Mobile Menu Button */}
          <button
            data-testid="mobile-menu-button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:lp-hidden lp-transition-colors ${
              isSticky 
                ? 'lp-text-gray-700 hover:lp-text-blue-600' 
                : 'lp-text-white hover:lp-text-blue-200'
            }`}
            aria-label="Toggle mobile menu"
          >
            <svg className="lp-w-6 lp-h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Language Selector */}
          <div className={`lp-relative lp-pl-4 ${
            isSticky ? 'lp-border-l lp-border-gray-300' : ''
          }`}>
            <button
              data-testid="language-selector"
              onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
              className={`lp-flex lp-items-center lp-gap-2 lp-transition-colors lp-font-medium ${
                isSticky 
                  ? 'lp-text-gray-700 hover:lp-text-blue-600 lp-text-sm' 
                  : 'lp-text-white hover:lp-text-blue-200 lp-text-base'
              }`}
              aria-label="Select language"
            >
              <span>{currentLanguage === 'Bahasa' ? 'ID' : currentLanguage === 'English' ? 'EN' : '中文'}</span>
              <svg
                className={`lp-w-4 lp-h-4 lp-transition-transform ${
                  isLanguageDropdownOpen ? 'lp-rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {/* Language Dropdown */}
            {isLanguageDropdownOpen && (
              <div className="lp-absolute lp-top-full lp-right-0 lp-mt-2 lp-bg-white lp-border lp-border-gray-200 lp-rounded-lg lp-shadow-lg lp-py-2 lp-min-w-[120px] lp-z-50">
                {languageOptions.map((option) => (
                  <button
                    key={option.code}
                    onClick={() => handleLanguageSelect(option.code)}
                    className={`lp-w-full lp-text-left lp-px-4 lp-py-2 lp-text-sm hover:lp-bg-gray-100 lp-transition-colors ${
                      currentLanguage === option.code
                        ? 'lp-text-blue-600 lp-font-semibold'
                        : 'lp-text-gray-700'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Auth Buttons - only show when sticky */}
          {isSticky && (
            <div className="lp-flex lp-gap-3 lp-hidden lg:lp-flex">
              <button
                onClick={onLogin}
                className="lp-px-4 lp-py-2 lp-text-blue-600 lp-border lp-border-blue-600 lp-rounded-lg hover:lp-bg-blue-50 lp-transition-colors lp-text-sm lp-font-medium"
              >
                {loginText}
              </button>
              <button
                onClick={onRegister}
                className="lp-px-4 lp-py-2 lp-bg-blue-600 lp-text-white lp-rounded-lg hover:lp-bg-blue-700 lp-transition-colors lp-text-sm lp-font-medium"
              >
                {registerText}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        data-testid="mobile-menu"
        className={`lg:lp-hidden lp-mt-4 lp-pt-4 lp-border-t lp-border-gray-200 ${
          isMobileMenuOpen ? 'lp-block' : 'lp-hidden'
        }`}
      >
        {/* Mobile Menu Items */}
        <div className="lp-flex lp-flex-col lp-gap-3 lp-mb-4">
          {menuItems.map((item) => (
            <a
              key={item.key}
              href={`#${item.key}`}
              className="lp-text-gray-700 hover:lp-text-blue-600 lp-transition-colors lp-text-sm lp-font-medium lp-py-2"
            >
              {item.text}
            </a>
          ))}
        </div>

        {/* Mobile Language Selector */}
        <div className="lp-mb-4">
          <div className="lp-text-sm lp-font-medium lp-text-gray-700 lp-mb-2">Language</div>
          <div className="lp-flex lp-gap-2">
            {languageOptions.map((option) => (
              <button
                key={option.code}
                onClick={() => handleLanguageSelect(option.code)}
                className={`lp-px-3 lp-py-1 lp-text-sm lp-rounded lp-transition-colors ${
                  currentLanguage === option.code
                    ? 'lp-bg-blue-600 lp-text-white'
                    : 'lp-bg-gray-100 lp-text-gray-700 hover:lp-bg-gray-200'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Auth Buttons */}
        <div className="lp-flex lp-flex-col lp-gap-2">
          <button
            onClick={onLogin}
            className="lp-w-full lp-px-4 lp-py-2 lp-text-blue-600 lp-border lp-border-blue-600 lp-rounded-lg hover:lp-bg-blue-50 lp-transition-colors lp-text-sm lp-font-medium"
          >
            {loginText}
          </button>
          <button
            onClick={onRegister}
            className="lp-w-full lp-px-4 lp-py-2 lp-bg-blue-600 lp-text-white lp-rounded-lg hover:lp-bg-blue-700 lp-transition-colors lp-text-sm lp-font-medium"
          >
            {registerText}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
