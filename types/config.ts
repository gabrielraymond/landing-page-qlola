/**
 * Configuration Types for Landing Page UI
 * 
 * These types define the structure of JSON configuration used throughout
 * the landing page components. All components are configured through these
 * interfaces to enable plug-and-play functionality.
 * 
 * Validates Requirements: 6.1, 6.2, 6.3
 */

/**
 * ContentData interface
 * 
 * Base interface for all content types in the configuration.
 * Supports text, images, icons, form placeholders, links, videos, and dates.
 */
export interface ContentData {
  contentType: 'text_view' | 'image' | 'icon' | 'form_placeholder' | 'link' | 'video' | 'date';
  textData?: {
    Bahasa: string;
    English: string;
    Chinese: string;
  };
  fileData?: {
    altText: string;
    fileUrl: string;
  };
  linkData?: {
    link: string;
  };
}

/**
 * HeroSectionImageConfig interface
 * 
 * Configuration for the Hero Picture component.
 * Includes the main building image and three floating labels with icons.
 */
export interface HeroSectionImageConfig {
  image: ContentData;
  body1: ContentData;
  body2: ContentData;
  body3: ContentData;
  icon1: ContentData;
  icon2: ContentData;
  icon3: ContentData;
}

/**
 * HeroSectionLoginConfig interface
 * 
 * Configuration for the Hero Login component.
 * Includes all form fields, labels, and button text.
 */
export interface HeroSectionLoginConfig {
  title: ContentData;
  corp_id: ContentData;
  user_id: ContentData;
  password: ContentData;
  forgot_password: ContentData;
  text_button: ContentData;
}

/**
 * NavbarConfig interface
 * 
 * Configuration for the Navbar component.
 * Includes logo, menu items, and authentication buttons.
 */
export interface NavbarConfig {
  logo: ContentData;
  our_service: ContentData;
  our_clients: ContentData;
  news: ContentData;
  contact_us: ContentData;
  faq: ContentData;
  login: ContentData;
  register: ContentData;
}

/**
 * AppConfig interface
 * 
 * Root configuration interface for the entire application.
 * Contains all section configurations, language settings, and metadata.
 */
export interface AppConfig {
  state: {
    content: {
      'Hero Section': {
        hero_section_image: {
          HeroSectionImage: HeroSectionImageConfig;
        };
        hero_section_login: {
          Login: HeroSectionLoginConfig;
        };
      };
      'Navbar Section': {
        navbar_section: {
          Navbar: NavbarConfig;
        };
      };
    };
    selectedLanguage: 'Bahasa' | 'English' | 'Chinese';
    timestamp: number;
  };
  version: number;
}
