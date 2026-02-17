/**
 * Hero Section Component
 * 
 * Layout container that combines Hero Picture and Hero Login components.
 * Uses responsive layout that adapts from vertical stack on mobile
 * to side-by-side layout on desktop.
 * 
 * Validates Requirements: 3.1, 3.2, 3.3, 3.4, 3.5
 */

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { HeroPicture } from './HeroPicture';
import { HeroLogin, LoginCredentials } from './HeroLogin';
import { AppConfig } from '../types/config';
import { LanguageManager, Language } from '../utils/languageManager';

interface HeroSectionProps {
  config: AppConfig['state']['content']['Hero Section'];
  navbarConfig: AppConfig['state']['content']['Navbar Section']['navbar_section']['Navbar'];
  languageManager: LanguageManager;
  onLanguageChange: (lang: Language) => void;
  onLogin?: (credentials: LoginCredentials) => void;
  onSignUp?: () => void;
  onNavbarLogin?: () => void;
  onNavbarRegister?: () => void;
}

/**
 * HeroSection Component
 * 
 * Renders the main hero section with picture on the left and login form on the right.
 * Responsive layout: vertical stack on mobile, side-by-side on desktop.
 */
export const HeroSection: React.FC<HeroSectionProps> = ({
  config,
  navbarConfig,
  languageManager,
  onLanguageChange,
  onLogin,
  onSignUp
}) => {
  const heroLoginRef = useRef<HTMLDivElement>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const heroPictureConfig = config.hero_section_image.HeroSectionImage;
  const heroLoginConfig = config.hero_section_login.Login;

  // GSAP animation for Hero Login wrapper - slide from right to left (desktop only)
  useEffect(() => {
    if (!heroLoginRef.current) return;

    // Only animate on desktop
    if (window.innerWidth >= 1024) {
      try {
        gsap.fromTo(
          heroLoginRef.current,
          {
            x: 100,
            opacity: 0
          },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out'
          }
        );
      } catch (error) {
        console.error('Error initializing HeroLogin animation:', error);
      }
    }
  }, []);

  // Get current language
  const currentLanguage = languageManager.getLanguage();

  // Language options
  const languageOptions: { code: Language; label: string }[] = [
    { code: 'Bahasa', label: 'ID' },
    { code: 'English', label: 'EN' },
    { code: 'Chinese', label: '中文' }
  ];

  // Get menu item texts
  const menuItems = [
    { key: 'services', text: languageManager.getText(navbarConfig.our_service) },
    { key: 'clients', text: languageManager.getText(navbarConfig.our_clients) },
    { key: 'insights', text: languageManager.getText(navbarConfig.news) },
    { key: 'contact', text: languageManager.getText(navbarConfig.contact_us) },
    { key: 'faq', text: languageManager.getText(navbarConfig.faq) }
  ];

  return (
    <section 
      data-testid="hero-section" 
      className="lp-min-h-screen lp-flex lp-flex-col lp-relative lp-overflow-hidden"
      style={{ backgroundColor: '#1B50B6' }}
    >
      {/* Mobile Navbar - only visible on mobile */}
      <div className="lg:lp-hidden lp-py-4 lp-px-6 lp-relative">
        <div className="lp-flex lp-items-center lp-justify-between">
          {/* Hamburger Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lp-text-white lp-p-2"
            aria-label="Toggle menu"
          >
            <svg className="lp-w-6 lp-h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          {/* Language Dropdown */}
          <div className="lp-relative">
            <button
              onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
              className="lp-flex lp-items-center lp-gap-2 lp-text-white lp-text-sm lp-font-medium lp-px-3 lp-py-2 lp-rounded-lg lp-bg-white/10 lp-backdrop-blur-sm lp-border lp-border-white/20"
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Language Dropdown Menu */}
            {isLanguageDropdownOpen && (
              <div className="lp-absolute lp-top-full lp-right-0 lp-mt-2 lp-bg-white lp-rounded-lg lp-shadow-lg lp-py-2 lp-min-w-[100px] lp-z-50">
                {languageOptions.map((option) => (
                  <button
                    key={option.code}
                    onClick={() => {
                      onLanguageChange(option.code);
                      setIsLanguageDropdownOpen(false);
                    }}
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
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="lp-absolute lp-top-full lp-left-0 lp-right-0 lp-bg-white/95 lp-backdrop-blur-md lp-shadow-lg lp-py-4 lp-px-6 lp-z-40 lp-mx-4 lp-rounded-lg lp-mt-2">
            {menuItems.map((item) => (
              <a
                key={item.key}
                href={`#${item.key}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="lp-block lp-py-3 lp-text-gray-700 hover:lp-text-blue-600 lp-transition-colors lp-text-sm lp-font-medium lp-border-b lp-border-gray-100 last:lp-border-0"
              >
                {item.text}
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Desktop Layout - side by side */}
      <div className="lp-hidden lg:lp-flex lp-flex-1">
        {/* Left Column - Hero Picture with Navbar (55%) */}
        <div className="lp-relative lp-flex lp-flex-col lp-w-[55%]">
          {/* Navbar - only in left column on desktop */}
          <div className="lp-absolute lp-top-0 lp-left-0 lp-right-0 lp-z-20 lp-py-6 lp-px-8">
            <div className="lp-flex lp-items-center lp-justify-between">
              {/* Menu Items */}
              <div className="lp-flex lp-gap-6 lp-items-center">
                {menuItems.map((item) => (
                  <a
                    key={item.key}
                    href={`#${item.key}`}
                    className="lp-text-white hover:lp-text-blue-200 lp-transition-colors lp-text-sm lp-font-medium"
                  >
                    {item.text}
                  </a>
                ))}
              </div>

              {/* Language Selector */}
              <div className="lp-flex lp-items-center lp-gap-3 lp-ml-auto">
                {languageOptions.map((option, index) => (
                  <React.Fragment key={option.code}>
                    <button
                      onClick={() => onLanguageChange(option.code)}
                      className={`lp-transition-colors lp-text-sm lp-font-medium ${
                        currentLanguage === option.code
                          ? 'lp-text-white'
                          : 'lp-text-white/60 hover:lp-text-white'
                      }`}
                    >
                      {option.label}
                    </button>
                    {index < languageOptions.length - 1 && (
                      <span className="lp-text-white/40">|</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Hero Picture */}
          <div className="lp-flex lp-items-center lp-justify-center lp-p-8 lg:lp-p-12 lp-flex-1">
            <HeroPicture 
              config={heroPictureConfig}
              languageManager={languageManager}
            />
          </div>
        </div>

        {/* Right Column - Hero Login (45%) */}
        <div 
          ref={heroLoginRef}
          className="lp-flex lp-flex-col lp-justify-center lp-items-center lp-bg-white lp-rounded-tl-[60px] lp-rounded-bl-[60px] lp-p-8 lg:lp-p-12 lp-w-[45%]"
        >
          <HeroLogin
            config={heroLoginConfig}
            languageManager={languageManager}
            onLogin={onLogin}
            onSignUp={onSignUp}
          />
        </div>
      </div>

      {/* Mobile Layout - vertical stack */}
      <div className="lg:lp-hidden lp-flex lp-flex-col lp-flex-1">
        {/* Hero Picture - peek from top with decorative elements */}
        <div className="lp-relative lp-overflow-hidden" style={{ height: '22vh' }}>
          {/* Decorative boxes - larger and more visible */}
          <div className="lp-absolute lp-inset-0 lp-flex lp-items-center lp-justify-center lp-opacity-25">
            {/* Large box */}
            <div 
              className="lp-absolute lp-rounded-[40px]"
              style={{
                width: '320px',
                height: '320px',
                backgroundColor: '#307FE2',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -5%)'
              }}
            />
            {/* Medium box */}
            <div 
              className="lp-absolute lp-rounded-[30px]"
              style={{
                width: '240px',
                height: '240px',
                backgroundColor: '#4EC8EC',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -5%)'
              }}
            />
          </div>

          {/* Building image - centered, not cut off */}
          <div className="lp-absolute lp-inset-0 lp-flex lp-items-center lp-justify-center">
            <div className="lp-relative" style={{ width: '380px', height: '280px' }}>
              <Image
                src="/gedung-bri.png"
                alt="Building"
                fill
                style={{ objectFit: 'contain' }}
              />
            </div>
          </div>
        </div>

        {/* Hero Login - flexible height with scroll, ensure Sign Up visible */}
        <div className="lp-bg-white lp-rounded-t-[40px] lp-flex lp-flex-col lp-px-6 lp-py-4 lp-overflow-y-auto lp-flex-1">
          <div className="lp-max-w-sm lp-mx-auto lp-w-full lp-flex lp-flex-col lp-min-h-full">
            <HeroLogin
              config={heroLoginConfig}
              languageManager={languageManager}
              onLogin={onLogin}
              onSignUp={onSignUp}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
