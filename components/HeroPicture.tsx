/**
 * Hero Picture Component
 * 
 * Displays a building image with three floating labels that have icons and text.
 * Uses GSAP for entrance animations and supports multi-language text.
 * Falls back to placeholder images when URLs are invalid.
 * 
 * Validates Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8
 */

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { HeroSectionImageConfig } from '../types/config';
import { LanguageManager } from '../utils/languageManager';

interface HeroPictureProps {
  config: HeroSectionImageConfig;
  languageManager: LanguageManager;
}

/**
 * HeroPicture Component
 * 
 * Renders the hero section background image with three floating labels.
 * Each label contains an icon and text from the configuration.
 */
export const HeroPicture: React.FC<HeroPictureProps> = ({ config, languageManager }) => {
  const label1Ref = useRef<HTMLDivElement>(null);
  const label2Ref = useRef<HTMLDivElement>(null);
  const label3Ref = useRef<HTMLDivElement>(null);
  const box1Ref = useRef<HTMLDivElement>(null);
  const box2Ref = useRef<HTMLDivElement>(null);
  const box3Ref = useRef<HTMLDivElement>(null);
  const buildingRef = useRef<HTMLDivElement>(null);

  // Get image URL with fallback
  const imageUrl = languageManager.getImageUrl(config.image, 'building');
  const imageAlt = config.image?.fileData?.altText || 'Hero building image';

  // Get floating label data
  const labels = [
    {
      icon: languageManager.getImageUrl(config.icon1, 'icon'),
      iconAlt: config.icon1?.fileData?.altText || 'Icon 1',
      text: languageManager.getText(config.body1),
      ref: label1Ref
    },
    {
      icon: languageManager.getImageUrl(config.icon2, 'icon'),
      iconAlt: config.icon2?.fileData?.altText || 'Icon 2',
      text: languageManager.getText(config.body2),
      ref: label2Ref
    },
    {
      icon: languageManager.getImageUrl(config.icon3, 'icon'),
      iconAlt: config.icon3?.fileData?.altText || 'Icon 3',
      text: languageManager.getText(config.body3),
      ref: label3Ref
    }
  ];

  // Sequential GSAP animations - starts after HeroLogin animation
  useEffect(() => {
    const boxes = [box1Ref.current, box2Ref.current, box3Ref.current];
    const building = buildingRef.current;
    const labelRefs = [label1Ref.current, label2Ref.current, label3Ref.current];
    
    const validBoxes = boxes.filter(ref => ref !== null);
    const validLabels = labelRefs.filter(ref => ref !== null);

    if (validBoxes.length === 0 || !building) return;

    try {
      const timeline = gsap.timeline({ delay: 0.5 }); // Reduced delay from 0.8s

      // Set initial states
      gsap.set(validBoxes, { scale: 0, opacity: 0 });
      gsap.set(building, { y: 100, opacity: 0 });
      gsap.set(validLabels, { opacity: 0, y: 30 });

      // Box 1 animation (largest box)
      timeline.to(box1Ref.current, {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        ease: 'back.out(1.7)'
      });

      // Box 2 animation (medium box) - starts before box1 finishes
      timeline.to(box2Ref.current, {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        ease: 'back.out(1.7)'
      }, '-=0.3'); // Overlap by 0.3s

      // Box 3 animation (smallest box) - starts before box2 finishes
      timeline.to(box3Ref.current, {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        ease: 'back.out(1.7)'
      }, '-=0.3'); // Overlap by 0.3s

      // Building slide up animation - starts before box3 finishes
      timeline.to(building, {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: 'power2.out'
      }, '-=0.2'); // Overlap by 0.2s

      // Floating labels stagger animation - starts before building finishes
      timeline.to(validLabels, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.out'
      }, '-=0.3'); // Overlap by 0.3s

      // After entrance animation, add continuous floating effect with hardware acceleration
      timeline.add(() => {
        validLabels.forEach((label, index) => {
          if (label) {
            // Each label floats with different timing for natural effect
            gsap.to(label, {
              y: -12,
              duration: 2.5 + (index * 0.4), // Different duration for each label
              ease: 'sine.inOut',
              repeat: -1,
              yoyo: true,
              delay: index * 0.3, // Stagger the start
              force3D: true, // Enable hardware acceleration
              transformOrigin: 'center center'
            });
          }
        });
      });

    } catch (error) {
      console.error('Error initializing GSAP animations:', error);
    }
  }, []);

  return (
    <div data-testid="hero-picture" className="lp-relative lp-w-full lp-h-full lp-flex lp-items-center lp-justify-center lp-min-h-[500px] md:lp-min-h-[650px] lp-py-8">
      {/* Container for boxes and building - responsive sizing */}
      <div className="lp-relative lp-w-full lp-max-w-[532px] lp-aspect-square">
        {/* Box 1 - Largest background box (532x532px) */}
        <div
          ref={box1Ref}
          className="lp-absolute lp-rounded-[30px] md:lp-rounded-[50px]"
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#307FE2',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 1
          }}
        />

        {/* Box 2 - Medium box (396x396px = 74.4% of box1) */}
        <div
          ref={box2Ref}
          className="lp-absolute lp-rounded-[25px] md:lp-rounded-[35px]"
          style={{
            width: '74.4%',
            height: '74.4%',
            backgroundColor: '#4EC8EC',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 2
          }}
        />

        {/* Box 3 - Smallest box (264x264px = 49.6% of box1) */}
        <div
          ref={box3Ref}
          className="lp-absolute lp-rounded-[15px] md:lp-rounded-[20px]"
          style={{
            width: '49.6%',
            height: '49.6%',
            backgroundColor: '#FFFFFF',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 3
          }}
        />

        {/* Building Image (496.42x562.32px) */}
        <div
          ref={buildingRef}
          className="lp-absolute lp-rounded-2xl lp-overflow-hidden"
          style={{
            width: '93.3%',
            paddingBottom: '105.7%',
            top: '47%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 4
          }}
        >
          <div className="lp-absolute lp-inset-0">
            <Image
              src={imageUrl}
              alt={imageAlt}
              fill
              className="lp-object-contain"
              priority
            />
          </div>
        </div>
      </div>

      {/* Floating Labels - positioned based on design */}
      <div className="lp-absolute lp-inset-0 lp-pointer-events-none" style={{ zIndex: 5 }}>
        {/* Label 1 - Top Left (Comprehensive Solutions) */}
        <div
          ref={label1Ref}
          data-testid="floating-label-0"
          className="lp-absolute lp-backdrop-blur-md lp-shadow-lg lp-pointer-events-auto"
          style={{
            top: '15%',
            left: '12%',
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '8.5px',
            padding: '8.5px 12.75px',
            display: 'flex',
            alignItems: 'center',
            gap: '8.5px',
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
            willChange: 'transform',
            transform: 'translateZ(0)'
          }}
        >
          <div className="lp-flex-shrink-0 lp-w-6 lp-h-6 lp-relative lp-flex lp-items-center lp-justify-center">
            <Image
              src={labels[0].icon}
              alt={labels[0].iconAlt}
              width={20}
              height={20}
              className="lp-object-contain lp-brightness-0 lp-invert"
            />
          </div>
          <span className="lp-text-white lp-font-semibold lp-text-sm lp-whitespace-nowrap lp-drop-shadow-md">
            {labels[0].text}
          </span>
        </div>

        {/* Label 2 - Middle Right (Centralized Management) */}
        <div
          ref={label2Ref}
          data-testid="floating-label-1"
          className="lp-absolute lp-backdrop-blur-md lp-shadow-lg lp-pointer-events-auto"
          style={{
            top: '45%',
            right: '8%',
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '8.5px',
            padding: '8.5px 12.75px',
            display: 'flex',
            alignItems: 'center',
            gap: '8.5px',
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
            willChange: 'transform',
            transform: 'translateZ(0)'
          }}
        >
          <div className="lp-flex-shrink-0 lp-w-6 lp-h-6 lp-relative lp-flex lp-items-center lp-justify-center">
            <Image
              src={labels[1].icon}
              alt={labels[1].iconAlt}
              width={20}
              height={20}
              className="lp-object-contain lp-brightness-0 lp-invert"
            />
          </div>
          <span className="lp-text-white lp-font-semibold lp-text-sm lp-whitespace-nowrap lp-drop-shadow-md">
            {labels[1].text}
          </span>
        </div>

        {/* Label 3 - Bottom Left (Financial Visibility) */}
        <div
          ref={label3Ref}
          data-testid="floating-label-2"
          className="lp-absolute lp-backdrop-blur-md lp-shadow-lg lp-pointer-events-auto"
          style={{
            bottom: '20%',
            left: '8%',
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '8.5px',
            padding: '8.5px 12.75px',
            display: 'flex',
            alignItems: 'center',
            gap: '8.5px',
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
            willChange: 'transform',
            transform: 'translateZ(0)'
          }}
        >
          <div className="lp-flex-shrink-0 lp-w-6 lp-h-6 lp-relative lp-flex lp-items-center lp-justify-center">
            <Image
              src={labels[2].icon}
              alt={labels[2].iconAlt}
              width={20}
              height={20}
              className="lp-object-contain lp-brightness-0 lp-invert"
            />
          </div>
          <span className="lp-text-white lp-font-semibold lp-text-sm lp-whitespace-nowrap lp-drop-shadow-md">
            {labels[2].text}
          </span>
        </div>
      </div>
    </div>
  );
};

export default HeroPicture;
