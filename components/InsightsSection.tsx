/**
 * Insights Section Component
 * 
 * Displays latest news and insights in a carousel format
 * with image, title, category badge, and timestamp.
 */

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { useScrollReveal } from '@/utils/useScrollReveal';

interface Insight {
  id: number;
  title: string;
  category: string;
  date: string;
  time: string;
  image: string;
  imageAlt?: string;
}

interface InsightsSectionProps {
  title: string;
  insights: Insight[];
  bgColor?: string;
}

export const InsightsSection: React.FC<InsightsSectionProps> = ({ 
  title,
  insights,
  bgColor = '#F5F7FA'
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollReveal(sectionRef, { threshold: 0.15 });

  // Detect mobile/desktop
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(insights.length - 1, prev + 1));
  };

  return (
    <section 
      ref={sectionRef}
      className={`lp-py-16 md:lp-py-20 lg:lp-py-24 lp-px-6 md:lp-px-8 lg:lp-px-12 lp-transition-all lp-duration-[900ms] lp-ease-out ${
        isVisible 
          ? 'lp-opacity-100 lp-scale-100' 
          : 'lp-opacity-0 lp-scale-90'
      }`}
      style={{ backgroundColor: bgColor, transformOrigin: 'center' }}
    >
      <div className="lp-max-w-[1400px] lp-mx-auto">
        {/* Header */}
        <div className="lp-flex lp-items-center lp-justify-between lp-mb-10 md:lp-mb-12 lg:lp-mb-14">
          <h2 className="lp-text-3xl md:lp-text-4xl lg:lp-text-5xl lp-font-normal lp-text-gray-900">
            {title}
          </h2>
          
          {/* Navigation Buttons - Hidden on mobile */}
          {!isMobile && (
            <div className="lp-flex lp-gap-3">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="lp-w-12 lp-h-12 lp-rounded-full lp-border-2 lp-border-gray-300 lp-flex lp-items-center lp-justify-center lp-transition-all hover:lp-border-blue-600 hover:lp-text-blue-600 hover:lp-bg-blue-50 disabled:lp-opacity-30 disabled:lp-cursor-not-allowed lp-bg-white"
                aria-label="Previous"
              >
                <svg className="lp-w-5 lp-h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={handleNext}
                disabled={currentIndex >= insights.length - 1}
                className="lp-w-12 lp-h-12 lp-rounded-full lp-border-2 lp-border-gray-300 lp-flex lp-items-center lp-justify-center lp-transition-all hover:lp-border-blue-600 hover:lp-text-blue-600 hover:lp-bg-blue-50 disabled:lp-opacity-30 disabled:lp-cursor-not-allowed lp-bg-white"
                aria-label="Next"
              >
                <svg className="lp-w-5 lp-h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </div>

        {/* Cards Container - Shows 2.5 cards on desktop, vertical stack on mobile */}
        <div className="lp-overflow-hidden">
          {isMobile ? (
            // Mobile: Vertical stack, no carousel
            <div className="lp-flex lp-flex-col lp-gap-6">
              {insights.map((insight) => (
                <div key={insight.id} className="lp-w-full">
                  <InsightCard insight={insight} />
                </div>
              ))}
            </div>
          ) : (
            // Desktop: Horizontal carousel
            <div 
              className="lp-flex lp-gap-10 lp-transition-transform lp-duration-700 lp-ease-in-out"
              style={{ 
                transform: `translateX(-${currentIndex * (580 + 40)}px)`
              }}
            >
              {insights.map((insight) => (
                <div
                  key={insight.id}
                  className="lp-flex-shrink-0"
                  style={{ width: '580px' }}
                >
                  <InsightCard insight={insight} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

// Individual Insight Card
const InsightCard: React.FC<{ insight: Insight }> = ({ insight }) => {
  return (
    <div className="lp-flex lp-flex-col md:lp-flex-row lp-items-start md:lp-items-center lp-gap-4 md:lp-gap-6">
      {/* Image - Square 222x222px with 16px radius */}
      <div className="lp-relative lp-w-full md:lp-w-[222px] lp-h-[280px] md:lp-h-[222px] lp-flex-shrink-0 lp-overflow-hidden lp-bg-gray-200 lp-rounded-2xl lp-shadow-md hover:lp-shadow-xl lp-transition-all lp-duration-300 lp-cursor-pointer lp-group">
        <Image
          src={insight.image}
          alt={insight.imageAlt || insight.title}
          fill
          className="lp-object-cover lp-transition-transform lp-duration-500 group-hover:lp-scale-105"
        />
      </div>

      {/* Content - Right Side */}
      <div className="lp-flex lp-flex-col lp-justify-center lp-flex-1 lp-w-full md:lp-w-auto">
        {/* Title */}
        <h3 className="lp-text-xl md:lp-text-[28px] lp-font-normal lp-leading-snug md:lp-leading-[36px] lp-mb-3 md:lp-mb-4 lp-line-clamp-3" style={{ color: '#171717' }}>
          {insight.title}
        </h3>

        {/* Meta Info - Horizontal flow with specific spacing */}
        <div className="lp-flex lp-items-center lp-gap-3 lp-whitespace-nowrap lp-flex-wrap">
          {/* Category Badge - Hug content, 4px radius, padding 2/8/2/8, gap 4px, color #3A74C6 */}
          <span 
            className="lp-inline-flex lp-items-center lp-px-2 lp-py-0.5 lp-text-sm lp-font-semibold lp-rounded lp-flex-shrink-0"
            style={{ backgroundColor: '#3A74C6', color: 'white', gap: '4px' }}
          >
            {insight.category}
          </span>

          {/* Date and Time inline with separator */}
          <span className="lp-text-sm md:lp-text-base lp-font-normal lp-flex-shrink-0" style={{ color: 'rgba(0, 0, 0, 0.56)', letterSpacing: '0.002em' }}>
            {insight.date} | {insight.time}
          </span>
        </div>
      </div>
    </div>
  );
};

export default InsightsSection;
