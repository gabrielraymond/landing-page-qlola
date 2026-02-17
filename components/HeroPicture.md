# Hero Picture Component

## Overview

The Hero Picture component displays a building image with three animated floating labels. Each label contains an icon and text that can be configured through JSON. The component uses GSAP for smooth entrance animations and supports multi-language text.

## Props Interface

```typescript
interface HeroPictureProps {
  config: HeroSectionImageConfig;
  languageManager: LanguageManager;
}

interface HeroSectionImageConfig {
  image: ContentData;      // Background building image
  body1: ContentData;      // First floating label text
  body2: ContentData;      // Second floating label text
  body3: ContentData;      // Third floating label text
  icon1: ContentData;      // First floating label icon
  icon2: ContentData;      // Second floating label icon
  icon3: ContentData;      // Third floating label icon
}
```

## Features

- **Next.js Image Optimization**: Uses Next.js Image component for automatic optimization
- **GSAP Animations**: Floating labels animate in with fade + slide up effect
- **Multi-language Support**: Text content adapts to selected language
- **Image Fallback**: Automatically uses placeholder images when URLs are invalid
- **Responsive Design**: Adapts to different screen sizes
- **Tailwind CSS**: All styles use 'lp-' prefix to avoid conflicts

## Usage Example

```typescript
import { HeroPicture } from '@/components/HeroPicture';
import { LanguageManager } from '@/utils/languageManager';
import { getDefaultConfig } from '@/utils/configManager';

function MyPage() {
  const config = getDefaultConfig();
  const languageManager = new LanguageManager('Bahasa');
  
  const heroPictureConfig = config.state.content['Hero Section']
    .hero_section_image.HeroSectionImage;

  return (
    <HeroPicture 
      config={heroPictureConfig}
      languageManager={languageManager}
    />
  );
}
```

## JSON Configuration Structure

```json
{
  "image": {
    "contentType": "image",
    "fileData": {
      "altText": "Building illustration",
      "fileUrl": "https://example.com/building.jpg"
    }
  },
  "body1": {
    "contentType": "text_view",
    "textData": {
      "Bahasa": "Solusi Komprehensif",
      "English": "Comprehensive Solutions",
      "Chinese": "综合解决方案"
    }
  },
  "icon1": {
    "contentType": "icon",
    "fileData": {
      "altText": "Solution icon",
      "fileUrl": "https://example.com/icon1.svg"
    }
  },
  "body2": { /* ... */ },
  "icon2": { /* ... */ },
  "body3": { /* ... */ },
  "icon3": { /* ... */ }
}
```

## Styling

The component uses Tailwind CSS with 'lp-' prefix:

- **Container**: `lp-relative lp-w-full lp-h-full lp-min-h-[500px]`
- **Image**: `lp-object-cover` with Next.js Image fill mode
- **Floating Labels**: `lp-bg-white lp-rounded-lg lp-shadow-lg lp-p-4`
- **Icons**: Fixed size `lp-w-12 lp-h-12`

## Animation Details

GSAP entrance animation sequence:
1. Initial state: opacity 0, translateY 30px
2. Animate to: opacity 1, translateY 0
3. Duration: 0.8s per label
4. Stagger: 0.2s between labels
5. Delay: 0.3s before starting
6. Easing: power2.out

## Image Fallback

When image URLs are invalid or inaccessible:
- **Building Image**: Falls back to `https://via.placeholder.com/800x600/0066CC/FFFFFF?text=Building`
- **Icons**: Fall back to `https://via.placeholder.com/64x64/0066CC/FFFFFF?text=Icon`

## Requirements Validated

- **1.1**: Displays building image as background
- **1.2**: Displays floating labels with text from config
- **1.3**: Displays 3 floating labels
- **1.4**: Displays icon for each floating label
- **1.5**: Uses GSAP for animations
- **1.6**: Gets all config from JSON structure
- **1.7**: Uses Tailwind CSS with 'lp-' prefix
- **1.8**: Uses placeholder when image inaccessible

## Accessibility

- All images include alt text from configuration
- Semantic HTML structure
- Proper contrast ratios for text on white backgrounds

## Browser Support

- Modern browsers with ES6+ support
- Next.js Image component requires browsers that support IntersectionObserver
- GSAP animations work in all modern browsers

## Performance Considerations

- Next.js Image component provides automatic optimization
- Images are lazy-loaded by default
- GSAP animations are GPU-accelerated
- Minimal re-renders with React hooks
