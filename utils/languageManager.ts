/**
 * Language Manager
 * 
 * Manages language selection and text retrieval for multi-language support.
 * Provides fallback to 'Bahasa' when text for selected language is unavailable.
 * Persists language selection in localStorage.
 * 
 * Validates Requirements: 5.1, 5.2, 5.3, 5.6, 5.7
 */

import { ContentData } from '../types/config';

const LANGUAGE_STORAGE_KEY = 'selectedLanguage';

export type Language = 'Bahasa' | 'English' | 'Chinese';

/**
 * Fallback URLs for different image types when fileUrl is invalid or unavailable
 * Using data URI SVG to avoid external requests
 */
const FALLBACK_URLS = {
  building: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="600"%3E%3Crect width="800" height="600" fill="%230066CC"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="24" fill="white"%3EBuilding%3C/text%3E%3C/svg%3E',
  icon: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="64" height="64"%3E%3Crect width="64" height="64" fill="%230066CC" rx="8"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="16" fill="white"%3E%E2%9C%93%3C/text%3E%3C/svg%3E',
  logo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="60"%3E%3Crect width="200" height="60" fill="%230066CC" rx="4"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="18" fill="white"%3ELogo%3C/text%3E%3C/svg%3E'
};

/**
 * LanguageManager class
 * 
 * Manages language state and provides utility functions for text and image retrieval.
 */
export class LanguageManager {
  private currentLanguage: Language;

  constructor(initialLanguage?: Language) {
    // Try to load from localStorage first, then use provided initial language, or default to 'Bahasa'
    this.currentLanguage = this.loadLanguageFromStorage() || initialLanguage || 'Bahasa';
  }

  /**
   * Load language preference from localStorage
   * 
   * @returns Saved language or null if unavailable
   */
  private loadLanguageFromStorage(): Language | null {
    try {
      if (typeof window === 'undefined' || !window.localStorage) {
        return null;
      }

      const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      
      if (stored && ['Bahasa', 'English', 'Chinese'].includes(stored)) {
        return stored as Language;
      }

      return null;
    } catch (error) {
      console.error('Error loading language from localStorage:', error);
      return null;
    }
  }

  /**
   * Save language preference to localStorage
   * 
   * @param language - Language to save
   */
  private saveLanguageToStorage(language: Language): void {
    try {
      if (typeof window === 'undefined' || !window.localStorage) {
        console.warn('localStorage is not available, language preference not saved');
        return;
      }

      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch (error) {
      console.error('Error saving language to localStorage:', error);
    }
  }

  /**
   * Get current selected language
   * 
   * @returns Current language
   */
  getLanguage(): Language {
    return this.currentLanguage;
  }

  /**
   * Set language and persist to localStorage
   * 
   * @param language - Language to set
   */
  setLanguage(language: Language): void {
    this.currentLanguage = language;
    this.saveLanguageToStorage(language);
  }

  /**
   * Get text from ContentData based on current language
   * Falls back to 'Bahasa' if text for current language is unavailable
   * 
   * @param contentData - ContentData object containing text in multiple languages
   * @returns Text in current language or fallback to 'Bahasa'
   */
  getText(contentData: ContentData): string {
    if (!contentData || !contentData.textData) {
      return '';
    }

    // Try to get text for current language
    const text = contentData.textData[this.currentLanguage];
    
    // If not available, fallback to 'Bahasa'
    if (!text && this.currentLanguage !== 'Bahasa') {
      return contentData.textData.Bahasa || '';
    }

    return text || '';
  }

  /**
   * Get image URL from ContentData with fallback to placeholder
   * 
   * @param contentData - ContentData object containing image data
   * @param fallbackType - Type of fallback image to use
   * @returns Image URL or fallback placeholder
   */
  getImageUrl(contentData: ContentData, fallbackType: 'building' | 'icon' | 'logo' = 'icon'): string {
    if (!contentData) {
      return FALLBACK_URLS[fallbackType];
    }
    
    const url = contentData.fileData?.fileUrl;
    
    // Check if URL is valid
    if (!url || !this.isValidUrl(url)) {
      return FALLBACK_URLS[fallbackType];
    }

    return url;
  }

  /**
   * Validate if a URL string is valid
   * Accepts both absolute URLs (http://, https://) and local paths (/, ./)
   * 
   * @param url - URL string to validate
   * @returns True if valid, false otherwise
   */
  private isValidUrl(url: string): boolean {
    if (!url || typeof url !== 'string') {
      return false;
    }

    // Check if it's a local path (starts with / or ./)
    if (url.startsWith('/') || url.startsWith('./')) {
      return true;
    }

    // Check if it's an absolute URL
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }
}

/**
 * Create a singleton instance for convenience
 * Can be used directly or create new instances as needed
 */
export const languageManager = new LanguageManager();
