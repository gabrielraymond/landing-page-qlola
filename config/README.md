# Default Configuration Documentation

## Overview

This directory contains the default JSON configuration for the Landing Page UI components. The configuration defines all content, images, and text for the Hero Section and Navbar components with support for 3 languages (Bahasa Indonesia, English, Chinese).

## Configuration Structure

The configuration follows this hierarchy:

```
AppConfig
├── version: number
└── state
    ├── selectedLanguage: 'Bahasa' | 'English' | 'Chinese'
    ├── timestamp: number
    └── content
        ├── Hero Section
        │   ├── hero_section_image
        │   │   └── HeroSectionImage
        │   │       ├── image (background image)
        │   │       ├── body1, body2, body3 (floating label texts)
        │   │       └── icon1, icon2, icon3 (floating label icons)
        │   └── hero_section_login
        │       └── Login
        │           ├── title
        │           ├── corp_id, user_id, password (form placeholders)
        │           ├── forgot_password (link)
        │           └── text_button (login button text)
        └── Navbar Section
            └── navbar_section
                └── Navbar
                    ├── logo
                    ├── our_service, our_clients, news, contact_us, faq (menu items)
                    └── login, register (auth buttons)
```

## Content Data Types

Each content field uses the `ContentData` interface with these types:

### Text View
```json
{
  "contentType": "text_view",
  "textData": {
    "Bahasa": "Teks dalam Bahasa Indonesia",
    "English": "Text in English",
    "Chinese": "中文文本"
  }
}
```

### Image
```json
{
  "contentType": "image",
  "fileData": {
    "altText": "Image description",
    "fileUrl": "https://example.com/image.jpg"
  }
}
```

### Icon
```json
{
  "contentType": "icon",
  "fileData": {
    "altText": "Icon description",
    "fileUrl": "https://example.com/icon.svg"
  }
}
```

### Form Placeholder
```json
{
  "contentType": "form_placeholder",
  "textData": {
    "Bahasa": "Placeholder dalam Bahasa",
    "English": "Placeholder in English",
    "Chinese": "中文占位符"
  }
}
```

### Link
```json
{
  "contentType": "link",
  "textData": {
    "Bahasa": "Teks Link",
    "English": "Link Text",
    "Chinese": "链接文本"
  },
  "linkData": {
    "link": "/target-url"
  }
}
```

## Usage

### In Code

The configuration is managed by `utils/configManager.ts`:

```typescript
import { getDefaultConfig, loadConfig, saveConfig } from '@/utils/configManager';

// Get default configuration
const defaultConfig = getDefaultConfig();

// Load from localStorage (returns null if not found)
const config = loadConfig() || getDefaultConfig();

// Save to localStorage
saveConfig(config);
```

### Customization

To customize the configuration:

1. **Option 1: Modify default-config.json**
   - Edit `config/default-config.json`
   - Update text, images, or structure as needed
   - The application will use this as the default

2. **Option 2: Use localStorage**
   - Load the page in a browser
   - Open DevTools Console
   - Modify and save configuration:
   ```javascript
   const config = JSON.parse(localStorage.getItem('landing-page-config'));
   config.state.content['Hero Section'].hero_section_login.Login.title.textData.Bahasa = 'Judul Baru';
   localStorage.setItem('landing-page-config', JSON.stringify(config));
   ```

3. **Option 3: Programmatic Update**
   - Import and modify in your code:
   ```typescript
   import { loadConfig, saveConfig, getDefaultConfig } from '@/utils/configManager';
   
   const config = loadConfig() || getDefaultConfig();
   config.state.content['Hero Section'].hero_section_login.Login.title.textData.Bahasa = 'Judul Baru';
   saveConfig(config);
   ```

## Placeholder Images

The default configuration uses placeholder images from `via.placeholder.com`:

- **Building Image**: 800x600px, blue background (#0066CC)
- **Icons**: 64x64px, blue background (#0066CC)
- **Logo**: 200x60px, blue background (#0066CC)

To use real images, replace the `fileUrl` values with actual image URLs.

## Multi-Language Support

All text fields support 3 languages:
- **Bahasa**: Bahasa Indonesia (default)
- **English**: English
- **Chinese**: Simplified Chinese (简体中文)

The application automatically displays text based on the `selectedLanguage` setting. If a language key is missing, it falls back to 'Bahasa'.

## Validation

The configuration is validated before use. Required fields:
- `version` (number)
- `state.selectedLanguage` (must be 'Bahasa', 'English', or 'Chinese')
- `state.timestamp` (number)
- `state.content['Hero Section']`
- `state.content['Navbar Section']`

Invalid configurations will trigger a fallback to the default configuration.

## Requirements Validated

This configuration validates the following requirements:
- **6.1**: JSON configuration with consistent structure
- **6.7**: Default values when config is invalid
- **11.1**: Placeholder image URLs
- **11.2**: Multi-language text support (3 languages)
