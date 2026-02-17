/**
 * Unit Tests for Language Manager
 * 
 * Tests language state management, text retrieval with fallback,
 * image URL retrieval with fallback, and localStorage persistence.
 */

import { LanguageManager, Language } from './languageManager';
import { ContentData } from '../types/config';

describe('LanguageManager', () => {
  let languageManager: LanguageManager;

  // Mock localStorage
  const localStorageMock = (() => {
    let store: Record<string, string> = {};

    return {
      getItem: (key: string) => store[key] || null,
      setItem: (key: string, value: string) => {
        store[key] = value;
      },
      clear: () => {
        store = {};
      }
    };
  })();

  beforeEach(() => {
    // Setup localStorage mock
    Object.defineProperty(window, 'localStorage', {
      value: localStorageMock,
      writable: true
    });
    localStorageMock.clear();

    // Create fresh instance
    languageManager = new LanguageManager();
  });

  describe('Language State Management', () => {
    it('should initialize with default language "Bahasa"', () => {
      expect(languageManager.getLanguage()).toBe('Bahasa');
    });

    it('should initialize with provided language', () => {
      const manager = new LanguageManager('English');
      expect(manager.getLanguage()).toBe('English');
    });

    it('should set language to English', () => {
      languageManager.setLanguage('English');
      expect(languageManager.getLanguage()).toBe('English');
    });

    it('should set language to Chinese', () => {
      languageManager.setLanguage('Chinese');
      expect(languageManager.getLanguage()).toBe('Chinese');
    });

    it('should set language back to Bahasa', () => {
      languageManager.setLanguage('English');
      languageManager.setLanguage('Bahasa');
      expect(languageManager.getLanguage()).toBe('Bahasa');
    });
  });

  describe('getText() - Text Retrieval', () => {
    const textContent: ContentData = {
      contentType: 'text_view',
      textData: {
        Bahasa: 'Selamat Datang',
        English: 'Welcome',
        Chinese: '欢迎'
      }
    };

    it('should get text in Bahasa when language is Bahasa', () => {
      languageManager.setLanguage('Bahasa');
      expect(languageManager.getText(textContent)).toBe('Selamat Datang');
    });

    it('should get text in English when language is English', () => {
      languageManager.setLanguage('English');
      expect(languageManager.getText(textContent)).toBe('Welcome');
    });

    it('should get text in Chinese when language is Chinese', () => {
      languageManager.setLanguage('Chinese');
      expect(languageManager.getText(textContent)).toBe('欢迎');
    });

    it('should fallback to Bahasa when English text is missing', () => {
      const partialContent: ContentData = {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Teks Indonesia',
          English: '',
          Chinese: '中文文本'
        }
      };

      languageManager.setLanguage('English');
      expect(languageManager.getText(partialContent)).toBe('Teks Indonesia');
    });

    it('should fallback to Bahasa when Chinese text is missing', () => {
      const partialContent: ContentData = {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Teks Indonesia',
          English: 'English Text',
          Chinese: ''
        }
      };

      languageManager.setLanguage('Chinese');
      expect(languageManager.getText(partialContent)).toBe('Teks Indonesia');
    });

    it('should return empty string when textData is undefined', () => {
      const noTextContent: ContentData = {
        contentType: 'image'
      };

      expect(languageManager.getText(noTextContent)).toBe('');
    });

    it('should return empty string when all text values are empty', () => {
      const emptyContent: ContentData = {
        contentType: 'text_view',
        textData: {
          Bahasa: '',
          English: '',
          Chinese: ''
        }
      };

      expect(languageManager.getText(emptyContent)).toBe('');
    });
  });

  describe('getImageUrl() - Image URL Retrieval', () => {
    it('should return valid image URL', () => {
      const imageContent: ContentData = {
        contentType: 'image',
        fileData: {
          altText: 'Test image',
          fileUrl: 'https://example.com/image.jpg'
        }
      };

      expect(languageManager.getImageUrl(imageContent)).toBe('https://example.com/image.jpg');
    });

    it('should return icon fallback for invalid URL', () => {
      const invalidContent: ContentData = {
        contentType: 'icon',
        fileData: {
          altText: 'Invalid icon',
          fileUrl: 'not-a-valid-url'
        }
      };

      const result = languageManager.getImageUrl(invalidContent, 'icon');
      expect(result).toContain('placeholder.com');
      expect(result).toContain('Icon');
    });

    it('should return building fallback when specified', () => {
      const invalidContent: ContentData = {
        contentType: 'image',
        fileData: {
          altText: 'Invalid building',
          fileUrl: ''
        }
      };

      const result = languageManager.getImageUrl(invalidContent, 'building');
      expect(result).toContain('placeholder.com');
      expect(result).toContain('Building');
    });

    it('should return logo fallback when specified', () => {
      const invalidContent: ContentData = {
        contentType: 'image',
        fileData: {
          altText: 'Invalid logo',
          fileUrl: 'invalid'
        }
      };

      const result = languageManager.getImageUrl(invalidContent, 'logo');
      expect(result).toContain('placeholder.com');
      expect(result).toContain('Logo');
    });

    it('should return fallback when fileData is undefined', () => {
      const noFileContent: ContentData = {
        contentType: 'image'
      };

      const result = languageManager.getImageUrl(noFileContent);
      expect(result).toContain('placeholder.com');
    });

    it('should return fallback when fileUrl is empty string', () => {
      const emptyUrlContent: ContentData = {
        contentType: 'image',
        fileData: {
          altText: 'Empty URL',
          fileUrl: ''
        }
      };

      const result = languageManager.getImageUrl(emptyUrlContent);
      expect(result).toContain('placeholder.com');
    });
  });

  describe('localStorage Persistence', () => {
    it('should save language to localStorage when set', () => {
      languageManager.setLanguage('English');
      expect(localStorageMock.getItem('selectedLanguage')).toBe('English');
    });

    it('should persist language across instances', () => {
      languageManager.setLanguage('Chinese');
      
      // Create new instance - should load from localStorage
      const newManager = new LanguageManager();
      expect(newManager.getLanguage()).toBe('Chinese');
    });

    it('should update localStorage when language changes', () => {
      languageManager.setLanguage('Bahasa');
      expect(localStorageMock.getItem('selectedLanguage')).toBe('Bahasa');

      languageManager.setLanguage('English');
      expect(localStorageMock.getItem('selectedLanguage')).toBe('English');

      languageManager.setLanguage('Chinese');
      expect(localStorageMock.getItem('selectedLanguage')).toBe('Chinese');
    });

    it('should use default when localStorage is empty', () => {
      localStorageMock.clear();
      const newManager = new LanguageManager();
      expect(newManager.getLanguage()).toBe('Bahasa');
    });

    it('should ignore invalid language in localStorage', () => {
      localStorageMock.setItem('selectedLanguage', 'InvalidLanguage');
      const newManager = new LanguageManager();
      expect(newManager.getLanguage()).toBe('Bahasa');
    });
  });

  describe('Edge Cases', () => {
    it('should handle multiple language switches', () => {
      languageManager.setLanguage('English');
      languageManager.setLanguage('Chinese');
      languageManager.setLanguage('Bahasa');
      languageManager.setLanguage('English');
      
      expect(languageManager.getLanguage()).toBe('English');
    });

    it('should handle getText with partial textData', () => {
      const partialContent: ContentData = {
        contentType: 'text_view',
        textData: {
          Bahasa: 'Only Bahasa',
          English: '',
          Chinese: ''
        }
      };

      languageManager.setLanguage('English');
      expect(languageManager.getText(partialContent)).toBe('Only Bahasa');

      languageManager.setLanguage('Chinese');
      expect(languageManager.getText(partialContent)).toBe('Only Bahasa');
    });

    it('should handle getImageUrl with various invalid URLs', () => {
      const testCases = ['', 'not-a-url', '//invalid'];

      testCases.forEach(invalidUrl => {
        const content: ContentData = {
          contentType: 'image',
          fileData: {
            altText: 'Test',
            fileUrl: invalidUrl
          }
        };

        const result = languageManager.getImageUrl(content);
        expect(result).toContain('placeholder.com');
      });
    });
  });
});
