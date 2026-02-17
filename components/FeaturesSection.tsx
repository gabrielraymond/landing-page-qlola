/**
 * Features Section Component
 * 
 * Displays platform features with cards in a carousel/grid layout.
 * First card is unique with "What's New" style, others show feature images.
 */

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useScrollReveal } from '@/utils/useScrollReveal';

interface FeatureCard {
  id: number;
  type: 'whats-new' | 'feature';
  category?: string;
  title: string;
  description?: string;
  image?: string;
  buttonText?: string;
  icons?: Array<{ emoji: string; bgColor: string }>;
  bgColor?: string;
}

interface FeaturesSectionProps {
  title: string;
  cards: FeatureCard[];
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ title, cards }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollReveal(sectionRef, { threshold: 0.15 });

  // Update cards per view based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1); // Mobile: 1 card
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2); // Tablet: 2 cards
      } else {
        setCardsPerView(3); // Desktop: 3 cards
      }
    };

    handleResize(); // Initial check
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, cards.length - cardsPerView);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  return (
    <section 
      ref={sectionRef}
      className={`lp-py-12 md:lp-py-16 lg:lp-py-20 lp-px-4 md:lp-px-6 lg:lp-px-12 lp-bg-gray-50 lp-transition-all lp-duration-[900ms] lp-ease-out ${
        isVisible 
          ? 'lp-opacity-100 lp-scale-100' 
          : 'lp-opacity-0 lp-scale-90'
      }`}
      style={{ transformOrigin: 'center' }}
    >
      {/* Header */}
      <div className="lp-max-w-[1400px] lp-mx-auto lp-mb-8 md:lp-mb-10 lg:lp-mb-12">
        <div className="lp-flex lp-items-center lp-justify-between lp-gap-4">
          <h2 className="lp-text-2xl md:lp-text-3xl lg:lp-text-4xl xl:lp-text-5xl lp-font-normal lp-text-gray-900 lp-leading-tight">
            {title}
          </h2>
          
          {/* Navigation Buttons */}
          <div className="lp-flex lp-gap-2 md:lp-gap-3 lp-flex-shrink-0">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="lp-w-10 lp-h-10 md:lp-w-12 md:lp-h-12 lp-rounded-full lp-border-2 lp-border-gray-300 lp-flex lp-items-center lp-justify-center lp-transition-all hover:lp-border-blue-600 hover:lp-text-blue-600 disabled:lp-opacity-30 disabled:lp-cursor-not-allowed lp-bg-white"
              aria-label="Previous"
            >
              <svg className="lp-w-4 lp-h-4 md:lp-w-5 md:lp-h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              className="lp-w-10 lp-h-10 md:lp-w-12 md:lp-h-12 lp-rounded-full lp-border-2 lp-border-gray-300 lp-flex lp-items-center lp-justify-center lp-transition-all hover:lp-border-blue-600 hover:lp-text-blue-600 disabled:lp-opacity-30 disabled:lp-cursor-not-allowed lp-bg-white"
              aria-label="Next"
            >
              <svg className="lp-w-4 lp-h-4 md:lp-w-5 md:lp-h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Cards Container */}
      <div className="lp-max-w-[1400px] lp-mx-auto lp-overflow-hidden">
        <div 
          className="lp-flex lp-gap-4 md:lp-gap-5 lg:lp-gap-6 lp-transition-transform lp-duration-700 lp-ease-in-out"
          style={{ 
            transform: `translateX(calc(-${currentIndex * 100}% - ${currentIndex * (cardsPerView === 1 ? 16 : cardsPerView === 2 ? 20 : 24)}px))`
          }}
        >
          {cards.map((card) => (
            <div
              key={card.id}
              className="lp-flex-shrink-0"
              style={{ 
                width: cardsPerView === 1 
                  ? 'calc(100% - 0px)' 
                  : cardsPerView === 2 
                    ? 'calc(50% - 10px)' 
                    : 'calc(33.333% - 16px)'
              }}
            >
              {card.type === 'whats-new' ? (
                <WhatsNewCard card={card} />
              ) : (
                <FeatureCard card={card} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// What's New Card (First unique card)
const WhatsNewCard: React.FC<{ card: FeatureCard }> = ({ card }) => {
  return (
    <div 
      className="lp-relative lp-w-full lp-rounded-[24px] md:lp-rounded-[28px] lg:lp-rounded-[32px] lp-overflow-hidden lp-p-6 md:lp-p-8 lg:lp-p-10 lp-flex lp-flex-col lp-justify-between lp-shadow-xl lp-group lp-cursor-pointer"
      style={{ 
        aspectRatio: '420 / 540'
      }}
    >
      {/* Background - scales on hover */}
      <div 
        className="lp-absolute lp-inset-0 lp-transition-transform lp-duration-500 lp-ease-out group-hover:lp-scale-110"
        style={{ backgroundColor: card.bgColor || '#0059C9' }}
      />

      {/* Background Pattern - World Map with dots */}
      <div className="lp-absolute lp-inset-0 lp-opacity-20 lp-transition-transform lp-duration-500 lp-ease-out group-hover:lp-scale-110">
        <svg viewBox="0 0 420 540" className="lp-w-full lp-h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            {/* Dot pattern */}
            <pattern id="dots-pattern" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
              <circle cx="3" cy="3" r="1.5" fill="white" opacity="0.3"/>
            </pattern>
            {/* Gradient for map */}
            <linearGradient id="map-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="white" stopOpacity="0.15"/>
              <stop offset="100%" stopColor="white" stopOpacity="0.05"/>
            </linearGradient>
          </defs>
          
          {/* Dot background */}
          <rect width="420" height="540" fill="url(#dots-pattern)"/>
          
          {/* Simplified world map continents */}
          {/* Asia */}
          <path
            d="M 280,180 Q 320,160 350,180 L 370,200 Q 380,220 370,240 L 350,260 Q 330,270 310,260 L 290,240 Q 280,220 280,200 Z"
            fill="url(#map-gradient)"
            opacity="0.6"
          />
          {/* Europe */}
          <path
            d="M 200,160 Q 220,150 240,160 L 250,180 Q 255,200 245,210 L 230,220 Q 215,220 205,210 L 195,190 Q 195,170 200,160 Z"
            fill="url(#map-gradient)"
            opacity="0.6"
          />
          {/* Americas */}
          <path
            d="M 80,200 Q 100,180 120,190 L 130,220 Q 135,250 125,280 L 110,310 Q 95,320 80,310 L 70,280 Q 65,250 70,220 Z"
            fill="url(#map-gradient)"
            opacity="0.6"
          />
          {/* Africa */}
          <path
            d="M 200,240 Q 220,230 235,245 L 240,270 Q 240,295 230,310 L 215,320 Q 200,320 190,310 L 185,285 Q 185,260 200,240 Z"
            fill="url(#map-gradient)"
            opacity="0.6"
          />
          
          {/* Connection lines (curved paths) */}
          <path
            d="M 320,220 Q 280,200 240,220"
            stroke="white"
            strokeWidth="1"
            fill="none"
            opacity="0.3"
            strokeDasharray="4,4"
          />
          <path
            d="M 220,200 Q 180,220 140,240"
            stroke="white"
            strokeWidth="1"
            fill="none"
            opacity="0.3"
            strokeDasharray="4,4"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="lp-relative lp-z-10">
        <div className="lp-inline-flex lp-items-center lp-gap-2 lp-mb-4 md:lp-mb-5 lg:lp-mb-6">
          <span className="lp-w-1.5 lp-h-1.5 md:lp-w-2 md:lp-h-2 lp-bg-white lp-rounded-full"></span>
          <span className="lp-text-white lp-text-[10px] md:lp-text-xs lp-font-semibold lp-uppercase lp-tracking-[0.2em]">
            {card.category}
          </span>
        </div>
        
        <h3 className="lp-text-2xl md:lp-text-3xl lg:lp-text-4xl lp-font-normal lp-mb-4 md:lp-mb-5 lg:lp-mb-6 lp-leading-tight lp-max-w-[280px]">
          {card.title}
        </h3>
        
        <p className="lp-text-blue-100 lp-text-sm md:lp-text-base lp-leading-relaxed lp-max-w-[300px]">
          {card.description}
        </p>
      </div>

      {/* Floating Icons with hexagon shape and connection lines */}
      <div className="lp-absolute lp-right-4 md:lp-right-6 lg:lp-right-8 lp-bottom-12 md:lp-bottom-14 lg:lp-bottom-16 lp-z-10">
        {/* Connection lines between icons */}
        <svg className="lp-absolute lp-inset-0 lp-w-full lp-h-full lp-hidden md:lp-block" style={{ width: '200px', height: '300px', left: '-100px', top: '-150px' }}>
          {/* Line from icon 1 to icon 2 */}
          <path
            d="M 150,80 Q 170,120 150,160"
            stroke="white"
            strokeWidth="1.5"
            fill="none"
            opacity="0.4"
            strokeDasharray="6,6"
          />
          {/* Line from icon 2 to icon 3 */}
          <path
            d="M 150,180 Q 130,220 150,260"
            stroke="white"
            strokeWidth="1.5"
            fill="none"
            opacity="0.4"
            strokeDasharray="6,6"
          />
          {/* Small dots on lines */}
          <circle cx="150" cy="120" r="3" fill="white" opacity="0.6"/>
          <circle cx="150" cy="220" r="3" fill="white" opacity="0.6"/>
        </svg>

        {/* Icons container */}
        <div className="lp-relative lp-flex lp-flex-col lp-gap-3 md:lp-gap-4 lg:lp-gap-6">
          {card.icons?.map((icon, index) => (
            <div
              key={index}
              className="lp-relative lp-transition-transform lp-duration-300 hover:lp-scale-110"
              style={{ 
                animation: `float ${3 + index * 0.5}s ease-in-out infinite`,
                animationDelay: `${index * 0.3}s`
              }}
            >
              {/* Hexagon shape */}
              <div className="lp-relative lp-w-12 lp-h-12 md:lp-w-14 md:lp-h-14 lg:lp-w-16 lg:lp-h-16 lp-flex lp-items-center lp-justify-center">
                <svg viewBox="0 0 100 100" className="lp-absolute lp-inset-0 lp-w-full lp-h-full">
                  <polygon
                    points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5"
                    fill={icon.bgColor}
                    stroke="white"
                    strokeWidth="2"
                    opacity="0.95"
                  />
                </svg>
                <span className="lp-relative lp-z-10 lp-text-xl md:lp-text-2xl lg:lp-text-3xl">{icon.emoji}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Button */}
      <div className="lp-relative lp-z-10">
        <button className="lp-inline-flex lp-items-center lp-gap-2 lp-px-6 lp-py-2.5 md:lp-px-7 md:lp-py-3 lg:lp-px-8 lg:lp-py-3.5 lp-bg-transparent lp-text-white lp-border-2 lp-border-white lp-rounded-xl lp-font-semibold lp-text-sm md:lp-text-base lp-transition-all hover:lp-bg-white hover:lp-text-blue-700 hover:lp-shadow-lg">
          {card.buttonText}
          <svg className="lp-w-4 lp-h-4 md:lp-w-5 md:lp-h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Floating animation keyframes */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-12px);
          }
        }
      `}</style>
    </div>
  );
};

// Regular Feature Card
const FeatureCard: React.FC<{ card: FeatureCard }> = ({ card }) => {
  return (
    <div 
      className="lp-relative lp-w-full lp-rounded-[24px] md:lp-rounded-[28px] lg:lp-rounded-[32px] lp-overflow-hidden lp-group lp-cursor-pointer lp-shadow-xl"
      style={{ aspectRatio: '420 / 540' }}
    >
      {/* Image Section (Top 60%) - Always visible */}
      <div className="lp-absolute lp-top-0 lp-left-0 lp-right-0 lp-h-[60%]">
        {card.image && (
          <div className="lp-absolute lp-inset-0">
            <Image
              src={card.image}
              alt={card.title}
              fill
              className="lp-object-cover"
            />
          </div>
        )}
        {!card.image && (
          <div 
            className="lp-absolute lp-inset-0 lp-bg-gradient-to-br"
            style={{ 
              backgroundImage: `linear-gradient(135deg, ${card.bgColor || '#0059C9'} 0%, #003d8f 100%)`
            }}
          />
        )}
      </div>

      {/* Bottom Section - Slides up on hover */}
      <div 
        className="lp-absolute lp-bottom-0 lp-left-0 lp-right-0 lp-h-[40%] lp-p-6 md:lp-p-7 lg:lp-p-8 lp-flex lp-flex-col lp-justify-center lp-transition-all lp-duration-700 lp-ease-in-out group-hover:lp-h-full group-hover:lp-justify-between"
        style={{ backgroundColor: card.bgColor || '#0059C9' }}
      >
        {/* Normal state content */}
        <div className="lp-transition-all lp-duration-500 lp-ease-in-out group-hover:lp-opacity-0 group-hover:lp-translate-y-[-20px]">
          {card.category && (
            <p className="lp-text-blue-200 lp-text-[10px] md:lp-text-xs lp-font-semibold lp-uppercase lp-tracking-widest lp-mb-2 md:lp-mb-3">
              {card.category}
            </p>
          )}
          <h3 className="lp-text-white lp-text-lg md:lp-text-xl lg:lp-text-2xl lp-font-normal lp-leading-tight">
            {card.title}
          </h3>
        </div>

        {/* Hover state content */}
        <div className="lp-absolute lp-inset-0 lp-p-6 md:lp-p-7 lg:lp-p-8 lp-flex lp-flex-col lp-justify-between lp-opacity-0 lp-translate-y-[20px] group-hover:lp-opacity-100 group-hover:lp-translate-y-0 lp-transition-all lp-duration-700 lp-ease-out lp-delay-100">
          <div>
            {card.category && (
              <p className="lp-text-blue-200 lp-text-[10px] md:lp-text-xs lp-font-semibold lp-uppercase lp-tracking-widest lp-mb-3 md:lp-mb-4">
                {card.category}
              </p>
            )}
            <h3 className="lp-text-white lp-text-xl md:lp-text-2xl lg:lp-text-3xl lp-font-normal lp-leading-tight lp-mb-4 md:lp-mb-5 lg:lp-mb-6">
              {card.title}
            </h3>
            <p className="lp-text-blue-100 lp-text-xs md:lp-text-sm lp-leading-relaxed">
              {card.description || 'Access financial activities through a centralized dashboard built for operational clarity.'}
            </p>
          </div>

          {/* Button */}
          <div>
            <button className="lp-inline-flex lp-items-center lp-gap-2 lp-px-6 lp-py-2.5 md:lp-px-7 md:lp-py-3 lp-bg-transparent lp-text-white lp-border-2 lp-border-white lp-rounded-xl lp-font-semibold lp-text-sm lp-transition-all hover:lp-bg-white hover:lp-text-blue-700">
              Try Now
              <svg className="lp-w-4 lp-h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;
