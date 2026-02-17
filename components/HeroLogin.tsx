/**
 * Hero Login Component
 * 
 * Displays a login form with Corporate ID, User ID, and Password inputs.
 * Supports password visibility toggle and multi-language text.
 * Includes logo, heading, forgot password link, and action buttons.
 * 
 * Validates Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 2.10, 2.11
 */

import React, { useState } from 'react';
import Image from 'next/image';
import { HeroSectionLoginConfig } from '../types/config';
import { LanguageManager } from '../utils/languageManager';

interface HeroLoginProps {
  config: HeroSectionLoginConfig;
  languageManager: LanguageManager;
  onLogin?: (credentials: LoginCredentials) => void;
  onSignUp?: () => void;
}

export interface LoginCredentials {
  corporateId: string;
  userId: string;
  password: string;
}

interface FormErrors {
  corporateId?: string;
  userId?: string;
  password?: string;
}

/**
 * HeroLogin Component
 * 
 * Renders the login form with all input fields, validation, and action buttons.
 */
export const HeroLogin: React.FC<HeroLoginProps> = ({ 
  config, 
  languageManager,
  onLogin,
  onSignUp
}) => {
  // Form state
  const [corporateId, setCorporateId] = useState('');
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  // Get text from config
  const heading = languageManager.getText(config.title);
  const corpIdPlaceholder = languageManager.getText(config.corp_id);
  const userIdPlaceholder = languageManager.getText(config.user_id);
  const passwordPlaceholder = languageManager.getText(config.password);
  const forgotPasswordText = languageManager.getText(config.forgot_password);
  const loginButtonText = languageManager.getText(config.text_button);

  // Get logo URL with fallback
  const logoUrl = 'https://via.placeholder.com/200x60/0066CC/FFFFFF?text=Qlola+by+BRI';

  // Validation functions
  const validateCorporateId = (value: string): string | undefined => {
    if (!value.trim()) {
      return 'Corporate ID is required';
    }
    if (!/^[a-zA-Z0-9]+$/.test(value)) {
      return 'Corporate ID must be alphanumeric';
    }
    return undefined;
  };

  const validateUserId = (value: string): string | undefined => {
    if (!value.trim()) {
      return 'User ID is required';
    }
    if (!/^[a-zA-Z0-9]+$/.test(value)) {
      return 'User ID must be alphanumeric';
    }
    return undefined;
  };

  const validatePassword = (value: string): string | undefined => {
    if (!value) {
      return 'Password is required';
    }
    if (value.length < 8) {
      return 'Password must be at least 8 characters';
    }
    return undefined;
  };

  // Validate all fields
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {
      corporateId: validateCorporateId(corporateId),
      userId: validateUserId(userId),
      password: validatePassword(password)
    };

    setErrors(newErrors);
    
    // Return true if no errors
    return !newErrors.corporateId && !newErrors.userId && !newErrors.password;
  };

  // Handle field blur for validation
  const handleBlur = (field: string) => {
    setTouched({ ...touched, [field]: true });
    
    // Validate the specific field
    const newErrors = { ...errors };
    if (field === 'corporateId') {
      newErrors.corporateId = validateCorporateId(corporateId);
    } else if (field === 'userId') {
      newErrors.userId = validateUserId(userId);
    } else if (field === 'password') {
      newErrors.password = validatePassword(password);
    }
    setErrors(newErrors);
  };

  // Handle password visibility toggle
  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  // Handle login submission
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all fields as touched
    setTouched({
      corporateId: true,
      userId: true,
      password: true
    });

    // Validate form
    if (!validateForm()) {
      return;
    }
    
    if (onLogin) {
      onLogin({
        corporateId,
        userId,
        password
      });
    }
  };

  // Handle sign up
  const handleSignUp = () => {
    if (onSignUp) {
      onSignUp();
    }
  };

  return (
    <div className="lp-w-full lp-max-w-md">
      {/* Logo */}
      <div className="lp-flex lp-justify-start lp-mb-8">
        <div className="lp-relative lp-w-48 lp-h-14">
          <Image
            src={logoUrl}
            alt="Qlola by BRI Logo"
            fill
            className="lp-object-contain"
            priority
          />
        </div>
      </div>

      {/* Heading */}
      <h1 className="lp-text-5xl lg:lp-text-6xl lp-font-normal lp-text-gray-900 lp-mb-12 lp-leading-tight" style={{ letterSpacing: '-0.03em' }}>
        {heading}
      </h1>

      {/* Login Form */}
      <form onSubmit={handleLogin} className="lp-space-y-4">
        {/* Corporate ID Input */}
        <div>
          <input
            type="text"
            value={corporateId}
            onChange={(e) => setCorporateId(e.target.value)}
            onBlur={() => handleBlur('corporateId')}
            placeholder={corpIdPlaceholder}
            className={`lp-w-full lp-px-0 lp-py-3 lp-border-0 lp-border-b-2 lp-bg-transparent focus:lp-outline-none lp-transition-colors ${
              touched.corporateId && errors.corporateId
                ? 'lp-border-red-500 focus:lp-border-red-500'
                : 'lp-border-gray-300 focus:lp-border-blue-600'
            }`}
            aria-invalid={touched.corporateId && !!errors.corporateId}
            aria-describedby={touched.corporateId && errors.corporateId ? 'corporateId-error' : undefined}
          />
          {touched.corporateId && errors.corporateId && (
            <p id="corporateId-error" className="lp-mt-1 lp-text-sm lp-text-red-600">
              {errors.corporateId}
            </p>
          )}
        </div>

        {/* User ID Input */}
        <div>
          <input
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            onBlur={() => handleBlur('userId')}
            placeholder={userIdPlaceholder}
            className={`lp-w-full lp-px-0 lp-py-3 lp-border-0 lp-border-b-2 lp-bg-transparent focus:lp-outline-none lp-transition-colors ${
              touched.userId && errors.userId
                ? 'lp-border-red-500 focus:lp-border-red-500'
                : 'lp-border-gray-300 focus:lp-border-blue-600'
            }`}
            aria-invalid={touched.userId && !!errors.userId}
            aria-describedby={touched.userId && errors.userId ? 'userId-error' : undefined}
          />
          {touched.userId && errors.userId && (
            <p id="userId-error" className="lp-mt-1 lp-text-sm lp-text-red-600">
              {errors.userId}
            </p>
          )}
        </div>

        {/* Password Input with Toggle */}
        <div>
          <div className="lp-relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => handleBlur('password')}
              placeholder={passwordPlaceholder}
              className={`lp-w-full lp-px-0 lp-py-3 lp-pr-10 lp-border-0 lp-border-b-2 lp-bg-transparent focus:lp-outline-none lp-transition-colors ${
                touched.password && errors.password
                  ? 'lp-border-red-500 focus:lp-border-red-500'
                  : 'lp-border-gray-300 focus:lp-border-blue-600'
              }`}
              aria-invalid={touched.password && !!errors.password}
              aria-describedby={touched.password && errors.password ? 'password-error' : undefined}
            />
            <button
              type="button"
              data-testid="password-toggle"
              onClick={handleTogglePassword}
              className="lp-absolute lp-right-0 lp-top-1/2 lp-transform -lp-translate-y-1/2 lp-text-gray-400 hover:lp-text-gray-600 lp-transition-colors"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <svg className="lp-w-5 lp-h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                </svg>
              ) : (
                <svg className="lp-w-5 lp-h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>
          {touched.password && errors.password && (
            <p id="password-error" className="lp-mt-1 lp-text-sm lp-text-red-600">
              {errors.password}
            </p>
          )}
        </div>

        {/* Forgot Password Link */}
        <div className="lp-text-right">
          <a
            href={config.forgot_password?.linkData?.link || '/forgot-password'}
            className="lp-text-sm lp-text-blue-600 hover:lp-text-blue-700 hover:lp-underline lp-transition-colors"
          >
            {forgotPasswordText}
          </a>
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className="lp-w-full lp-bg-blue-600 lp-text-white lp-py-3 lp-rounded-lg lp-font-semibold hover:lp-bg-blue-700 lp-transition-all lp-shadow-md hover:lp-shadow-lg lp-text-base"
        >
          {loginButtonText}
        </button>

        {/* Sign Up Button */}
        <button
          type="button"
          onClick={handleSignUp}
          className="lp-w-full lp-bg-white lp-text-blue-600 lp-border-2 lp-border-blue-600 lp-py-3 lp-rounded-lg lp-font-semibold hover:lp-bg-blue-50 lp-transition-all lp-text-base"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default HeroLogin;
