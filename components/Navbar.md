# Navbar Component

## Overview

The Navbar component provides a responsive navigation bar with logo, menu items, language selector, and authentication buttons. It features sticky behavior when scrolling past the hero section, with smooth GSAP animations for the transition.

## Props Interface

```typescript
interface NavbarProps {
  config: NavbarConfig;
  languageManager: LanguageManager;
  onLanguageChange: (lang: Language) => void;
  onLogin?: () => void;
  onRegister?: () => void;
}

interface NavbarConfig {
  logo: ContentData;          // Logo image
  our_service: ContentData;   // "Our Service" menu item
  our_clients: ContentData;   // "Our Clients" menu item
  news: ContentData;          // "News" menu item
  contact_us: ContentData;    // "Contact Us" menu item
  faq: ContentData;           // "FAQ" menu item
  login: ContentData;         // Login button text
  register: ContentData;      // Register button text
}

type Language = 'Bahasa' | 'English' | 'Chinese';
```

## Features

- **Sticky Behavior**: Becomes fixed at top when scrolling past hero section
- **GSAP Animations**: Smooth fade-in and slide-down transition when becoming sticky
- **Language Selector**: Dropdown with 3 language options (ID, EN, 中文)
- **Multi-language Support**: All menu items adapt to selected language
- **Responsive Design**: Adapts to different screen sizes
- **Tailwind CSS**: All styles use 'lp-' prefix to avoid conflicts
- **Image Optimization**: Uses Next.js Image component for logo

## Usage Example

```typescript
import { Navbar } from '@/components/Navbar';
import { LanguageManager } from '@/utils/languageManager';
import { getDefaultConfig } from '@/utils/configManager';
import { useState } from 'react';

function MyPage() {
  const config = getDefaultConfig();
  const [language, setLanguage] = useState<Language>('Bahasa');
  const languageManager = new LanguageManager(language);
  
  const navbarConfig = config.state.content['Navbar Section']
    .navbar_section.Navbar;

  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    // Update your app state or trigger re-render
  };

  const handleLogin = () => {
    console.log('Login clicked');
    // Implement your login logic
  };

  const handleRegister = () => {
    console.log('Register clicked');
    // Implement your register logic
  };

  return (
    <Navbar 
      config={navbarConfig}
      languageManager={languageManager}
      onLanguageChange={handleLanguageChange}
      onLogin={handleLogin}
      onRegister={handleRegister}
    />
  );
}
```

## JSON Configuration Structure

```json
{
  "logo": {
    "contentType": "image",
    "fileData": {
      "altText": "Company Logo",
      "fileUrl": "https://example.com/logo.png"
    }
  },
  "our_service": {
    "contentType": "text_view",
    "textData": {
      "Bahasa": "Layanan Kami",
      "English": "Our Service",
      "Chinese": "我们的服务"
    }
  },
  "our_clients": {
    "contentType": "text_view",
    "textData": {
      "Bahasa": "Klien Kami",
      "English": "Our Clients",
      "Chinese": "我们的客户"
    }
  },
  "news": {
    "contentType": "text_view",
    "textData": {
      "Bahasa": "Berita",
      "English": "News",
      "Chinese": "新闻"
    }
  },
  "contact_us": {
    "contentType": "text_view",
    "textData": {
      "Bahasa": "Hubungi Kami",
      "English": "Contact Us",
      "Chinese": "联系我们"
    }
  },
  "faq": {
    "contentType": "text_view",
    "textData": {
      "Bahasa": "FAQ",
      "English": "FAQ",
      "Chinese": "常见问题"
    }
  },
  "login": {
    "contentType": "text_view",
    "textData": {
      "Bahasa": "Masuk",
      "English": "Login",
      "Chinese": "登录"
    }
  },
  "register": {
    "contentType": "text_view",
    "textData": {
      "Bahasa": "Daftar",
      "English": "Register",
      "Chinese": "注册"
    }
  }
}
```

## Sticky Behavior

### Trigger Threshold
The navbar becomes sticky when the user scrolls past the hero section (viewport height).

### Scroll Detection
```typescript
const scrollThreshold = window.innerHeight;
const scrollY = window.scrollY;

if (scrollY > scrollThreshold) {
  // Navbar becomes sticky
}
```

### State Changes
- **Normal State**: `lp-bg-white lp-shadow-sm`
- **Sticky State**: `lp-fixed lp-top-0 lp-bg-white lp-shadow-md lp-z-50`

