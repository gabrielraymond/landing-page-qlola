/**
 * Unit tests for HeroPicture Component
 * 
 * Tests GSAP animations, rendering, and configuration binding
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HeroPicture } from './HeroPicture';
import { HeroSectionImageConfig } from '../types/config';
import { LanguageManager } from '../utils/languageManager';
import { gsap } from 'gsap';

// Mock Next.js Image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />;
  },
}));

// Mock GSAP
jest.mock('gsap', () => ({
  gsap: {
    set: jest.fn(),
    to: jest.fn(),
  },
}));

describe('HeroPicture Component - GSAP Animations', () => {
  const mockConfig: HeroSectionImageConfig = {
    image: {
      contentType: 'image',
      fileData: {
        altText: 'Building illustration',
        fileUrl: 'https://example.com/building.jpg',
      },
    },
    body1: {
      contentType: 'text_view',
      textData: {
        Bahasa: 'Solusi Komprehensif',
        English: 'Comprehensive Solutions',
        Chinese: '综合解决方案',
      },
    },
    body2: {
      contentType: 'text_view',
      textData: {
        Bahasa: 'Layanan Terpercaya',
        English: 'Trusted Services',
        Chinese: '值得信赖的服务',
      },
    },
    body3: {
      contentType: 'text_view',
      textData: {
        Bahasa: 'Inovasi Digital',
        English: 'Digital Innovation',
        Chinese: '数字创新',
      },
    },
    icon1: {
      contentType: 'image',
      fileData: {
        altText: 'Icon 1',
        fileUrl: 'https://example.com/icon1.png',
      },
    },
    icon2: {
      contentType: 'image',
      fileData: {
        altText: 'Icon 2',
        fileUrl: 'https://example.com/icon2.png',
      },
    },
    icon3: {
      contentType: 'image',
      fileData: {
        altText: 'Icon 3',
        fileUrl: 'https://example.com/icon3.png',
      },
    },
  };

  let mockLanguageManager: LanguageManager;

  beforeEach(() => {
    jest.clearAllMocks();
    mockLanguageManager = new LanguageManager('Bahasa');
  });

  test('initializes GSAP animations on component mount', () => {
    render(<HeroPicture config={mockConfig} languageManager={mockLanguageManager} />);

    // Verify GSAP set was called to initialize opacity and y position
    expect(gsap.set).toHaveBeenCalled();
    
    // Verify GSAP to was called for the animation
    expect(gsap.to).toHaveBeenCalled();
  });

  test('applies fade in animation (opacity 0 to 1)', () => {
    render(<HeroPicture config={mockConfig} languageManager={mockLanguageManager} />);

    // Check that gsap.set was called with opacity: 0
    const setCall = (gsap.set as jest.Mock).mock.calls[0];
    expect(setCall[1]).toHaveProperty('opacity', 0);

    // Check that gsap.to was called with opacity: 1
    const toCall = (gsap.to as jest.Mock).mock.calls[0];
    expect(toCall[1]).toHaveProperty('opacity', 1);
  });

  test('applies slide up animation (y: 30 to y: 0)', () => {
    render(<HeroPicture config={mockConfig} languageManager={mockLanguageManager} />);

    // Check that gsap.set was called with y: 30
    const setCall = (gsap.set as jest.Mock).mock.calls[0];
    expect(setCall[1]).toHaveProperty('y', 30);

    // Check that gsap.to was called with y: 0
    const toCall = (gsap.to as jest.Mock).mock.calls[0];
    expect(toCall[1]).toHaveProperty('y', 0);
  });

  test('applies staggered animation to floating labels', () => {
    render(<HeroPicture config={mockConfig} languageManager={mockLanguageManager} />);

    // Check that gsap.to was called with stagger property
    const toCall = (gsap.to as jest.Mock).mock.calls[0];
    expect(toCall[1]).toHaveProperty('stagger', 0.2);
  });

  test('uses appropriate animation duration and easing', () => {
    render(<HeroPicture config={mockConfig} languageManager={mockLanguageManager} />);

    const toCall = (gsap.to as jest.Mock).mock.calls[0];
    expect(toCall[1]).toHaveProperty('duration', 0.8);
    expect(toCall[1]).toHaveProperty('ease', 'power2.out');
  });

  test('renders all three floating labels', () => {
    render(<HeroPicture config={mockConfig} languageManager={mockLanguageManager} />);

    expect(screen.getByText('Solusi Komprehensif')).toBeInTheDocument();
    expect(screen.getByText('Layanan Terpercaya')).toBeInTheDocument();
    expect(screen.getByText('Inovasi Digital')).toBeInTheDocument();
  });

  test('renders with correct Tailwind CSS prefix classes', () => {
    const { container } = render(
      <HeroPicture config={mockConfig} languageManager={mockLanguageManager} />
    );

    // Check for lp- prefixed classes
    const element = container.querySelector('.lp-relative');
    expect(element).toBeInTheDocument();
    
    // Check for floating label with backdrop blur (lp-bg-white/90)
    const floatingLabel = container.querySelector('.lp-bg-white\\/90');
    expect(floatingLabel).toBeInTheDocument();
  });

  test('handles GSAP errors gracefully', () => {
    // Mock GSAP to throw an error
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();
    (gsap.set as jest.Mock).mockImplementation(() => {
      throw new Error('GSAP error');
    });

    // Component should still render without crashing
    render(<HeroPicture config={mockConfig} languageManager={mockLanguageManager} />);

    expect(consoleErrorSpy).toHaveBeenCalledWith(
      'Error initializing GSAP animations:',
      expect.any(Error)
    );

    consoleErrorSpy.mockRestore();
  });
});
