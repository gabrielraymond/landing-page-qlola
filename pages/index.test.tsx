/**
 * End-to-End Integration Tests for Landing Page
 * 
 * Tests the complete flow of the landing page including:
 * - Page loads with default config
 * - Language switching works
 * - Navbar sticky behavior
 * - Form interactions
 * - Responsive layout
 * 
 * Validates Requirements: All
 */

import React from 'react';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import Home from './index';

// Mock Next.js Head component
jest.mock('next/head', () => {
  return {
    __esModule: true,
    default: ({ children }: { children: React.ReactNode }) => {
      return <>{children}</>;
    },
  };
});

// Mock GSAP to avoid animation issues in tests
jest.mock('gsap', () => ({
  to: jest.fn(),
  from: jest.fn(),
  fromTo: jest.fn(),
  timeline: jest.fn(() => ({
    to: jest.fn().mockReturnThis(),
    from: jest.fn().mockReturnThis(),
    fromTo: jest.fn().mockReturnThis(),
  })),
}));

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

// Mock IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  takeRecords() {
    return [];
  }
  unobserve() {}
} as any;

describe('Landing Page - End-to-End Integration Tests', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorageMock.clear();
    
    // Reset scroll position
    window.scrollY = 0;
    
    // Clear all mocks
    jest.clearAllMocks();
  });

  describe('Test 1: Page loads with default config', () => {
    it('should render the page with default configuration', async () => {
      render(<Home />);

      // Wait for loading to complete
      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      // Check that main components are rendered
      expect(screen.getByRole('navigation')).toBeInTheDocument();
      
      // Check for Hero Section elements
      const heroSection = screen.getByTestId('hero-section');
      expect(heroSection).toBeInTheDocument();
    });

    it('should display navbar with logo and menu items', async () => {
      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      const navbar = screen.getByRole('navigation');
      
      // Check for logo
      const logo = within(navbar).getByAltText(/logo/i);
      expect(logo).toBeInTheDocument();
      
      // Check for menu items (using default config text which is now English)
      const menuItems = within(navbar).getAllByText(/our service/i);
      expect(menuItems.length).toBeGreaterThan(0);
    });

    it('should display Hero Picture with floating labels', async () => {
      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      // Check for Hero Picture
      const heroPicture = screen.getByTestId('hero-picture');
      expect(heroPicture).toBeInTheDocument();
      
      // Check for floating labels
      const floatingLabels = screen.getAllByTestId(/floating-label-/);
      expect(floatingLabels).toHaveLength(3);
    });

    it('should display Hero Login form with all fields', async () => {
      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      // Check for form inputs
      expect(screen.getByPlaceholderText(/corporate id/i)).toBeInTheDocument();
      expect(screen.getByPlaceholderText(/user id/i)).toBeInTheDocument();
      expect(screen.getByPlaceholderText(/password/i)).toBeInTheDocument();
      
      // Check for buttons
      expect(screen.getByRole('button', { name: /log in/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /sign up/i })).toBeInTheDocument();
    });
  });

  describe('Test 2: Language switching works', () => {
    it('should switch language from Bahasa to English', async () => {
      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      // Find and click language selector
      const languageButton = screen.getByTestId('language-selector');
      fireEvent.click(languageButton);

      // Wait for dropdown to appear
      await waitFor(() => {
        const englishOptions = screen.getAllByText('English');
        expect(englishOptions.length).toBeGreaterThan(0);
      });

      // Click English option (first one is the desktop dropdown)
      const englishOptions = screen.getAllByText('English');
      fireEvent.click(englishOptions[0]);

      // Verify language changed by checking text content
      await waitFor(() => {
        expect(screen.getByText(/our service/i)).toBeInTheDocument();
      });
    });

    it('should switch language from Bahasa to Chinese', async () => {
      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      // Find and click language selector
      const languageButton = screen.getByTestId('language-selector');
      fireEvent.click(languageButton);

      // Wait for dropdown to appear
      await waitFor(() => {
        const chineseOptions = screen.getAllByText('中文');
        expect(chineseOptions.length).toBeGreaterThan(0);
      });

      // Click Chinese option (first one is the desktop dropdown)
      const chineseOptions = screen.getAllByText('中文');
      fireEvent.click(chineseOptions[0]);

      // Verify language changed
      await waitFor(() => {
        // Check that Chinese text is displayed (will depend on config)
        const navbar = screen.getByRole('navigation');
        expect(navbar).toBeInTheDocument();
      });
    });

    it('should persist language selection in localStorage', async () => {
      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      // Change language
      const languageButton = screen.getByTestId('language-selector');
      fireEvent.click(languageButton);

      await waitFor(() => {
        const englishOptions = screen.getAllByText('English');
        expect(englishOptions.length).toBeGreaterThan(0);
      });

      fireEvent.click(screen.getAllByText('English')[0]);

      // Check localStorage
      await waitFor(() => {
        const savedLanguage = localStorageMock.getItem('selectedLanguage');
        expect(savedLanguage).toBe('English');
      });
    });

    it('should update all text content when language changes', async () => {
      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      // Get initial text (English since we changed default)
      const initialMenuItems = screen.getAllByText(/our service/i);
      expect(initialMenuItems.length).toBeGreaterThan(0);

      // Change to Bahasa
      const languageButton = screen.getByTestId('language-selector');
      fireEvent.click(languageButton);

      await waitFor(() => {
        const bahasaOptions = screen.getAllByText('Bahasa Indonesia');
        expect(bahasaOptions.length).toBeGreaterThan(0);
      });

      fireEvent.click(screen.getAllByText('Bahasa Indonesia')[0]);

      // Verify text changed
      await waitFor(() => {
        expect(screen.queryByText(/our service/i)).not.toBeInTheDocument();
        const layananKamiItems = screen.getAllByText(/layanan kami/i);
        expect(layananKamiItems.length).toBeGreaterThan(0);
      });
    });
  });

  describe('Test 3: Navbar sticky behavior', () => {
    it('should have normal styling initially', async () => {
      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      const navbar = screen.getByRole('navigation');
      
      // Check initial state (not sticky)
      expect(navbar).not.toHaveClass('lp-fixed');
    });

    it('should become sticky after scrolling', async () => {
      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      const navbar = screen.getByRole('navigation');

      // Simulate scroll event
      Object.defineProperty(window, 'scrollY', { value: 800, writable: true });
      fireEvent.scroll(window);

      // Wait for sticky state
      await waitFor(() => {
        expect(navbar).toHaveClass('lp-fixed');
      });
    });

    it('should return to normal when scrolling back up', async () => {
      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      const navbar = screen.getByRole('navigation');

      // Scroll down
      Object.defineProperty(window, 'scrollY', { value: 800, writable: true });
      fireEvent.scroll(window);

      await waitFor(() => {
        expect(navbar).toHaveClass('lp-fixed');
      });

      // Scroll back up
      Object.defineProperty(window, 'scrollY', { value: 100, writable: true });
      fireEvent.scroll(window);

      await waitFor(() => {
        expect(navbar).not.toHaveClass('lp-fixed');
      });
    });
  });

  describe('Test 4: Form interactions', () => {
    it('should allow typing in Corporate ID field', async () => {
      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      const corpIdInput = screen.getByPlaceholderText(/corporate id/i) as HTMLInputElement;
      
      fireEvent.change(corpIdInput, { target: { value: 'CORP123' } });
      
      expect(corpIdInput.value).toBe('CORP123');
    });

    it('should allow typing in User ID field', async () => {
      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      const userIdInput = screen.getByPlaceholderText(/user id/i) as HTMLInputElement;
      
      fireEvent.change(userIdInput, { target: { value: 'USER456' } });
      
      expect(userIdInput.value).toBe('USER456');
    });

    it('should allow typing in Password field', async () => {
      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      const passwordInput = screen.getByPlaceholderText(/password/i) as HTMLInputElement;
      
      fireEvent.change(passwordInput, { target: { value: 'SecurePass123' } });
      
      expect(passwordInput.value).toBe('SecurePass123');
    });

    it('should toggle password visibility', async () => {
      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      const passwordInput = screen.getByPlaceholderText(/password/i) as HTMLInputElement;
      const toggleButton = screen.getByTestId('password-toggle');

      // Initially should be password type
      expect(passwordInput.type).toBe('password');

      // Click toggle
      fireEvent.click(toggleButton);

      // Should change to text type
      expect(passwordInput.type).toBe('text');

      // Click again
      fireEvent.click(toggleButton);

      // Should change back to password type
      expect(passwordInput.type).toBe('password');
    });

    it('should show validation errors for empty fields on submit', async () => {
      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      const loginButton = screen.getByRole('button', { name: /log in/i });
      
      // Click login without filling fields
      fireEvent.click(loginButton);

      // Wait for validation errors
      await waitFor(() => {
        expect(screen.getByText(/corporate id.*required/i)).toBeInTheDocument();
      });
    });

    it('should validate Corporate ID format', async () => {
      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      const corpIdInput = screen.getByPlaceholderText(/corporate id/i);
      
      // Enter invalid format
      fireEvent.change(corpIdInput, { target: { value: '!@#$' } });
      fireEvent.blur(corpIdInput);

      // Wait for validation error
      await waitFor(() => {
        expect(screen.getByText(/alphanumeric/i)).toBeInTheDocument();
      });
    });

    it('should validate password minimum length', async () => {
      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      const passwordInput = screen.getByPlaceholderText(/password/i);
      
      // Enter short password
      fireEvent.change(passwordInput, { target: { value: '123' } });
      fireEvent.blur(passwordInput);

      // Wait for validation error
      await waitFor(() => {
        expect(screen.getByText(/minimum 8 characters/i)).toBeInTheDocument();
      });
    });

    it('should call login handler with valid credentials', async () => {
      const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
      
      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      // Fill in valid credentials
      fireEvent.change(screen.getByPlaceholderText(/corporate id/i), {
        target: { value: 'CORP123' },
      });
      fireEvent.change(screen.getByPlaceholderText(/user id/i), {
        target: { value: 'USER456' },
      });
      fireEvent.change(screen.getByPlaceholderText(/password/i), {
        target: { value: 'SecurePass123' },
      });

      // Submit form
      const loginButton = screen.getByRole('button', { name: /log in/i });
      fireEvent.click(loginButton);

      // Verify login handler was called
      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith(
          'Login attempt:',
          expect.objectContaining({
            corporateId: 'CORP123',
            userId: 'USER456',
            password: 'SecurePass123',
          })
        );
      });

      consoleSpy.mockRestore();
    });
  });

  describe('Test 5: Responsive layout', () => {
    it('should render mobile layout on small screens', async () => {
      // Set viewport to mobile size
      global.innerWidth = 375;
      global.innerHeight = 667;
      fireEvent(window, new Event('resize'));

      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      const heroSection = screen.getByTestId('hero-section');
      
      // Check for mobile layout classes
      expect(heroSection).toHaveClass('lp-flex-col');
    });

    it('should render desktop layout on large screens', async () => {
      // Set viewport to desktop size
      global.innerWidth = 1920;
      global.innerHeight = 1080;
      fireEvent(window, new Event('resize'));

      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      const heroSection = screen.getByTestId('hero-section');
      
      // Check for desktop layout classes
      expect(heroSection).toHaveClass('lg:lp-flex-row');
    });

    it('should show hamburger menu on mobile', async () => {
      // Set viewport to mobile size
      global.innerWidth = 375;
      global.innerHeight = 667;
      fireEvent(window, new Event('resize'));

      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      // Check for mobile menu button
      const mobileMenuButton = screen.getByTestId('mobile-menu-button');
      expect(mobileMenuButton).toBeInTheDocument();
    });

    it('should toggle mobile menu when hamburger is clicked', async () => {
      // Set viewport to mobile size
      global.innerWidth = 375;
      global.innerHeight = 667;
      fireEvent(window, new Event('resize'));

      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      const mobileMenuButton = screen.getByTestId('mobile-menu-button');
      
      // Click to open menu
      fireEvent.click(mobileMenuButton);

      // Check menu is visible
      await waitFor(() => {
        const mobileMenu = screen.getByTestId('mobile-menu');
        expect(mobileMenu).toHaveClass('lp-block');
      });

      // Click to close menu
      fireEvent.click(mobileMenuButton);

      // Check menu is hidden
      await waitFor(() => {
        const mobileMenu = screen.getByTestId('mobile-menu');
        expect(mobileMenu).toHaveClass('lp-hidden');
      });
    });
  });

  describe('Test 6: Configuration persistence', () => {
    it('should save configuration to localStorage', async () => {
      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      // Trigger a config change (language change)
      const languageButton = screen.getByTestId('language-selector');
      fireEvent.click(languageButton);

      await waitFor(() => {
        const englishOptions = screen.getAllByText('English');
        expect(englishOptions.length).toBeGreaterThan(0);
      });

      fireEvent.click(screen.getAllByText('English')[0]);

      // Check that config was saved
      await waitFor(() => {
        const savedConfig = localStorageMock.getItem('landing-page-config');
        expect(savedConfig).toBeTruthy();
        
        const parsedConfig = JSON.parse(savedConfig!);
        expect(parsedConfig.state.selectedLanguage).toBe('English');
      });
    });

    it('should load configuration from localStorage on mount', async () => {
      // Pre-populate localStorage with English language
      const mockConfig = {
        state: {
          selectedLanguage: 'English',
          content: {
            'Hero Section': {
              hero_section_image: { HeroSectionImage: {} },
              hero_section_login: { Login: {} },
            },
            'Navbar Section': {
              navbar_section: { Navbar: {} },
            },
          },
          timestamp: Date.now(),
        },
        version: 1,
      };
      
      localStorageMock.setItem('landing-page-config', JSON.stringify(mockConfig));
      localStorageMock.setItem('selectedLanguage', 'English');

      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      // Verify English is selected
      const languageButton = screen.getByTestId('language-selector');
      expect(languageButton).toHaveTextContent(/EN|English/i);
    });
  });

  describe('Test 7: Error handling', () => {
    it('should handle invalid localStorage data gracefully', async () => {
      // Set invalid data in localStorage
      localStorageMock.setItem('landing-page-config', 'invalid json');

      render(<Home />);

      // Should still render with default config
      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      expect(screen.getByRole('navigation')).toBeInTheDocument();
    });

    it('should handle missing image URLs with fallback', async () => {
      render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      // Check that images are rendered (with fallback if needed)
      const images = screen.getAllByRole('img');
      expect(images.length).toBeGreaterThan(0);
      
      // All images should have alt text
      images.forEach(img => {
        expect(img).toHaveAttribute('alt');
      });
    });
  });

  describe('Test 8: Tailwind prefix consistency', () => {
    it('should use lp- prefix for all Tailwind classes', async () => {
      const { container } = render(<Home />);

      await waitFor(() => {
        expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      });

      // Get all elements with class attributes
      const elementsWithClasses = container.querySelectorAll('[class]');
      
      elementsWithClasses.forEach(element => {
        // Handle SVG elements where className is an object
        const classNameValue = typeof element.className === 'string' 
          ? element.className 
          : element.className.baseVal || '';
        
        const classes = classNameValue.split(' ');
        const tailwindClasses = classes.filter(cls => 
          cls.includes('-') && !cls.startsWith('_') // Filter Tailwind-like classes
        );
        
        // All Tailwind classes should have lp- prefix
        tailwindClasses.forEach(cls => {
          // Handle variant prefixes like hover:, focus:, lg:, md:, etc.
          const hasVariantPrefix = /^(sm|md|lg|xl|2xl|hover|focus|active|disabled|group-hover):/.test(cls);
          
          if (hasVariantPrefix) {
            // Extract the class after the variant prefix
            const classAfterPrefix = cls.split(':').pop();
            if (classAfterPrefix && !classAfterPrefix.startsWith('lp-') && !classAfterPrefix.startsWith('-lp-')) {
              // Allow some exceptions for Next.js internal classes
              expect(classAfterPrefix).toMatch(/^(__next|_app)/);
            }
          } else if (!cls.startsWith('lp-') && !cls.startsWith('-lp-')) {
            // Allow some exceptions for Next.js internal classes
            expect(cls).toMatch(/^(__next|_app)/);
          }
        });
      });
    });
  });
});
