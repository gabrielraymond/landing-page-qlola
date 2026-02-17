/**
 * Awards Section Component
 * 
 * Displays company awards and achievements with a heading on the left
 * and award cards on the right side.
 */

import React, { useRef } from 'react';
import { useScrollReveal } from '@/utils/useScrollReveal';

interface Award {
  id: number;
  title: string;
  subtitle: string;
  description?: string;
}

interface AwardsSectionProps {
  heading: string;
  awards: Award[];
  bgColor?: string;
}

export const AwardsSection: React.FC<AwardsSectionProps> = ({ 
  heading, 
  awards,
  bgColor = '#0059C9'
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollReveal(sectionRef, { threshold: 0.15 });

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
        <div className="lp-grid lp-grid-cols-1 lg:lp-grid-cols-12 lp-gap-8 lg:lp-gap-12 lp-items-center">
          {/* Left Side - Heading */}
          <div className="lg:lp-col-span-4">
            <h2 className="lp-text-3xl md:lp-text-4xl lg:lp-text-5xl lp-font-normal lp-text-white lp-leading-tight">
              {heading}
            </h2>
          </div>

          {/* Right Side - Awards Grid */}
          <div className="lg:lp-col-span-8">
            <div className="lp-grid lp-grid-cols-1 md:lp-grid-cols-3 lp-gap-6 md:lp-gap-8">
              {awards.map((award) => (
                <div
                  key={award.id}
                  className="lp-relative lp-group"
                >
                  {/* Vertical divider line (hidden on mobile, shown on md+) */}
                  {award.id !== awards[0].id && (
                    <div className="lp-hidden md:lp-block lp-absolute lp-left-0 lp-top-0 lp-bottom-0 lp-w-px lp-bg-white/20" />
                  )}
                  
                  {/* Award Card */}
                  <div className="lp-pl-0 md:lp-pl-8">
                    <h3 className="lp-text-white lp-text-lg md:lp-text-xl lp-font-semibold lp-mb-3 lp-leading-tight">
                      {award.title}
                    </h3>
                    <p className="lp-text-blue-100 lp-text-sm md:lp-text-base lp-font-medium lp-mb-2">
                      {award.subtitle}
                    </p>
                    {award.description && (
                      <p className="lp-text-blue-200 lp-text-xs md:lp-text-sm lp-leading-relaxed">
                        {award.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AwardsSection;
