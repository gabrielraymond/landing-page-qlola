/**
 * Unit tests for HeroSection Component
 * 
 * Tests rendering, layout, and integration of child components
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HeroSection } from './HeroSection';
import { AppConfig } from '../types/config';
import { LanguageManager } from '../utils/languageManager';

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

describe('HeroSection Component', () => {
  const mockConfig: AppConfig['state']['content']['Hero Section'] = {
    hero_section_image: {
      HeroSectionImage: {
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
      },
    },
    hero_section_login: {
      Login: {
        title: {
          contentType: 'text_view',
          textData: {
            Bahasa: 'Masuk ke Akun Anda',
            English: 'Login to Your Account',
            Chinese: '登录您的账户',
          },
        },
        corp_id: {
          contentType: 'form_placeholder',
          textData: {
            Bahasa: 'ID Korporat',
            English: 'Corporate ID',
            Chinese: '企业ID',
          },
        },
        user_id: {
          contentType: 'form_placeholder',
          textData: {
            Bahasa: 'ID Pengguna',
            English: 'User ID',
            Chinese: '用户ID',
          },
        },
        password: {
          contentType: 'form_placeholder',
          textData: {
            Bahasa: 'Kata Sandi',
            English: 'Password',
            Chinese: '密码',
          },
        },
        forgot_password: {
          contentType: 'link',
          textData: {
            Bahasa: 'Lupa Kata Sandi?',
            English: 'Forgot Password?',
            Chinese: '忘记密码？',
          },
          linkData: {
            link: '/forgot-password',
          },
        },
        text_button: {
          contentType: 'text_view',
          textData: {
            Bahasa: 'Masuk',
            English: 'Log in',
            Chinese: '登录',
          },
        },
      },
    },
  };

  let mockLanguageManager: LanguageManager;

  beforeEach(() => {
    mockLanguageManager = new LanguageManager('Bahasa');
  });

  test('renders all child components', () => {
    render(<HeroSection config={mockConfig} languageManager={mockLanguageManager} />);

    // Check for Hero Picture content
    expect(screen.getByText('Solusi Komprehensif')).toBeInTheDocument();
    expect(screen.getByText('Layanan Terpercaya')).toBeInTheDocument();
    expect(screen.getByText('Inovasi Digital')).toBeInTheDocument();

    // Check for Hero Login content
    expect(screen.getByText('Masuk ke Akun Anda')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('ID Korporat')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('ID Pengguna')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Kata Sandi')).toBeInTheDocument();
  });

  test('uses responsive grid layout with Tailwind CSS prefix', () => {
    const { container } = render(
      <HeroSection config={mockConfig} languageManager={mockLanguageManager} />
    );

    // Check for grid layout classes with lp- prefix
    const section = container.querySelector('section');
    expect(section).toHaveClass('lp-grid');
    expect(section).toHaveClass('lp-grid-cols-1');
    expect(section).toHaveClass('lg:lp-grid-cols-2');
    expect(section).toHaveClass('lp-gap-0');
    expect(section).toHaveClass('lp-min-h-screen');
  });

  test('renders Hero Picture in left column', () => {
    const { container } = render(
      <HeroSection config={mockConfig} languageManager={mockLanguageManager} />
    );

    const section = container.querySelector('section');
    const leftColumn = section?.firstElementChild;
    
    expect(leftColumn).toHaveClass('lp-flex');
    expect(leftColumn).toHaveClass('lp-items-center');
    expect(leftColumn).toHaveClass('lp-justify-center');
  });

  test('renders Hero Login in right column', () => {
    const { container } = render(
      <HeroSection config={mockConfig} languageManager={mockLanguageManager} />
    );

    const section = container.querySelector('section');
    const rightColumn = section?.lastElementChild;
    
    expect(rightColumn).toHaveClass('lp-flex');
    expect(rightColumn).toHaveClass('lp-flex-col');
    expect(rightColumn).toHaveClass('lp-justify-center');
    expect(rightColumn).toHaveClass('lp-items-center');
  });

  test('passes correct config to HeroPicture component', () => {
    render(<HeroSection config={mockConfig} languageManager={mockLanguageManager} />);

    // Verify HeroPicture receives correct data by checking rendered content
    expect(screen.getByAltText('Building illustration')).toBeInTheDocument();
    expect(screen.getByAltText('Icon 1')).toBeInTheDocument();
    expect(screen.getByAltText('Icon 2')).toBeInTheDocument();
    expect(screen.getByAltText('Icon 3')).toBeInTheDocument();
  });

  test('passes correct config to HeroLogin component', () => {
    render(<HeroSection config={mockConfig} languageManager={mockLanguageManager} />);

    // Verify HeroLogin receives correct data by checking form elements
    expect(screen.getByText('Masuk ke Akun Anda')).toBeInTheDocument();
    expect(screen.getByText('Lupa Kata Sandi?')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Masuk' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sign Up' })).toBeInTheDocument();
  });

  test('passes languageManager to both child components', () => {
    const englishManager = new LanguageManager('English');
    render(<HeroSection config={mockConfig} languageManager={englishManager} />);

    // Verify English text is rendered from both components
    expect(screen.getByText('Comprehensive Solutions')).toBeInTheDocument();
    expect(screen.getByText('Login to Your Account')).toBeInTheDocument();
  });

  test('passes onLogin callback to HeroLogin component', () => {
    const mockOnLogin = jest.fn();
    render(
      <HeroSection 
        config={mockConfig} 
        languageManager={mockLanguageManager}
        onLogin={mockOnLogin}
      />
    );

    // The callback should be passed to HeroLogin (tested in HeroLogin tests)
    expect(screen.getByRole('button', { name: 'Masuk' })).toBeInTheDocument();
  });

  test('passes onSignUp callback to HeroLogin component', () => {
    const mockOnSignUp = jest.fn();
    render(
      <HeroSection 
        config={mockConfig} 
        languageManager={mockLanguageManager}
        onSignUp={mockOnSignUp}
      />
    );

    // The callback should be passed to HeroLogin (tested in HeroLogin tests)
    expect(screen.getByRole('button', { name: 'Sign Up' })).toBeInTheDocument();
  });

  test('applies no gap spacing between columns', () => {
    const { container } = render(
      <HeroSection config={mockConfig} languageManager={mockLanguageManager} />
    );

    const section = container.querySelector('section');
    expect(section).toHaveClass('lp-gap-0');
  });

  test('renders with Chinese language', () => {
    const chineseManager = new LanguageManager('Chinese');
    render(<HeroSection config={mockConfig} languageManager={chineseManager} />);

    // Verify Chinese text is rendered from both components
    expect(screen.getByText('综合解决方案')).toBeInTheDocument();
    expect(screen.getByText('登录您的账户')).toBeInTheDocument();
  });
});
