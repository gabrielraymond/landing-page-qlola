/**
 * Testimonials Section Component
 * 
 * Displays client testimonials/case studies with image on left
 * and quote/text on right side with navigation.
 */

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { useScrollReveal } from '@/utils/useScrollReveal';

interface Testimonial {
  id: number;
  quote: string;
  industry: string;
  image: string;
  imageAlt?: string;
}

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
  bgColor?: string;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ 
  testimonials,
  bgColor = '#0082E9'
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isZooming, setIsZooming] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollReveal(sectionRef, { threshold: 0.15 });

  const handlePrev = () => {
    if (isZooming) return;
    setIsZooming(true);
    
    // Phase 1: Zoom in (400ms)
    setTimeout(() => {
      // Phase 2: Change image at peak zoom
      setCurrentIndex((prev) => (prev > 0 ? prev - 1 : testimonials.length - 1));
    }, 400);
    
    // Phase 3: Zoom out (400ms) - total 800ms
    setTimeout(() => {
      setIsZooming(false);
    }, 800);
  };

  const handleNext = () => {
    if (isZooming) return;
    setIsZooming(true);
    
    // Phase 1: Zoom in (400ms)
    setTimeout(() => {
      // Phase 2: Change image at peak zoom
      setCurrentIndex((prev) => (prev < testimonials.length - 1 ? prev + 1 : 0));
    }, 400);
    
    // Phase 3: Zoom out (400ms) - total 800ms
    setTimeout(() => {
      setIsZooming(false);
    }, 800);
  };

  const currentTestimonial = testimonials[currentIndex];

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
        <div className="lp-bg-white lp-rounded-[32px] md:lp-rounded-[40px] lp-overflow-hidden lp-shadow-2xl">
          <div className="lp-grid lp-grid-cols-1 lg:lp-grid-cols-2">
            {/* Left Side - Image (Full, no padding) */}
            <div className="lp-relative lp-h-[300px] md:lp-h-[400px] lg:lp-h-[500px] lp-overflow-hidden lp-bg-gray-100">
              {/* Single image with continuous zoom and blur animation */}
              <div
                className={`lp-absolute lp-inset-0 lp-transition-all lp-duration-[400ms] lp-ease-in-out ${
                  isZooming ? 'lp-scale-[1.12] lp-blur-[3px]' : 'lp-scale-100 lp-blur-0'
                }`}
              >
                <Image
                  src={currentTestimonial.image}
                  alt={currentTestimonial.imageAlt || 'Client testimonial'}
                  fill
                  className="lp-object-cover"
                />
              </div>
            </div>

            {/* Right Side - Quote */}
            <div className="lp-relative lp-p-8 md:lp-p-10 lg:lp-p-12 xl:lp-p-16 lp-flex lp-flex-col lp-justify-between lp-min-h-[400px] lg:lp-min-h-[500px]">
              {/* Opening quote */}
              <div className="lp-absolute lp-top-6 md:lp-top-8 lg:lp-top-10 lp-left-6 md:lp-left-8 lg:lp-left-10">
                <svg className="lp-w-12 lp-h-12 md:lp-w-16 md:lp-h-16 lp-text-gray-200" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Quote text with blur and slide animation */}
              <div 
                className={`lp-mt-16 md:lp-mt-20 lp-mb-8 lp-transition-all lp-duration-[600ms] lp-ease-out ${
                  isZooming 
                    ? 'lp-opacity-0 lp-blur-[3px] lp-translate-y-4' 
                    : 'lp-opacity-100 lp-blur-0 lp-translate-y-0'
                }`}
              >
                <p className="lp-text-gray-800 lp-text-base md:lp-text-lg lg:lp-text-xl lp-leading-relaxed lp-font-normal">
                  {currentTestimonial.quote}
                </p>
              </div>

              {/* Industry label with blur and slide animation */}
              <div 
                className={`lp-mb-8 md:lp-mb-12 lp-transition-all lp-duration-[600ms] lp-delay-75 lp-ease-out ${
                  isZooming 
                    ? 'lp-opacity-0 lp-blur-[3px] lp-translate-y-4' 
                    : 'lp-opacity-100 lp-blur-0 lp-translate-y-0'
                }`}
              >
                <p className="lp-text-gray-900 lp-text-sm md:lp-text-base lp-font-semibold">
                  {currentTestimonial.industry}
                </p>
              </div>

              {/* Closing quote */}
              <div className="lp-absolute lp-bottom-24 md:lp-bottom-28 lg:lp-bottom-32 lp-right-6 md:lp-right-8 lg:lp-right-10">
                <svg className="lp-w-12 lp-h-12 md:lp-w-16 md:lp-h-16 lp-text-gray-200 lp-rotate-180" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Navigation */}
              <div className="lp-flex lp-items-center lp-justify-between lp-mt-auto lp-pt-6">
                {/* Counter with fade animation */}
                <div 
                  className={`lp-text-gray-500 lp-text-sm md:lp-text-base lp-font-medium lp-transition-all lp-duration-300 ${
                    isZooming ? 'lp-opacity-0 lp-scale-95' : 'lp-opacity-100 lp-scale-100'
                  }`}
                >
                  {currentIndex + 1} dari {testimonials.length}
                </div>

                {/* Navigation Buttons */}
                <div className="lp-flex lp-gap-3">
                  <button
                    onClick={handlePrev}
                    disabled={isZooming}
                    className="lp-w-10 lp-h-10 md:lp-w-12 md:lp-h-12 lp-rounded-full lp-border-2 lp-border-gray-300 lp-flex lp-items-center lp-justify-center lp-transition-all hover:lp-border-blue-600 hover:lp-text-blue-600 hover:lp-bg-blue-50 hover:lp-scale-105 active:lp-scale-95 disabled:lp-opacity-50 disabled:lp-cursor-not-allowed"
                    aria-label="Previous testimonial"
                  >
                    <svg className="lp-w-5 lp-h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={isZooming}
                    className="lp-w-10 lp-h-10 md:lp-w-12 md:lp-h-12 lp-rounded-full lp-border-2 lp-border-gray-300 lp-flex lp-items-center lp-justify-center lp-transition-all hover:lp-border-blue-600 hover:lp-text-blue-600 hover:lp-bg-blue-50 hover:lp-scale-105 active:lp-scale-95 disabled:lp-opacity-50 disabled:lp-cursor-not-allowed"
                    aria-label="Next testimonial"
                  >
                    <svg className="lp-w-5 lp-h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
