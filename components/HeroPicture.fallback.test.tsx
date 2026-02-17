/**
 * Image Fallback Tests for HeroPicture Component
 * 
 * Validates Requirements: 1.8, 11.1, 11.3, 11.4, 11.5
 * Tests that invalid image URLs are replaced with appropriate placeholders
 */

import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HeroPicture } from './HeroPicture';
import { HeroSectionImageConfig } from '../types/config';
import { LanguageManager } from '../utils/languageManager';

// Mock Next.js Image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />;
  },
}));

// Mock GSAP to avoid animation issues in tests
jest.mock('gsap', () => ({
  gsap: {
    set: jest.fn(),
    to: jest.fn(),
  },
}));

describe('HeroPicture - Image Fallback Logic', () => {
  let mockLanguageManager: LanguageManager;

  beforeEach(() => {
    mockLanguageManager = new LanguageManager('Bahasa');
  });

  test('uses placeholder image when building image URL is invalid', () => {
    const configWithInvalidImage: HeroSectionImageConfig = {
      image: {
        contentType: 'image',
        fileData: {
          altText: 'Building illustration',
          fileUrl: 'invalid-url',
        },
      },
      body1: {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Test 1',
          English: 'Test 1',
          Chinese: 'Test 1',
        },
      },
      body2: {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Test 2',
          English: 'Test 2',
          Chinese: 'Test 2',
        },
      },
      body3: {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Test 3',
          English: 'Test 3',
          Chinese: 'Test 3',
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

    const { container } = render(
      <HeroPicture config={configWithInvalidImage} languageManager={mockLanguageManager} />
    );

    // Find the main background image
    const images = container.querySelectorAll('img');
    const backgroundImage = images[0]; // First image is the background

    // Verify it uses the placeholder URL
    expect(backgroundImage.src).toContain('placeholder.com');
    expect(backgroundImage.src).toContain('Building');
  });

  test('uses placeholder for invalid icon URLs', () => {
    const configWithInvalidIcons: HeroSectionImageConfig = {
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
          Bahasa: 'Test 1',
          English: 'Test 1',
          Chinese: 'Test 1',
        },
      },
      body2: {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Test 2',
          English: 'Test 2',
          Chinese: 'Test 2',
        },
      },
      body3: {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Test 3',
          English: 'Test 3',
          Chinese: 'Test 3',
        },
      },
      icon1: {
        contentType: 'image',
        fileData: {
          altText: 'Icon 1',
          fileUrl: '', // Empty URL
        },
      },
      icon2: {
        contentType: 'image',
        fileData: {
          altText: 'Icon 2',
          fileUrl: 'not-a-valid-url', // Invalid URL
        },
      },
      icon3: {
        contentType: 'image',
        fileData: {
          altText: 'Icon 3',
          fileUrl: '//invalid', // Invalid URL
        },
      },
    };

    const { container } = render(
      <HeroPicture config={configWithInvalidIcons} languageManager={mockLanguageManager} />
    );

    // Find all icon images (skip the first one which is the background)
    const images = container.querySelectorAll('img');
    const iconImages = Array.from(images).slice(1); // Icons are after the background

    // All icons should use placeholder
    iconImages.forEach(icon => {
      expect(icon.src).toContain('placeholder.com');
      expect(icon.src).toContain('Icon');
    });
  });

  test('maintains aspect ratio with placeholder images', () => {
    const configWithInvalidImage: HeroSectionImageConfig = {
      image: {
        contentType: 'image',
        fileData: {
          altText: 'Building illustration',
          fileUrl: '',
        },
      },
      body1: {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Test 1',
          English: 'Test 1',
          Chinese: 'Test 1',
        },
      },
      body2: {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Test 2',
          English: 'Test 2',
          Chinese: 'Test 2',
        },
      },
      body3: {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Test 3',
          English: 'Test 3',
          Chinese: 'Test 3',
        },
      },
      icon1: {
        contentType: 'image',
        fileData: {
          altText: 'Icon 1',
          fileUrl: '',
        },
      },
      icon2: {
        contentType: 'image',
        fileData: {
          altText: 'Icon 2',
          fileUrl: '',
        },
      },
      icon3: {
        contentType: 'image',
        fileData: {
          altText: 'Icon 3',
          fileUrl: '',
        },
      },
    };

    const { container } = render(
      <HeroPicture config={configWithInvalidImage} languageManager={mockLanguageManager} />
    );

    // Verify building placeholder has correct dimensions (800x600)
    const images = container.querySelectorAll('img');
    const backgroundImage = images[0];
    expect(backgroundImage.src).toContain('800x600');

    // Verify icon placeholders have correct dimensions (64x64)
    const iconImages = Array.from(images).slice(1);
    iconImages.forEach(icon => {
      expect(icon.src).toContain('64x64');
    });
  });

  test('displays correct alt text for placeholder images', () => {
    const configWithInvalidImage: HeroSectionImageConfig = {
      image: {
        contentType: 'image',
        fileData: {
          altText: 'Custom building alt text',
          fileUrl: 'invalid',
        },
      },
      body1: {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Test 1',
          English: 'Test 1',
          Chinese: 'Test 1',
        },
      },
      body2: {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Test 2',
          English: 'Test 2',
          Chinese: 'Test 2',
        },
      },
      body3: {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Test 3',
          English: 'Test 3',
          Chinese: 'Test 3',
        },
      },
      icon1: {
        contentType: 'image',
        fileData: {
          altText: 'Custom icon 1 alt',
          fileUrl: '',
        },
      },
      icon2: {
        contentType: 'image',
        fileData: {
          altText: 'Custom icon 2 alt',
          fileUrl: '',
        },
      },
      icon3: {
        contentType: 'image',
        fileData: {
          altText: 'Custom icon 3 alt',
          fileUrl: '',
        },
      },
    };

    const { container } = render(
      <HeroPicture config={configWithInvalidImage} languageManager={mockLanguageManager} />
    );

    const images = container.querySelectorAll('img');
    
    // Check that alt text is preserved even with placeholder URLs
    expect(images[0].alt).toBe('Custom building alt text');
    expect(images[1].alt).toBe('Custom icon 1 alt');
    expect(images[2].alt).toBe('Custom icon 2 alt');
    expect(images[3].alt).toBe('Custom icon 3 alt');
  });

  test('uses valid URLs when provided', () => {
    const configWithValidUrls: HeroSectionImageConfig = {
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
          Bahasa: 'Test 1',
          English: 'Test 1',
          Chinese: 'Test 1',
        },
      },
      body2: {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Test 2',
          English: 'Test 2',
          Chinese: 'Test 2',
        },
      },
      body3: {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Test 3',
          English: 'Test 3',
          Chinese: 'Test 3',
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

    const { container } = render(
      <HeroPicture config={configWithValidUrls} languageManager={mockLanguageManager} />
    );

    const images = container.querySelectorAll('img');
    
    // Verify valid URLs are used (not placeholders)
    expect(images[0].src).toContain('example.com/building.jpg');
    expect(images[1].src).toContain('example.com/icon1.png');
    expect(images[2].src).toContain('example.com/icon2.png');
    expect(images[3].src).toContain('example.com/icon3.png');
  });
});
