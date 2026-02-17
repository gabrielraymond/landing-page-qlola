/**
 * Navbar Component Unit Tests
 * 
 * Tests for the Navbar component including:
 * - Logo and menu items rendering
 * - Language selector functionality
 * - Auth buttons rendering
 * - Tailwind CSS prefix usage
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Navbar } from './Navbar';
import { NavbarConfig } from '../types/config';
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
    fromTo: jest.fn(),
  },
}));

describe('Navbar Component', () => {
  let mockConfig: NavbarConfig;
  let languageManager: LanguageManager;
  let mockOnLanguageChange: jest.Mock;
  let mockOnLogin: jest.Mock;
  let mockOnRegister: jest.Mock;

  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
    
    // Create mock config
    mockConfig = {
      logo: {
        contentType: 'image',
        fileData: {
          altText: 'Test Logo',
          fileUrl: 'https://example.com/logo.png'
        }
      },
      our_service: {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Layanan Kami',
          English: 'Our Service',
          Chinese: '我们的服务'
        }
      },
      our_clients: {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Klien Kami',
          English: 'Our Clients',
          Chinese: '我们的客户'
        }
      },
      news: {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Berita',
          English: 'News',
          Chinese: '新闻'
        }
      },
      contact_us: {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Hubungi Kami',
          English: 'Contact Us',
          Chinese: '联系我们'
        }
      },
      faq: {
        contentType: 'text_view',
        textData: {
          Bahasa: 'FAQ',
          English: 'FAQ',
          Chinese: '常见问题'
        }
      },
      login: {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Masuk',
          English: 'Login',
          Chinese: '登录'
        }
      },
      register: {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Daftar',
          English: 'Register',
          Chinese: '注册'
        }
      }
    };

    languageManager = new LanguageManager('English');
    mockOnLanguageChange = jest.fn();
    mockOnLogin = jest.fn();
    mockOnRegister = jest.fn();
  });

  it('renders logo from config', () => {
    render(
      <Navbar
        config={mockConfig}
        languageManager={languageManager}
        onLanguageChange={mockOnLanguageChange}
        onLogin={mockOnLogin}
        onRegister={mockOnRegister}
      />
    );

    const logo = screen.getByAltText('Test Logo');
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute('src', 'https://example.com/logo.png');
  });

  it('renders all menu items from config', () => {
    render(
      <Navbar
        config={mockConfig}
        languageManager={languageManager}
        onLanguageChange={mockOnLanguageChange}
        onLogin={mockOnLogin}
        onRegister={mockOnRegister}
      />
    );

    // Check all menu items are rendered with English text (using getAllByText for duplicates)
    expect(screen.getAllByText('Our Service').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Our Clients').length).toBeGreaterThan(0);
    expect(screen.getAllByText('News').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Contact Us').length).toBeGreaterThan(0);
    expect(screen.getAllByText('FAQ').length).toBeGreaterThan(0);
  });

  it('renders Login and Register buttons', () => {
    render(
      <Navbar
        config={mockConfig}
        languageManager={languageManager}
        onLanguageChange={mockOnLanguageChange}
        onLogin={mockOnLogin}
        onRegister={mockOnRegister}
      />
    );

    const loginButton = screen.getByRole('button', { name: 'Login' });
    const registerButton = screen.getByRole('button', { name: 'Register' });

    expect(loginButton).toBeInTheDocument();
    expect(registerButton).toBeInTheDocument();
  });

  it('calls onLogin when Login button is clicked', () => {
    render(
      <Navbar
        config={mockConfig}
        languageManager={languageManager}
        onLanguageChange={mockOnLanguageChange}
        onLogin={mockOnLogin}
        onRegister={mockOnRegister}
      />
    );

    const loginButton = screen.getByRole('button', { name: 'Login' });
    fireEvent.click(loginButton);

    expect(mockOnLogin).toHaveBeenCalledTimes(1);
  });

  it('calls onRegister when Register button is clicked', () => {
    render(
      <Navbar
        config={mockConfig}
        languageManager={languageManager}
        onLanguageChange={mockOnLanguageChange}
        onLogin={mockOnLogin}
        onRegister={mockOnRegister}
      />
    );

    const registerButton = screen.getByRole('button', { name: 'Register' });
    fireEvent.click(registerButton);

    expect(mockOnRegister).toHaveBeenCalledTimes(1);
  });

  it('displays language selector with 3 options', () => {
    render(
      <Navbar
        config={mockConfig}
        languageManager={languageManager}
        onLanguageChange={mockOnLanguageChange}
        onLogin={mockOnLogin}
        onRegister={mockOnRegister}
      />
    );

    // Find and click the language selector button
    const languageButton = screen.getByLabelText('Select language');
    expect(languageButton).toBeInTheDocument();
    expect(languageButton).toHaveTextContent('English'); // Current language is English (full name)

    // Open dropdown
    fireEvent.click(languageButton);

    // Check all 3 language options are present (full names)
    expect(screen.getByText('Bahasa Indonesia')).toBeInTheDocument();
    expect(screen.getAllByText('English')).toHaveLength(2); // One in button, one in dropdown
    expect(screen.getByText('中文')).toBeInTheDocument();
  });

  it('changes language when language option is selected', () => {
    render(
      <Navbar
        config={mockConfig}
        languageManager={languageManager}
        onLanguageChange={mockOnLanguageChange}
        onLogin={mockOnLogin}
        onRegister={mockOnRegister}
      />
    );

    // Open language dropdown
    const languageButton = screen.getByLabelText('Select language');
    fireEvent.click(languageButton);

    // Click on Chinese option
    const chineseOption = screen.getByText('中文');
    fireEvent.click(chineseOption);

    // Verify onLanguageChange was called with 'Chinese'
    expect(mockOnLanguageChange).toHaveBeenCalledWith('Chinese');
  });

  it('updates menu items text when language changes', () => {
    // Start with Bahasa
    const bahasaManager = new LanguageManager('Bahasa');
    const { rerender } = render(
      <Navbar
        config={mockConfig}
        languageManager={bahasaManager}
        onLanguageChange={mockOnLanguageChange}
        onLogin={mockOnLogin}
        onRegister={mockOnRegister}
      />
    );

    // Initially in Bahasa (using getAllByText for duplicates)
    expect(screen.getAllByText('Layanan Kami').length).toBeGreaterThan(0);

    // Change to English
    const englishManager = new LanguageManager('English');
    rerender(
      <Navbar
        config={mockConfig}
        languageManager={englishManager}
        onLanguageChange={mockOnLanguageChange}
        onLogin={mockOnLogin}
        onRegister={mockOnRegister}
      />
    );

    // Check text is now in English (using getAllByText for duplicates)
    expect(screen.getAllByText('Our Service').length).toBeGreaterThan(0);
  });

  it('uses Tailwind CSS classes with lp- prefix', () => {
    const { container } = render(
      <Navbar
        config={mockConfig}
        languageManager={languageManager}
        onLanguageChange={mockOnLanguageChange}
        onLogin={mockOnLogin}
        onRegister={mockOnRegister}
      />
    );

    // Check that the nav element has lp- prefixed classes
    const nav = container.querySelector('nav');
    expect(nav).toHaveClass('lp-w-full', 'lp-py-4', 'lp-px-8');
    // Note: Initial state is transparent, not lp-bg-white
  });

  it('uses fallback logo when URL is invalid', () => {
    const invalidConfig = {
      ...mockConfig,
      logo: {
        contentType: 'image' as const,
        fileData: {
          altText: 'Test Logo',
          fileUrl: 'invalid-url'
        }
      }
    };

    render(
      <Navbar
        config={invalidConfig}
        languageManager={languageManager}
        onLanguageChange={mockOnLanguageChange}
        onLogin={mockOnLogin}
        onRegister={mockOnRegister}
      />
    );

    const logo = screen.getByAltText('Test Logo');
    expect(logo).toBeInTheDocument();
    // Should use fallback URL
    expect(logo).toHaveAttribute('src', expect.stringContaining('placeholder'));
  });

  it('closes language dropdown after selecting a language', () => {
    render(
      <Navbar
        config={mockConfig}
        languageManager={languageManager}
        onLanguageChange={mockOnLanguageChange}
        onLogin={mockOnLogin}
        onRegister={mockOnRegister}
      />
    );

    // Open dropdown
    const languageButton = screen.getByLabelText('Select language');
    fireEvent.click(languageButton);

    // Verify dropdown is open (all 3 options visible)
    expect(screen.getByText('ID')).toBeInTheDocument();

    // Select a language
    const idOption = screen.getByText('Bahasa Indonesia');
    fireEvent.click(idOption);

    // Dropdown should close - only one 'Bahasa Indonesia' should remain (in the button)
    const idElements = screen.queryAllByText('Bahasa Indonesia');
    expect(idElements).toHaveLength(1);
  });

  describe('Sticky Behavior', () => {
    beforeEach(() => {
      // Mock window.innerHeight
      Object.defineProperty(window, 'innerHeight', {
        writable: true,
        configurable: true,
        value: 800,
      });

      // Mock window.scrollY
      Object.defineProperty(window, 'scrollY', {
        writable: true,
        configurable: true,
        value: 0,
      });
    });

    it('becomes sticky when scrolling past viewport height', () => {
      const { container } = render(
        <Navbar
          config={mockConfig}
          languageManager={languageManager}
          onLanguageChange={mockOnLanguageChange}
          onLogin={mockOnLogin}
          onRegister={mockOnRegister}
        />
      );

      const nav = container.querySelector('nav');
      
      // Initially not sticky (transparent background)
      expect(nav).not.toHaveClass('lp-fixed');

      // Scroll past threshold
      Object.defineProperty(window, 'scrollY', { value: 900 });
      fireEvent.scroll(window);

      // Should become sticky
      expect(nav).toHaveClass('lp-fixed', 'lp-top-0', 'lp-shadow-md', 'lp-z-50');
    });

    it('returns to normal when scrolling back up', () => {
      const { container } = render(
        <Navbar
          config={mockConfig}
          languageManager={languageManager}
          onLanguageChange={mockOnLanguageChange}
          onLogin={mockOnLogin}
          onRegister={mockOnRegister}
        />
      );

      const nav = container.querySelector('nav');

      // Scroll down to make it sticky
      Object.defineProperty(window, 'scrollY', { value: 900 });
      fireEvent.scroll(window);
      expect(nav).toHaveClass('lp-fixed');

      // Scroll back up
      Object.defineProperty(window, 'scrollY', { value: 500 });
      fireEvent.scroll(window);

      // Should return to normal
      expect(nav).not.toHaveClass('lp-fixed');
    });

    it('applies GSAP animation when becoming sticky', () => {
      const mockFromTo = gsap.fromTo as jest.Mock;
      mockFromTo.mockClear();

      render(
        <Navbar
          config={mockConfig}
          languageManager={languageManager}
          onLanguageChange={mockOnLanguageChange}
          onLogin={mockOnLogin}
          onRegister={mockOnRegister}
        />
      );

      // Scroll past threshold to trigger sticky
      Object.defineProperty(window, 'scrollY', { value: 900 });
      fireEvent.scroll(window);

      // GSAP animation should be called
      expect(mockFromTo).toHaveBeenCalled();
      
      // Check animation parameters
      const callArgs = mockFromTo.mock.calls[0];
      expect(callArgs[1]).toEqual({ opacity: 0, y: -20 }); // from
      expect(callArgs[2]).toMatchObject({
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: 'power2.out'
      }); // to
    });

    it('removes scroll listener on unmount', () => {
      const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');

      const { unmount } = render(
        <Navbar
          config={mockConfig}
          languageManager={languageManager}
          onLanguageChange={mockOnLanguageChange}
          onLogin={mockOnLogin}
          onRegister={mockOnRegister}
        />
      );

      unmount();

      expect(removeEventListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
      removeEventListenerSpy.mockRestore();
    });
  });

  describe('Language Selector Functionality', () => {
    it('calls languageManager.setLanguage when language is selected', () => {
      const setLanguageSpy = jest.spyOn(languageManager, 'setLanguage');

      render(
        <Navbar
          config={mockConfig}
          languageManager={languageManager}
          onLanguageChange={mockOnLanguageChange}
          onLogin={mockOnLogin}
          onRegister={mockOnRegister}
        />
      );

      // Open dropdown and select Bahasa
      const languageButton = screen.getByLabelText('Select language');
      fireEvent.click(languageButton);
      
      const bahasaOption = screen.getByText('ID');
      fireEvent.click(bahasaOption);

      expect(setLanguageSpy).toHaveBeenCalledWith('Bahasa');
      setLanguageSpy.mockRestore();
    });

    it('calls onLanguageChange callback when language is selected', () => {
      render(
        <Navbar
          config={mockConfig}
          languageManager={languageManager}
          onLanguageChange={mockOnLanguageChange}
          onLogin={mockOnLogin}
          onRegister={mockOnRegister}
        />
      );

      // Open dropdown and select Chinese
      const languageButton = screen.getByLabelText('Select language');
      fireEvent.click(languageButton);
      
      const chineseOption = screen.getByText('中文');
      fireEvent.click(chineseOption);

      expect(mockOnLanguageChange).toHaveBeenCalledWith('Chinese');
    });

    it('updates UI to show selected language', () => {
      const { rerender } = render(
        <Navbar
          config={mockConfig}
          languageManager={languageManager}
          onLanguageChange={mockOnLanguageChange}
          onLogin={mockOnLogin}
          onRegister={mockOnRegister}
        />
      );

      // Initially shows EN
      expect(screen.getByLabelText('Select language')).toHaveTextContent('EN');

      // Change to Chinese
      const chineseManager = new LanguageManager('Chinese');
      rerender(
        <Navbar
          config={mockConfig}
          languageManager={chineseManager}
          onLanguageChange={mockOnLanguageChange}
          onLogin={mockOnLogin}
          onRegister={mockOnRegister}
        />
      );

      // Should now show 中文 (Chinese full name)
      expect(screen.getByLabelText('Select language')).toHaveTextContent('中文');
    });

    it('shows full language names instead of abbreviations', () => {
      render(
        <Navbar
          config={mockConfig}
          languageManager={languageManager}
          onLanguageChange={mockOnLanguageChange}
          onLogin={mockOnLogin}
          onRegister={mockOnRegister}
        />
      );

      const languageButton = screen.getByLabelText('Select language');
      fireEvent.click(languageButton);

      // Check for full names
      expect(screen.getByText('Bahasa Indonesia')).toBeInTheDocument();
      expect(screen.getAllByText('English').length).toBeGreaterThan(0);
      expect(screen.getByText('中文')).toBeInTheDocument();
    });
  });
});
