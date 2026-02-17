/**
 * Unit Tests for HeroLogin Component
 * 
 * Tests rendering, form interactions, password toggle, and button functionality.
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HeroLogin } from './HeroLogin';
import { HeroSectionLoginConfig } from '../types/config';
import { LanguageManager } from '../utils/languageManager';

// Mock Next.js Image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />;
  },
}));

describe('HeroLogin Component', () => {
  const mockConfig: HeroSectionLoginConfig = {
    title: {
      contentType: 'text_view',
      textData: {
        Bahasa: 'Selamat Datang',
        English: 'Welcome',
        Chinese: '欢迎'
      }
    },
    corp_id: {
      contentType: 'form_placeholder',
      textData: {
        Bahasa: 'ID Korporat',
        English: 'Corporate ID',
        Chinese: '企业ID'
      }
    },
    user_id: {
      contentType: 'form_placeholder',
      textData: {
        Bahasa: 'ID Pengguna',
        English: 'User ID',
        Chinese: '用户ID'
      }
    },
    password: {
      contentType: 'form_placeholder',
      textData: {
        Bahasa: 'Kata Sandi',
        English: 'Password',
        Chinese: '密码'
      }
    },
    forgot_password: {
      contentType: 'link',
      textData: {
        Bahasa: 'Lupa Kata Sandi?',
        English: 'Forgot Password?',
        Chinese: '忘记密码？'
      },
      linkData: {
        link: '/forgot-password'
      }
    },
    text_button: {
      contentType: 'text_view',
      textData: {
        Bahasa: 'Masuk',
        English: 'Log in',
        Chinese: '登录'
      }
    }
  };

  let languageManager: LanguageManager;

  beforeEach(() => {
    languageManager = new LanguageManager('Bahasa'); // Changed to Bahasa as default
  });

  test('renders all form fields with correct placeholders', () => {
    render(<HeroLogin config={mockConfig} languageManager={languageManager} />);

    // Check heading
    expect(screen.getByText('Selamat Datang')).toBeInTheDocument();

    // Check input fields by placeholder (Bahasa)
    expect(screen.getByPlaceholderText('ID Korporat')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('ID Pengguna')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Kata Sandi')).toBeInTheDocument();
  });

  test('renders forgot password link', () => {
    render(<HeroLogin config={mockConfig} languageManager={languageManager} />);

    const forgotPasswordLink = screen.getByText('Lupa Kata Sandi?');
    expect(forgotPasswordLink).toBeInTheDocument();
    expect(forgotPasswordLink).toHaveAttribute('href', '/forgot-password');
  });

  test('renders Login and Sign Up buttons', () => {
    render(<HeroLogin config={mockConfig} languageManager={languageManager} />);

    expect(screen.getByText('Masuk')).toBeInTheDocument();
    expect(screen.getByText('Sign Up')).toBeInTheDocument();
  });

  test('password visibility toggle works', () => {
    render(<HeroLogin config={mockConfig} languageManager={languageManager} />);

    const passwordInput = screen.getByPlaceholderText('Kata Sandi') as HTMLInputElement;
    const toggleButton = screen.getByLabelText(/password/i);

    // Initially password should be hidden
    expect(passwordInput.type).toBe('password');

    // Click toggle to show password
    fireEvent.click(toggleButton);
    expect(passwordInput.type).toBe('text');

    // Click toggle again to hide password
    fireEvent.click(toggleButton);
    expect(passwordInput.type).toBe('password');
  });

  test('form inputs update on change', () => {
    render(<HeroLogin config={mockConfig} languageManager={languageManager} />);

    const corpIdInput = screen.getByPlaceholderText('ID Korporat') as HTMLInputElement;
    const userIdInput = screen.getByPlaceholderText('ID Pengguna') as HTMLInputElement;
    const passwordInput = screen.getByPlaceholderText('Kata Sandi') as HTMLInputElement;

    // Type into inputs
    fireEvent.change(corpIdInput, { target: { value: 'CORP123' } });
    fireEvent.change(userIdInput, { target: { value: 'USER456' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });

    // Check values
    expect(corpIdInput.value).toBe('CORP123');
    expect(userIdInput.value).toBe('USER456');
    expect(passwordInput.value).toBe('password123');
  });

  test('calls onLogin with credentials when form is submitted', () => {
    const mockOnLogin = jest.fn();
    render(<HeroLogin config={mockConfig} languageManager={languageManager} onLogin={mockOnLogin} />);

    const corpIdInput = screen.getByPlaceholderText('ID Korporat');
    const userIdInput = screen.getByPlaceholderText('ID Pengguna');
    const passwordInput = screen.getByPlaceholderText('Kata Sandi');
    const loginButton = screen.getByText('Masuk');

    // Fill form
    fireEvent.change(corpIdInput, { target: { value: 'CORP123' } });
    fireEvent.change(userIdInput, { target: { value: 'USER456' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });

    // Submit form
    fireEvent.click(loginButton);

    // Check callback was called with correct data
    expect(mockOnLogin).toHaveBeenCalledWith({
      corporateId: 'CORP123',
      userId: 'USER456',
      password: 'password123'
    });
  });

  test('calls onSignUp when Sign Up button is clicked', () => {
    const mockOnSignUp = jest.fn();
    render(<HeroLogin config={mockConfig} languageManager={languageManager} onSignUp={mockOnSignUp} />);

    const signUpButton = screen.getByText('Sign Up');
    fireEvent.click(signUpButton);

    expect(mockOnSignUp).toHaveBeenCalled();
  });

  test('uses Tailwind classes with lp- prefix', () => {
    const { container } = render(<HeroLogin config={mockConfig} languageManager={languageManager} />);

    // Check that elements have lp- prefixed classes
    const formContainer = container.querySelector('.lp-bg-white');
    expect(formContainer).toBeInTheDocument();

    const inputs = container.querySelectorAll('.lp-w-full');
    expect(inputs.length).toBeGreaterThan(0);
  });

  test('renders with different language', () => {
    const bahasaManager = new LanguageManager('Bahasa');
    render(<HeroLogin config={mockConfig} languageManager={bahasaManager} />);

    expect(screen.getByText('Selamat Datang')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('ID Korporat')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('ID Pengguna')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Kata Sandi')).toBeInTheDocument();
    expect(screen.getByText('Lupa Kata Sandi?')).toBeInTheDocument();
    expect(screen.getByText('Masuk')).toBeInTheDocument();
  });

  // Validation Tests
  describe('Form Validation', () => {
    test('shows error when Corporate ID is empty on blur', () => {
      render(<HeroLogin config={mockConfig} languageManager={languageManager} />);

      const corpIdInput = screen.getByPlaceholderText('ID Korporat');
      
      // Focus and blur without entering value
      fireEvent.focus(corpIdInput);
      fireEvent.blur(corpIdInput);

      expect(screen.getByText('Corporate ID is required')).toBeInTheDocument();
    });

    test('shows error when Corporate ID contains non-alphanumeric characters', () => {
      render(<HeroLogin config={mockConfig} languageManager={languageManager} />);

      const corpIdInput = screen.getByPlaceholderText('ID Korporat');
      
      fireEvent.change(corpIdInput, { target: { value: 'CORP-123!' } });
      fireEvent.blur(corpIdInput);

      expect(screen.getByText('Corporate ID must be alphanumeric')).toBeInTheDocument();
    });

    test('shows error when User ID is empty on blur', () => {
      render(<HeroLogin config={mockConfig} languageManager={languageManager} />);

      const userIdInput = screen.getByPlaceholderText('ID Pengguna');
      
      fireEvent.focus(userIdInput);
      fireEvent.blur(userIdInput);

      expect(screen.getByText('User ID is required')).toBeInTheDocument();
    });

    test('shows error when User ID contains non-alphanumeric characters', () => {
      render(<HeroLogin config={mockConfig} languageManager={languageManager} />);

      const userIdInput = screen.getByPlaceholderText('ID Pengguna');
      
      fireEvent.change(userIdInput, { target: { value: 'user@123' } });
      fireEvent.blur(userIdInput);

      expect(screen.getByText('User ID must be alphanumeric')).toBeInTheDocument();
    });

    test('shows error when Password is empty on blur', () => {
      render(<HeroLogin config={mockConfig} languageManager={languageManager} />);

      const passwordInput = screen.getByPlaceholderText('Kata Sandi');
      
      fireEvent.focus(passwordInput);
      fireEvent.blur(passwordInput);

      expect(screen.getByText('Password is required')).toBeInTheDocument();
    });

    test('shows error when Password is less than 8 characters', () => {
      render(<HeroLogin config={mockConfig} languageManager={languageManager} />);

      const passwordInput = screen.getByPlaceholderText('Kata Sandi');
      
      fireEvent.change(passwordInput, { target: { value: 'pass123' } });
      fireEvent.blur(passwordInput);

      expect(screen.getByText('Password must be at least 8 characters')).toBeInTheDocument();
    });

    test('does not show error for valid Corporate ID', () => {
      render(<HeroLogin config={mockConfig} languageManager={languageManager} />);

      const corpIdInput = screen.getByPlaceholderText('ID Korporat');
      
      fireEvent.change(corpIdInput, { target: { value: 'CORP123' } });
      fireEvent.blur(corpIdInput);

      expect(screen.queryByText('Corporate ID is required')).not.toBeInTheDocument();
      expect(screen.queryByText('Corporate ID must be alphanumeric')).not.toBeInTheDocument();
    });

    test('does not show error for valid User ID', () => {
      render(<HeroLogin config={mockConfig} languageManager={languageManager} />);

      const userIdInput = screen.getByPlaceholderText('ID Pengguna');
      
      fireEvent.change(userIdInput, { target: { value: 'USER456' } });
      fireEvent.blur(userIdInput);

      expect(screen.queryByText('User ID is required')).not.toBeInTheDocument();
      expect(screen.queryByText('User ID must be alphanumeric')).not.toBeInTheDocument();
    });

    test('does not show error for valid Password', () => {
      render(<HeroLogin config={mockConfig} languageManager={languageManager} />);

      const passwordInput = screen.getByPlaceholderText('Kata Sandi');
      
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.blur(passwordInput);

      expect(screen.queryByText('Password is required')).not.toBeInTheDocument();
      expect(screen.queryByText('Password must be at least 8 characters')).not.toBeInTheDocument();
    });

    test('prevents form submission when validation fails', () => {
      const mockOnLogin = jest.fn();
      render(<HeroLogin config={mockConfig} languageManager={languageManager} onLogin={mockOnLogin} />);

      const loginButton = screen.getByText('Masuk');

      // Submit form without filling fields
      fireEvent.click(loginButton);

      // Check that onLogin was not called
      expect(mockOnLogin).not.toHaveBeenCalled();

      // Check that error messages are displayed
      expect(screen.getByText('Corporate ID is required')).toBeInTheDocument();
      expect(screen.getByText('User ID is required')).toBeInTheDocument();
      expect(screen.getByText('Password is required')).toBeInTheDocument();
    });

    test('allows form submission when all fields are valid', () => {
      const mockOnLogin = jest.fn();
      render(<HeroLogin config={mockConfig} languageManager={languageManager} onLogin={mockOnLogin} />);

      const corpIdInput = screen.getByPlaceholderText('ID Korporat');
      const userIdInput = screen.getByPlaceholderText('ID Pengguna');
      const passwordInput = screen.getByPlaceholderText('Kata Sandi');
      const loginButton = screen.getByText('Masuk');

      // Fill form with valid data
      fireEvent.change(corpIdInput, { target: { value: 'CORP123' } });
      fireEvent.change(userIdInput, { target: { value: 'USER456' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });

      // Submit form
      fireEvent.click(loginButton);

      // Check that onLogin was called
      expect(mockOnLogin).toHaveBeenCalledWith({
        corporateId: 'CORP123',
        userId: 'USER456',
        password: 'password123'
      });
    });

    test('applies error styling to inputs with validation errors', () => {
      render(<HeroLogin config={mockConfig} languageManager={languageManager} />);

      const corpIdInput = screen.getByPlaceholderText('ID Korporat');
      
      // Trigger validation error
      fireEvent.focus(corpIdInput);
      fireEvent.blur(corpIdInput);

      // Check that input has error styling
      expect(corpIdInput).toHaveClass('lp-border-red-500');
      expect(corpIdInput).toHaveAttribute('aria-invalid', 'true');
    });

    test('applies success styling to valid inputs', () => {
      render(<HeroLogin config={mockConfig} languageManager={languageManager} />);

      const corpIdInput = screen.getByPlaceholderText('ID Korporat');
      
      // Enter valid value
      fireEvent.change(corpIdInput, { target: { value: 'CORP123' } });
      fireEvent.blur(corpIdInput);

      // Check that input has normal styling (not error styling)
      expect(corpIdInput).toHaveClass('lp-border-gray-300');
      expect(corpIdInput).toHaveAttribute('aria-invalid', 'false');
    });

    test('validates on submit even if fields were not touched', () => {
      const mockOnLogin = jest.fn();
      render(<HeroLogin config={mockConfig} languageManager={languageManager} onLogin={mockOnLogin} />);

      const loginButton = screen.getByText('Masuk');

      // Submit without touching any fields
      fireEvent.click(loginButton);

      // All error messages should appear
      expect(screen.getByText('Corporate ID is required')).toBeInTheDocument();
      expect(screen.getByText('User ID is required')).toBeInTheDocument();
      expect(screen.getByText('Password is required')).toBeInTheDocument();
      expect(mockOnLogin).not.toHaveBeenCalled();
    });

    test('clears error when user corrects invalid input', () => {
      render(<HeroLogin config={mockConfig} languageManager={languageManager} />);

      const corpIdInput = screen.getByPlaceholderText('ID Korporat');
      
      // Enter invalid value
      fireEvent.change(corpIdInput, { target: { value: 'CORP-123' } });
      fireEvent.blur(corpIdInput);
      expect(screen.getByText('Corporate ID must be alphanumeric')).toBeInTheDocument();

      // Correct the value
      fireEvent.change(corpIdInput, { target: { value: 'CORP123' } });
      fireEvent.blur(corpIdInput);

      // Error should be cleared
      expect(screen.queryByText('Corporate ID must be alphanumeric')).not.toBeInTheDocument();
    });
  });
});