### GSAP Animation
When transitioning to sticky state:
- Initial: opacity 0, translateY -20px
- Final: opacity 1, translateY 0
- Duration: 0.4s
- Easing: power2.out

## Language Selector

### Language Options
- **ID** (Bahasa): Bahasa Indonesia
- **EN** (English): English
- **中文** (Chinese): Simplified Chinese

### Behavior
1. Click language button to open dropdown
2. Select desired language from dropdown
3. Dropdown closes automatically
4. `onLanguageChange` callback is triggered
5. All text updates to selected language

### Visual Feedback
- Current language is highlighted in blue
- Dropdown has smooth open/close animation
- Chevron icon rotates when dropdown is open

## Styling

The component uses Tailwind CSS with 'lp-' prefix:

### Normal State
```
lp-w-full lp-py-4 lp-px-8 lp-bg-white lp-shadow-sm
```

### Sticky State
```
lp-fixed lp-top-0 lp-w-full lp-py-3 lp-px-8 lp-bg-white lp-shadow-md lp-z-50
```

### Menu Items
```
lp-text-gray-700 hover:lp-text-blue-600 lp-transition-colors
```

### Auth Buttons
- **Login**: `lp-text-blue-600 lp-border lp-border-blue-600 hover:lp-bg-blue-50`
- **Register**: `lp-bg-blue-600 lp-text-white hover:lp-bg-blue-700`

## Responsive Design

### Desktop (lg and above)
- Full horizontal layout
- All menu items visible
- Logo on left, menu in center, actions on right

### Mobile (below lg)
- Menu items hidden (can be extended with hamburger menu)
- Logo and auth buttons remain visible
- Language selector remains accessible

## Requirements Validated

- **4.1**: Displays logo from config
- **4.2**: Displays all menu items from config
- **4.3**: Language selector with 3 options
- **4.4**: Becomes fixed when scrolling past hero section
- **4.5**: Returns to normal when scrolling back up
- **4.6**: Login and Register buttons from config
- **4.7**: Uses Tailwind CSS with 'lp-' prefix
- **4.8**: Uses GSAP for sticky transition animation
- **5.3**: Language selector updates all text
- **8.2**: GSAP animation for navbar transition
- **8.3**: Entrance animations on component mount

## Accessibility

- Semantic HTML with `<nav>` element
- Proper ARIA labels for language selector
- Keyboard navigation support
- Focus management for dropdown
- Screen reader friendly

## Browser Support

- Modern browsers with ES6+ support
- Scroll event listeners work in all modern browsers
- GSAP animations work in all modern browsers
- Next.js Image component requires IntersectionObserver support

## Performance Considerations

- Scroll event listener is cleaned up on unmount
- GSAP animations are GPU-accelerated
- Next.js Image component provides automatic optimization
- Minimal re-renders with React hooks and refs

## Customization Tips

### Change Sticky Threshold

Modify the scroll threshold in the component:

```typescript
// Current: viewport height
const scrollThreshold = window.innerHeight;

// Custom: fixed pixel value
const scrollThreshold = 500;

// Custom: percentage of page height
const scrollThreshold = document.body.scrollHeight * 0.3;
```

### Add Mobile Menu

To add a hamburger menu for mobile:

1. Add state for mobile menu open/close
2. Add hamburger icon button (visible on mobile only)
3. Add mobile menu overlay/drawer
4. Toggle visibility based on state

### Customize Animation

Modify the GSAP animation parameters:

```typescript
gsap.fromTo(
  navRef.current,
  { opacity: 0, y: -20 },
  { 
    opacity: 1, 
    y: 0, 
    duration: 0.6,        // Change duration
    ease: 'elastic.out',  // Change easing
    delay: 0.1            // Add delay
  }
);
```

### Add More Menu Items

1. Add new field to `NavbarConfig` interface
2. Add new field to JSON configuration
3. Add new menu item in the component's menu items array
4. The component will automatically render it

## Integration with Page Layout

Typical page structure:

```typescript
<>
  <Navbar {...navbarProps} />
  <HeroSection {...heroProps} />
  <main>
    {/* Other page content */}
  </main>
  <footer>
    {/* Footer content */}
  </footer>
</>
```

The navbar will automatically become sticky when scrolling past the hero section.
