/**
 * Configuration Manager
 * 
 * Manages loading, saving, and validating JSON configuration for the landing page.
 * Provides fallback to default configuration when localStorage is unavailable or invalid.
 * 
 * Validates Requirements: 6.1, 6.6, 6.7
 */

import { AppConfig } from '../types/config';

const STORAGE_KEY = 'landing-page-config';

/**
 * Get default configuration from JSON file or fallback to hardcoded config
 * 
 * @returns Default AppConfig with all required fields
 */
export function getDefaultConfig(): AppConfig {
  // Try to load from default-config.json file
  try {
    const defaultConfigData = require('../config/default-config.json');
    if (validateConfig(defaultConfigData)) {
      return defaultConfigData;
    }
  } catch (error) {
    console.warn('Could not load default-config.json, using hardcoded fallback');
  }

  // Fallback to hardcoded config
  return {
    state: {
      content: {
        'Hero Section': {
          hero_section_image: {
            HeroSectionImage: {
              image: {
                contentType: 'image',
                fileData: {
                  altText: 'Gedung BRI',
                  fileUrl: '/gedung-bri.png'
                }
              },
              body1: {
                contentType: 'text_view',
                textData: {
                  Bahasa: 'Solusi Komprehensif',
                  English: 'Comprehensive Solutions',
                  Chinese: '综合解决方案'
                }
              },
              body2: {
                contentType: 'text_view',
                textData: {
                  Bahasa: 'Layanan Terpercaya',
                  English: 'Trusted Services',
                  Chinese: '值得信赖的服务'
                }
              },
              body3: {
                contentType: 'text_view',
                textData: {
                  Bahasa: 'Inovasi Digital',
                  English: 'Digital Innovation',
                  Chinese: '数字创新'
                }
              },
              icon1: {
                contentType: 'icon',
                fileData: {
                  altText: 'Solution icon',
                  fileUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 24 24' fill='none' stroke='%230066CC' stroke-width='2'%3E%3Cpath d='M12 2L2 7l10 5 10-5-10-5z'/%3E%3Cpath d='M2 17l10 5 10-5M2 12l10 5 10-5'/%3E%3C/svg%3E"
                }
              },
              icon2: {
                contentType: 'icon',
                fileData: {
                  altText: 'Service icon',
                  fileUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 24 24' fill='none' stroke='%230066CC' stroke-width='2'%3E%3Cpath d='M22 11.08V12a10 10 0 1 1-5.93-9.14'/%3E%3Cpolyline points='22 4 12 14.01 9 11.01'/%3E%3C/svg%3E"
                }
              },
              icon3: {
                contentType: 'icon',
                fileData: {
                  altText: 'Innovation icon',
                  fileUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 24 24' fill='none' stroke='%230066CC' stroke-width='2'%3E%3Cpath d='M13 2L3 14h9l-1 8 10-12h-9l1-8z'/%3E%3C/svg%3E"
                }
              }
            }
          },
          hero_section_login: {
            Login: {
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
            }
          }
        },
        'Navbar Section': {
          navbar_section: {
            Navbar: {
              logo: {
                contentType: 'image',
                fileData: {
                  altText: 'Qlola by BRI Logo',
                  fileUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='60' viewBox='0 0 200 60'%3E%3Crect width='200' height='60' fill='%230066CC' rx='8'/%3E%3Ctext x='100' y='35' text-anchor='middle' font-family='Arial,sans-serif' font-size='20' font-weight='bold' fill='white'%3EQlola by BRI%3C/text%3E%3C/svg%3E"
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
            }
          }
        }
      },
      selectedLanguage: 'Bahasa',
      timestamp: Date.now()
    },
    version: 1
  };
}

/**
 * Validate configuration structure
 * 
 * Checks if the provided configuration matches the expected AppConfig structure.
 * Validates presence of required fields and correct types.
 * 
 * @param config - Configuration object to validate
 * @returns True if valid, false otherwise
 */
export function validateConfig(config: unknown): config is AppConfig {
  if (!config || typeof config !== 'object') {
    return false;
  }

  const cfg = config as Record<string, unknown>;

  // Check version
  if (typeof cfg.version !== 'number') {
    return false;
  }

  // Check state structure
  if (!cfg.state || typeof cfg.state !== 'object') {
    return false;
  }

  const state = cfg.state as Record<string, unknown>;

  // Check selectedLanguage
  if (
    typeof state.selectedLanguage !== 'string' ||
    !['Bahasa', 'English', 'Chinese'].includes(state.selectedLanguage)
  ) {
    return false;
  }

  // Check timestamp
  if (typeof state.timestamp !== 'number') {
    return false;
  }

  // Check content structure
  if (!state.content || typeof state.content !== 'object') {
    return false;
  }

  const content = state.content as Record<string, unknown>;

  // Check Hero Section
  if (!content['Hero Section'] || typeof content['Hero Section'] !== 'object') {
    return false;
  }

  const heroSection = content['Hero Section'] as Record<string, unknown>;

  // Check hero_section_image
  if (!heroSection.hero_section_image || typeof heroSection.hero_section_image !== 'object') {
    return false;
  }

  const heroImage = heroSection.hero_section_image as Record<string, unknown>;
  if (!heroImage.HeroSectionImage || typeof heroImage.HeroSectionImage !== 'object') {
    return false;
  }

  // Check hero_section_login
  if (!heroSection.hero_section_login || typeof heroSection.hero_section_login !== 'object') {
    return false;
  }

  const heroLogin = heroSection.hero_section_login as Record<string, unknown>;
  if (!heroLogin.Login || typeof heroLogin.Login !== 'object') {
    return false;
  }

  // Check Navbar Section
  if (!content['Navbar Section'] || typeof content['Navbar Section'] !== 'object') {
    return false;
  }

  const navbarSection = content['Navbar Section'] as Record<string, unknown>;

  // Check navbar_section
  if (!navbarSection.navbar_section || typeof navbarSection.navbar_section !== 'object') {
    return false;
  }

  const navbar = navbarSection.navbar_section as Record<string, unknown>;
  if (!navbar.Navbar || typeof navbar.Navbar !== 'object') {
    return false;
  }

  return true;
}

/**
 * Load configuration from localStorage
 * 
 * Attempts to load and parse configuration from localStorage.
 * Returns null if localStorage is unavailable, data is invalid, or parsing fails.
 * 
 * @returns Parsed AppConfig or null if unavailable/invalid
 */
export function loadConfig(): AppConfig | null {
  try {
    // Check if localStorage is available
    if (typeof window === 'undefined' || !window.localStorage) {
      return null;
    }

    const stored = localStorage.getItem(STORAGE_KEY);
    
    if (!stored) {
      return null;
    }

    const parsed = JSON.parse(stored);

    if (!validateConfig(parsed)) {
      console.warn('Invalid configuration structure in localStorage, using default config');
      return null;
    }

    return parsed;
  } catch (error) {
    console.error('Error loading configuration from localStorage:', error);
    return null;
  }
}

/**
 * Save configuration to localStorage
 * 
 * Validates and saves configuration to localStorage.
 * Updates timestamp before saving.
 * Fails silently if localStorage is unavailable or quota exceeded.
 * 
 * @param config - Configuration to save
 */
export function saveConfig(config: AppConfig): void {
  try {
    // Check if localStorage is available
    if (typeof window === 'undefined' || !window.localStorage) {
      console.warn('localStorage is not available, configuration not saved');
      return;
    }

    // Validate before saving
    if (!validateConfig(config)) {
      console.error('Invalid configuration structure, not saving to localStorage');
      return;
    }

    // Update timestamp
    const configToSave = {
      ...config,
      state: {
        ...config.state,
        timestamp: Date.now()
      }
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(configToSave));
  } catch (error) {
    console.error('Error saving configuration to localStorage:', error);
  }
}
