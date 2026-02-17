/**
 * Unit Tests for ConfigManager
 * 
 * Tests the configuration management utilities including loading, saving,
 * validation, and default configuration generation.
 */

import { loadConfig, saveConfig, validateConfig, getDefaultConfig } from './configManager';
import { AppConfig } from '../types/config';

describe('ConfigManager', () => {
  // Mock localStorage
  let localStorageMock: { [key: string]: string };

  beforeEach(() => {
    localStorageMock = {};

    // Mock window object with localStorage
    Object.defineProperty(global, 'window', {
      value: {
        localStorage: {
          getItem: (key: string) => localStorageMock[key] || null,
          setItem: (key: string, value: string) => {
            localStorageMock[key] = value;
          },
          removeItem: (key: string) => {
            delete localStorageMock[key];
          },
          clear: () => {
            localStorageMock = {};
          },
          length: 0,
          key: jest.fn()
        }
      },
      writable: true,
      configurable: true
    });
  });

  afterEach(() => {
    // Clean up
    localStorageMock = {};
    jest.restoreAllMocks();
  });

  describe('getDefaultConfig', () => {
    it('should return a valid default configuration', () => {
      const config = getDefaultConfig();

      expect(config).toBeDefined();
      expect(config.version).toBe(1);
      expect(config.state.selectedLanguage).toBe('Bahasa');
      expect(config.state.timestamp).toBeDefined();
    });

    it('should include Hero Section configuration', () => {
      const config = getDefaultConfig();

      expect(config.state.content['Hero Section']).toBeDefined();
      expect(config.state.content['Hero Section'].hero_section_image).toBeDefined();
      expect(config.state.content['Hero Section'].hero_section_login).toBeDefined();
    });

    it('should include Navbar Section configuration', () => {
      const config = getDefaultConfig();

      expect(config.state.content['Navbar Section']).toBeDefined();
      expect(config.state.content['Navbar Section'].navbar_section).toBeDefined();
    });

    it('should include all three floating labels with icons', () => {
      const config = getDefaultConfig();
      const heroImage = config.state.content['Hero Section'].hero_section_image.HeroSectionImage;

      expect(heroImage.body1).toBeDefined();
      expect(heroImage.body2).toBeDefined();
      expect(heroImage.body3).toBeDefined();
      expect(heroImage.icon1).toBeDefined();
      expect(heroImage.icon2).toBeDefined();
      expect(heroImage.icon3).toBeDefined();
    });

    it('should include multi-language text for all text fields', () => {
      const config = getDefaultConfig();
      const heroImage = config.state.content['Hero Section'].hero_section_image.HeroSectionImage;

      expect(heroImage.body1.textData?.Bahasa).toBeDefined();
      expect(heroImage.body1.textData?.English).toBeDefined();
      expect(heroImage.body1.textData?.Chinese).toBeDefined();
    });

    it('should use placeholder images for all image fields', () => {
      const config = getDefaultConfig();
      const heroImage = config.state.content['Hero Section'].hero_section_image.HeroSectionImage;

      expect(heroImage.image.fileData?.fileUrl).toContain('placeholder.com');
      expect(heroImage.icon1.fileData?.fileUrl).toContain('placeholder.com');
    });
  });

  describe('validateConfig', () => {
    it('should return true for valid configuration', () => {
      const config = getDefaultConfig();
      expect(validateConfig(config)).toBe(true);
    });

    it('should return false for null or undefined', () => {
      expect(validateConfig(null)).toBe(false);
      expect(validateConfig(undefined)).toBe(false);
    });

    it('should return false for non-object types', () => {
      expect(validateConfig('string')).toBe(false);
      expect(validateConfig(123)).toBe(false);
      expect(validateConfig(true)).toBe(false);
    });

    it('should return false for missing version', () => {
      const config = getDefaultConfig();
      const invalid = { ...config, version: undefined };
      expect(validateConfig(invalid)).toBe(false);
    });

    it('should return false for invalid selectedLanguage', () => {
      const config = getDefaultConfig();
      const invalid = {
        ...config,
        state: {
          ...config.state,
          selectedLanguage: 'InvalidLanguage'
        }
      };
      expect(validateConfig(invalid)).toBe(false);
    });

    it('should return false for missing Hero Section', () => {
      const config = getDefaultConfig();
      const invalid = {
        ...config,
        state: {
          ...config.state,
          content: {
            'Navbar Section': config.state.content['Navbar Section']
          }
        }
      };
      expect(validateConfig(invalid)).toBe(false);
    });

    it('should return false for missing Navbar Section', () => {
      const config = getDefaultConfig();
      const invalid = {
        ...config,
        state: {
          ...config.state,
          content: {
            'Hero Section': config.state.content['Hero Section']
          }
        }
      };
      expect(validateConfig(invalid)).toBe(false);
    });

    it('should return false for missing timestamp', () => {
      const config = getDefaultConfig();
      const invalid = {
        ...config,
        state: {
          ...config.state,
          timestamp: undefined
        }
      };
      expect(validateConfig(invalid)).toBe(false);
    });
  });

  describe('loadConfig', () => {
    it('should return null when localStorage is empty', () => {
      const result = loadConfig();
      expect(result).toBeNull();
    });

    it('should return null for invalid JSON in localStorage', () => {
      localStorageMock['landing-page-config'] = 'invalid json {';

      const result = loadConfig();
      expect(result).toBeNull();
    });

    it('should return null for invalid configuration structure', () => {
      const invalidConfig = { invalid: 'structure' };
      localStorageMock['landing-page-config'] = JSON.stringify(invalidConfig);

      const result = loadConfig();
      expect(result).toBeNull();
    });

    it('should handle localStorage errors gracefully', () => {
      // Override getItem to throw error
      Object.defineProperty(window.localStorage, 'getItem', {
        value: () => {
          throw new Error('localStorage error');
        },
        writable: true,
        configurable: true
      });

      const result = loadConfig();
      expect(result).toBeNull();
    });
  });

  describe('saveConfig', () => {
    it('should not save invalid configuration', () => {
      const invalidConfig = { invalid: 'structure' } as unknown as AppConfig;
      saveConfig(invalidConfig);

      // Check that nothing was saved
      expect(localStorageMock['landing-page-config']).toBeUndefined();
    });

    it('should handle localStorage errors gracefully', () => {
      // Override setItem to throw error
      Object.defineProperty(window.localStorage, 'setItem', {
        value: () => {
          throw new Error('Quota exceeded');
        },
        writable: true,
        configurable: true
      });

      const config = getDefaultConfig();
      
      // Should not throw
      expect(() => saveConfig(config)).not.toThrow();
    });
  });

  describe('Integration', () => {
    it('should use default config when localStorage is empty', () => {
      const loaded = loadConfig();
      const defaultConfig = getDefaultConfig();

      // When localStorage is empty, loadConfig returns null
      // Application should use default config as fallback
      const configToUse = loaded || defaultConfig;
      expect(configToUse.state.selectedLanguage).toBe('Bahasa');
      expect(configToUse.version).toBe(1);
    });
  });
});
