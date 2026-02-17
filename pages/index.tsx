/**
 * Landing Page Index
 * 
 * Main page that loads configuration, manages language state,
 * and renders Navbar and HeroSection components.
 * 
 * Validates Requirements: 10.1, 10.2, 10.5
 */

import { useState, useEffect } from 'react';
import Head from 'next/head';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { FloatingChatButton } from '@/components/FloatingChatButton';
import { FeaturesSection } from '@/components/FeaturesSection';
import { AwardsSection } from '@/components/AwardsSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { InsightsSection } from '@/components/InsightsSection';
import { Footer } from '@/components/Footer';
import { FAQModal } from '@/components/FAQModal';
import { loadConfig, saveConfig, getDefaultConfig } from '@/utils/configManager';
import { LanguageManager, Language } from '@/utils/languageManager';
import { AppConfig } from '@/types/config';

export default function Home() {
  const [config, setConfig] = useState<AppConfig | null>(null);
  const [languageManager, setLanguageManager] = useState<LanguageManager | null>(null);
  const [currentLanguage, setCurrentLanguage] = useState<Language>('Bahasa');
  const [isFAQModalOpen, setIsFAQModalOpen] = useState(false);

  // Load configuration on mount
  useEffect(() => {
    // Load config from localStorage or use default
    const loadedConfig = loadConfig() || getDefaultConfig();
    setConfig(loadedConfig);

    // Initialize language manager with saved language
    const langManager = new LanguageManager(loadedConfig.state.selectedLanguage);
    setLanguageManager(langManager);
    setCurrentLanguage(langManager.getLanguage());
  }, []);

  // Handle language change
  const handleLanguageChange = (newLanguage: Language) => {
    if (!languageManager || !config) return;

    // Update language manager
    languageManager.setLanguage(newLanguage);
    setCurrentLanguage(newLanguage);

    // Update config and save to localStorage
    const updatedConfig: AppConfig = {
      ...config,
      state: {
        ...config.state,
        selectedLanguage: newLanguage
      }
    };
    setConfig(updatedConfig);
    saveConfig(updatedConfig);
  };

  // Handle login
  const handleLogin = (credentials: { corporateId: string; userId: string; password: string }) => {
    console.log('Login attempt:', credentials);
    // TODO: Implement actual login logic
  };

  // Handle sign up
  const handleSignUp = () => {
    console.log('Sign up clicked');
    // TODO: Implement actual sign up logic
  };

  // Handle navbar login button
  const handleNavbarLogin = () => {
    console.log('Navbar login clicked');
    // TODO: Implement actual login logic
  };

  // Handle navbar register button
  const handleNavbarRegister = () => {
    console.log('Navbar register clicked');
    // TODO: Implement actual register logic
  };

  // Handle chat button click
  const handleChatClick = () => {
    console.log('Chat button clicked');
    // TODO: Implement actual chat logic
  };

  // Show loading state while config is being loaded
  if (!config || !languageManager) {
    return (
      <>
        <Head>
          <title>Landing Page UI</title>
          <meta name="description" content="Reusable landing page components" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </Head>
        <main className="lp-min-h-screen lp-bg-gray-50 lp-flex lp-items-center lp-justify-center">
          <div className="lp-text-center">
            <div className="lp-animate-spin lp-rounded-full lp-h-12 lp-w-12 lp-border-b-2 lp-border-blue-600 lp-mx-auto"></div>
            <p className="lp-mt-4 lp-text-gray-600">Loading...</p>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Landing Page UI - Qlola by BRI</title>
        <meta name="description" content="Reusable landing page components with multi-language support" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main className="lp-min-h-screen lp-overflow-x-hidden">
        {/* Navbar - only shows when scrolled past hero */}
        <Navbar
          config={config.state.content['Navbar Section'].navbar_section.Navbar}
          languageManager={languageManager}
          onLanguageChange={handleLanguageChange}
          onLogin={handleNavbarLogin}
          onRegister={handleNavbarRegister}
        />

        {/* Hero Section with integrated navbar */}
        <HeroSection
          config={config.state.content['Hero Section']}
          navbarConfig={config.state.content['Navbar Section'].navbar_section.Navbar}
          languageManager={languageManager}
          onLanguageChange={handleLanguageChange}
          onLogin={handleLogin}
          onSignUp={handleSignUp}
          onNavbarLogin={handleNavbarLogin}
          onNavbarRegister={handleNavbarRegister}
        />

        {/* Features Section */}
        <FeaturesSection
          title="One platform for every business, every goal"
          cards={[
            {
              id: 1,
              type: 'whats-new',
              category: "WHAT'S NEW",
              title: 'LC Transaction Tracking Service',
              description: 'Designed to enable real-time monitoring of cross-border LC transactions, including status and documentation.',
              buttonText: 'Try Now',
              bgColor: '#0059C9',
              icons: [
                { emoji: '📍', bgColor: '#FFFFFF' },
                { emoji: '💳', bgColor: '#FFFFFF' },
                { emoji: '📄', bgColor: '#FFFFFF' }
              ]
            },
            {
              id: 2,
              type: 'feature',
              category: 'FUND TRANSFER & PAYROLL',
              title: 'Efficient Fund Management',
              description: 'Streamline your fund transfers and payroll processes with automated workflows and real-time tracking.',
              bgColor: '#0082E9',
              image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&q=80'
            },
            {
              id: 3,
              type: 'feature',
              category: 'FINANCIAL DASHBOARD',
              title: 'Centralized Financial Visibility',
              description: 'Access financial activities through a centralized dashboard built for operational clarity.',
              bgColor: '#0059C9',
              image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80'
            },
            {
              id: 4,
              type: 'feature',
              category: 'PAYMENT SOLUTIONS',
              title: 'Seamless Payment Processing',
              description: 'Process payments efficiently with our integrated payment solutions and multi-channel support.',
              bgColor: '#0082E9',
              image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80'
            },
            {
              id: 5,
              type: 'feature',
              category: 'ANALYTICS',
              title: 'Business Intelligence',
              description: 'Make data-driven decisions with comprehensive analytics and customizable reporting tools.',
              bgColor: '#0059C9',
              image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80'
            },
            {
              id: 6,
              type: 'feature',
              category: 'SECURITY',
              title: 'Advanced Security Features',
              description: 'Protect your business with enterprise-grade security, encryption, and compliance standards.',
              bgColor: '#0082E9',
              image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80'
            },
            {
              id: 7,
              type: 'feature',
              category: 'INTEGRATION',
              title: 'Easy System Integration',
              description: 'Connect seamlessly with your existing systems through our flexible API and integration tools.',
              bgColor: '#0059C9',
              image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80'
            },
            {
              id: 8,
              type: 'feature',
              category: 'SUPPORT',
              title: '24/7 Customer Support',
              description: 'Get help whenever you need it with our dedicated support team available around the clock.',
              bgColor: '#0082E9',
              image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80'
            }
          ]}
        />

        {/* Awards Section */}
        <AwardsSection
          heading="Reliable partner your business deserves"
          bgColor="#0059C9"
          awards={[
            {
              id: 1,
              title: 'Best Service Provider - Transaction Bank',
              subtitle: 'The Asset Triple A Treasurise Awards ASEAN/Australia 2025',
              description: ''
            },
            {
              id: 2,
              title: 'Best Service Provider - Trade Finance',
              subtitle: 'The Asset Triple A Treasurise Awards ASEAN/Australia 2025',
              description: ''
            },
            {
              id: 3,
              title: "Indonesia's Best Digital Bank",
              subtitle: 'Euromoney Award for Excellence 2025',
              description: ''
            }
          ]}
        />

        {/* Testimonials Section */}
        <TestimonialsSection
          bgColor="#0082E9"
          testimonials={[
            {
              id: 1,
              quote: 'Qlola simplifies trade finance digitalization by reducing physical documentation, enabling more efficient and environmentally friendly processes. Equipped with RMA check, Debit Advice download, and MT700 access.',
              industry: 'Pulp & Paper Industry',
              image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
              imageAlt: 'Modern office building'
            },
            {
              id: 2,
              quote: 'With Qlola, our international transactions have become faster and more secure. The platform provides real-time visibility into all our trade finance operations.',
              industry: 'Manufacturing Industry',
              image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
              imageAlt: 'Business office'
            },
            {
              id: 3,
              quote: 'The digital transformation of our trade finance processes has significantly reduced processing time and improved accuracy. Qlola is an essential tool for our business.',
              industry: 'Retail Industry',
              image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80',
              imageAlt: 'Corporate building'
            }
          ]}
        />

        {/* Insights Section */}
        <InsightsSection
          title="Latest Insights"
          bgColor="#F5F7FA"
          insights={[
            {
              id: 1,
              title: 'BRI Ranks No. 1 at the 2025 Euromoney Trade Finance Awards',
              category: 'News',
              date: 'Monday, 20 May 2025',
              time: '09:18 AM',
              image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
              imageAlt: 'Award ceremony'
            },
            {
              id: 2,
              title: 'Qlola by BRI Wins at the 2025 Indonesia Innovation Awards',
              category: 'News',
              date: 'Thursday, 6 November 2025',
              time: '10:16 AM',
              image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80',
              imageAlt: 'Innovation award'
            },
            {
              id: 3,
              title: 'Digital Transformation in Trade Finance: The Future is Now',
              category: 'News',
              date: 'Friday, 15 December 2025',
              time: '02:30 PM',
              image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&q=80',
              imageAlt: 'Digital transformation'
            },
            {
              id: 4,
              title: 'How Qlola Streamlines Cross-Border Transactions',
              category: 'News',
              date: 'Tuesday, 10 January 2026',
              time: '11:45 AM',
              image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
              imageAlt: 'Business meeting'
            }
          ]}
        />

        {/* Footer */}
        <Footer
          bgColor="#1B50B6"
          headOffice={{
            address: 'Jl. Jenderal Sudirman Kav. 44-46, Jakarta 10210, Indonesia',
            phone: '1500001',
            email: 'Qlola@bri.co.id'
          }}
          aboutLinks={[
            { label: 'FAQ', href: '/faq', external: true },
            { label: 'Contact Us', href: '/contact', external: true },
            { label: 'Privacy Policy', href: '/privacy', external: true }
          ]}
          licensingText="BRI is licensed and supervised by the Financial Services Authority (OJK) and is a member of the Indonesia Deposit Insurance Corporation (LPS). Deposits are guaranteed up to IDR 2 billion per customer per bank. For the latest guaranteed interest rate, please"
          licensingLinkText="visit here"
          licensingLinkHref="https://www.bri.co.id"
          copyright="© 2026 PT. Bank Rakyat Indonesia (Persero) Tbk. | All Rights Reserved."
          onFAQClick={() => setIsFAQModalOpen(true)}
        />

        {/* FAQ Modal */}
        <FAQModal
          isOpen={isFAQModalOpen}
          onClose={() => setIsFAQModalOpen(false)}
        />

        {/* Floating Chat Button */}
        <FloatingChatButton onClick={handleChatClick} />
      </main>
    </>
  );
}
