# Design Document: Landing Page UI

## Overview

Landing Page UI adalah project untuk membuat reusable UI components yang dapat di-copy ke project lain dengan mudah. Project ini menggunakan Next.js 13 (Pages Router), Tailwind CSS dengan prefix 'lp-', dan GSAP untuk animasi. Semua komponen dikonfigurasi melalui JSON untuk memudahkan customization tanpa mengubah code.

Fase awal fokus pada Hero Section yang terdiri dari:
- Hero Picture: Gambar building dengan floating labels
- Hero Login: Form login dengan validasi
- Navbar: Navigation bar dengan sticky behavior

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Next.js Pages Router                  │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │   Navbar     │  │ Hero Section │  │   Footer     │  │
│  │  Component   │  │   Component  │  │  Component   │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
│                           │                              │
│         ┌─────────────────┼─────────────────┐           │
│         │                 │                 │           │
│  ┌──────▼──────┐  ┌──────▼──────┐  ┌──────▼──────┐    │
│  │Hero Picture │  │ Hero Login  │  │Hero Carousel│    │
│  │  Component  │  │  Component  │  │  Component  │    │
│  └─────────────┘  └─────────────┘  └─────────────┘    │
│                                                           │
├─────────────────────────────────────────────────────────┤
│              JSON Configuration Layer                    │
│  ┌─────────────────────────────────────────────────┐   │
│  │  LocalStorage / JSON Config Files               │   │
│  │  - Hero Section Config                          │   │
│  │  - Navbar Config                                │   │
│  │  - Language Settings                            │   │
│  └─────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────┤
│              Styling & Animation Layer                   │
│  ┌──────────────────┐  ┌──────────────────┐           │
│  │ Tailwind CSS     │  │      GSAP        │           │
│  │ (prefix: lp-)    │  │   Animations     │           │
│  └──────────────────┘  └──────────────────┘           │
└─────────────────────────────────────────────────────────┘
```

### Component Hierarchy


```
Page (index.js)
├── Navbar
│   ├── Logo
│   ├── MenuItems
│   ├── LanguageSelector
│   └── AuthButtons (Login, Register)
│
└── HeroSection
    ├── HeroPicture
    │   ├── BackgroundImage
    │   └── FloatingLabels (3x)
    │       ├── Icon
    │       └── Text
    │
    └── HeroLogin
        ├── Logo
        ├── Heading
        ├── FormInputs
        │   ├── CorporateIDInput
        │   ├── UserIDInput
        │   └── PasswordInput (with toggle)
        ├── ForgotPasswordLink
        └── ActionButtons
            ├── LoginButton
            └── SignUpButton
```

## Components and Interfaces

### 1. JSON Configuration Interface

Struktur data JSON yang digunakan untuk konfigurasi komponen:

```typescript
interface ContentData {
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

interface HeroSectionImageConfig {
  image: ContentData;
  body1: ContentData;
  body2: ContentData;
  body3: ContentData;
  icon1: ContentData;
  icon2: ContentData;
  icon3: ContentData;
}


interface HeroSectionLoginConfig {
  title: ContentData;
  corp_id: ContentData;
  user_id: ContentData;
  password: ContentData;
  forgot_password: ContentData;
  text_button: ContentData;
}

interface NavbarConfig {
  logo: ContentData;
  our_service: ContentData;
  our_clients: ContentData;
  news: ContentData;
  contact_us: ContentData;
  faq: ContentData;
  login: ContentData;
  register: ContentData;
}

interface AppConfig {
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
```

### 2. Hero Picture Component



**Responsibility:** Menampilkan gambar building dengan floating labels yang ter-animasi.

**Props Interface:**
```typescript
interface HeroPictureProps {
  config: HeroSectionImageConfig;
  language: 'Bahasa' | 'English' | 'Chinese';
}
```

**Implementation Details:**
- Menggunakan Next.js Image component untuk optimasi gambar
- Floating labels diposisikan dengan absolute positioning
- GSAP digunakan untuk animasi entrance (fade in + slide up)
- Fallback ke placeholder image jika URL tidak valid
- Responsive: Stack vertically pada mobile, side-by-side pada desktop

**Styling:**
- Container: `lp-relative lp-w-full lp-h-full`
- Image: `lp-object-cover lp-w-full lp-h-full`
- Floating Label: `lp-absolute lp-bg-white lp-rounded-lg lp-shadow-lg lp-p-4 lp-flex lp-items-center lp-gap-3`

### 3. Hero Login Component

**Responsibility:** Menampilkan form login dengan validasi dan toggle password visibility.

**Props Interface:**
```typescript
interface HeroLoginProps {
  config: HeroSectionLoginConfig;
  language: 'Bahasa' | 'English' | 'Chinese';
  onLogin?: (credentials: LoginCredentials) => void;
  onSignUp?: () => void;
}

interface LoginCredentials {
  corporateId: string;
  userId: string;
  password: string;
}
```

**State Management:**
```typescript
interface LoginFormState {
  corporateId: string;
  userId: string;
  password: string;
  showPassword: boolean;
  errors: {
    corporateId?: string;
    userId?: string;
    password?: string;
  };
}
```

**Implementation Details:**
- Form validation dilakukan on blur dan on submit
- Password visibility toggle menggunakan state lokal
- Error messages ditampilkan di bawah setiap input field
- Logo ditampilkan di bagian atas form
- Buttons menggunakan primary (blue) dan secondary (white) styling



**Validation Rules:**
- Corporate ID: Required, alphanumeric
- User ID: Required, alphanumeric
- Password: Required, minimum 8 characters

**Styling:**
- Container: `lp-bg-white lp-rounded-2xl lp-shadow-xl lp-p-8`
- Input: `lp-w-full lp-px-4 lp-py-3 lp-border lp-border-gray-300 lp-rounded-lg focus:lp-border-blue-500`
- Primary Button: `lp-w-full lp-bg-blue-600 lp-text-white lp-py-3 lp-rounded-lg hover:lp-bg-blue-700`
- Secondary Button: `lp-w-full lp-bg-white lp-text-blue-600 lp-border lp-border-blue-600 lp-py-3 lp-rounded-lg`

### 4. Hero Section Component

**Responsibility:** Layout container yang menggabungkan Hero Picture dan Hero Login.



**Props Interface:**
```typescript
interface HeroSectionProps {
  config: AppConfig['state']['content']['Hero Section'];
  language: 'Bahasa' | 'English' | 'Chinese';
}
```

**Layout Structure:**
- Desktop: Grid 2 kolom (60% picture, 40% login)
- Tablet: Grid 2 kolom (50% picture, 50% login)
- Mobile: Stack vertical (picture → login)

**Styling:**
- Container: `lp-min-h-screen lp-grid lp-grid-cols-1 lg:lp-grid-cols-2 lp-gap-8 lp-p-8`
- Left Column: `lp-flex lp-items-center lp-justify-center`
- Right Column: `lp-flex lp-flex-col lp-justify-center`

### 5. Navbar Component

**Responsibility:** Navigation bar dengan sticky behavior dan language selector.

**Props Interface:**
```typescript
interface NavbarProps {
  config: NavbarConfig;
  language: 'Bahasa' | 'English' | 'Chinese';
  onLanguageChange: (lang: 'Bahasa' | 'English' | 'Chinese') => void;
  onLogin?: () => void;
  onRegister?: () => void;
}
```

**State Management:**
```typescript
interface NavbarState {
  isSticky: boolean;
  scrollY: number;
}
```

**Implementation Details:**
- Scroll listener untuk detect kapan harus menjadi sticky
- GSAP untuk animasi transisi ke sticky state
- Language selector dengan dropdown
- Responsive: Hamburger menu pada mobile
- Logo clickable untuk scroll to top

**Sticky Behavior:**
- Trigger: Saat scroll melewati hero section (threshold: viewport height)
- Animation: Fade in + slide down dengan GSAP
- Style changes: Background opacity, shadow, padding



**Styling:**
- Normal: `lp-w-full lp-py-4 lp-px-8 lp-bg-transparent`
- Sticky: `lp-fixed lp-top-0 lp-w-full lp-py-3 lp-px-8 lp-bg-white lp-shadow-md lp-z-50`
- Menu Items: `lp-flex lp-gap-6 lp-items-center`
- Language Selector: `lp-flex lp-gap-2 lp-border-l lp-pl-4`

### 6. Configuration Manager

**Responsibility:** Mengelola loading, saving, dan validasi JSON configuration.

**Interface:**
```typescript
interface ConfigManager {
  loadConfig(): AppConfig | null;
  saveConfig(config: AppConfig): void;
  validateConfig(config: unknown): config is AppConfig;
  getDefaultConfig(): AppConfig;
}
```

**Implementation Details:**
- Load dari localStorage dengan key 'landing-page-config'
- Validate struktur sebelum digunakan
- Fallback ke default config jika invalid
- Auto-save saat ada perubahan language

### 7. Language Manager

**Responsibility:** Mengelola language selection dan text retrieval.

**Interface:**
```typescript
interface LanguageManager {
  currentLanguage: 'Bahasa' | 'English' | 'Chinese';
  setLanguage(lang: 'Bahasa' | 'English' | 'Chinese'): void;
  getText(contentData: ContentData): string;
  getImageUrl(contentData: ContentData): string;
}
```

**Implementation Details:**
- Store selected language di localStorage
- getText() mengambil text sesuai current language
- Fallback ke 'Bahasa' jika text untuk language tidak tersedia
- getImageUrl() dengan fallback ke placeholder

## Data Models

### Configuration Storage



**LocalStorage Keys:**
- `landing-page-config`: Full application configuration
- `selectedLanguage`: Current selected language
- `landing-page-version`: Configuration version number

**Default Configuration:**
```typescript
const DEFAULT_CONFIG: AppConfig = {
  state: {
    content: {
      'Hero Section': {
        hero_section_image: {
          HeroSectionImage: {
            image: {
              contentType: 'image',
              fileData: {
                altText: 'Building illustration',
                fileUrl: 'https://via.placeholder.com/800x600/0066CC/FFFFFF?text=Building'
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
            // ... other fields
          }
        },
        // ... other sections
      },
      // ... other sections
    },
    selectedLanguage: 'Bahasa',
    timestamp: Date.now()
  },
  version: 1
};
```

### Image Fallback Strategy

**Placeholder URLs:**
- Building Image: `https://via.placeholder.com/800x600/0066CC/FFFFFF?text=Building`
- Icon: `https://via.placeholder.com/64x64/0066CC/FFFFFF?text=Icon`
- Logo: `https://via.placeholder.com/200x60/0066CC/FFFFFF?text=Logo`

**Implementation:**
```typescript
function getImageUrl(contentData: ContentData, fallbackType: 'building' | 'icon' | 'logo'): string {
  const url = contentData.fileData?.fileUrl;
  if (!url || !isValidUrl(url)) {
    return FALLBACK_URLS[fallbackType];
  }
  return url;
}
```



## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Config Data Binding Consistency

*For any* valid JSON configuration and any component that accepts config props, the component SHALL render content using data from the correct path in the configuration structure, and all expected fields SHALL be present in the rendered output.

**Validates: Requirements 1.6, 2.10, 4.1, 4.2, 6.2**

### Property 2: Multi-Language Text Rendering

*For any* valid JSON configuration with textData structure and any selected language (Bahasa, English, Chinese), all text content SHALL be rendered using the text value corresponding to the selected language key, and if the language key is missing, SHALL fallback to 'Bahasa' as default.

**Validates: Requirements 6.3, 6.4, 6.5, 6.6, 7.4**

### Property 3: Floating Labels Completeness

*For any* valid Hero Picture configuration with floating label data (body1-3, icon1-3), all rendered floating labels SHALL include both an icon and text content from the configuration.

**Validates: Requirements 1.2, 1.4**

### Property 4: Image Fallback Behavior

*For any* image configuration with an invalid or inaccessible fileUrl, the system SHALL render a placeholder image appropriate to the content type (building, icon, logo) with correct alt text and aspect ratio.

**Validates: Requirements 1.8, 11.1, 11.3, 11.4, 11.5**

### Property 5: Password Visibility Toggle

*For any* password input state (visible or hidden), clicking the toggle icon SHALL flip the visibility state to its opposite value.

**Validates: Requirements 2.6**

### Property 6: Language Selection Persistence

*For any* language selection action (Bahasa, English, Chinese), the selected language SHALL be stored in localStorage with key "selectedLanguage" and SHALL persist across page reloads.

**Validates: Requirements 6.2, 6.7**

### Property 7: Configuration Validation and Fallback

*For any* configuration data loaded from localStorage or external source, if the configuration structure is invalid or missing required fields, the system SHALL use default configuration values and continue functioning.

**Validates: Requirements 7.6, 7.7**

### Property 8: Tailwind Prefix Consistency

*For any* rendered component in the application, all Tailwind CSS utility classes SHALL use the 'lp-' prefix format (e.g., 'lp-flex', 'lp-bg-blue-600').

**Validates: Requirements 1.7, 2.11, 3.6, 4.6, 5.7, 7.2, 7.3**

### Property 9: Next.js Image Component Usage

*For any* image rendered in the application (excluding icons), the Next.js Image component SHALL be used instead of standard HTML img tags for optimization.

**Validates: Requirements 10.3**

### Property 10: GSAP Animation Initialization

*For any* component that requires entrance animations (Hero Picture floating labels, Navbar sticky transition), GSAP animation instances SHALL be created and executed on component mount.

**Validates: Requirements 8.4**

### Property 11: Configuration Storage Consistency

*For any* configuration save operation, the data SHALL be stored in localStorage with the correct key structure and SHALL be retrievable in subsequent page loads with the same structure.

**Validates: Requirements 6.8**

### Property 12: Menu Items Rendering

*For any* valid Navbar configuration, all menu items specified in the config (our_service, our_clients, news, contact_us, faq) SHALL be rendered in the navigation bar.

**Validates: Requirements 4.2**

### Property 13: Form Input Placeholder Binding

*For any* valid Hero Login configuration, all form input fields (Corporate ID, User ID, Password) SHALL display placeholder text from the corresponding config fields in the selected language.

**Validates: Requirements 2.3, 2.4, 2.5**

## Error Handling

### Invalid Configuration Handling

**Strategy:** Graceful degradation dengan default values

**Implementation:**
1. Validate configuration structure saat load
2. Jika invalid, log error ke console dan gunakan default config
3. Jika partial invalid, gunakan default untuk field yang missing
4. User tetap dapat menggunakan aplikasi dengan default values

**Error Types:**
- Missing configuration: Use full default config
- Invalid structure: Use default config
- Missing language key: Fallback to 'Bahasa'
- Invalid image URL: Use placeholder image
- Missing required field: Use default value for that field

### Image Loading Errors

**Strategy:** Fallback ke placeholder images

**Implementation:**
1. Wrap image loading dengan error boundary
2. On error, replace dengan placeholder URL
3. Log error untuk debugging
4. Maintain aspect ratio dengan placeholder



### Animation Errors

**Strategy:** Fail silently, komponen tetap functional tanpa animasi

**Implementation:**
1. Wrap GSAP calls dengan try-catch
2. On error, log warning dan skip animation
3. Komponen tetap render dengan styling final state
4. User experience tidak terganggu

### LocalStorage Errors

**Strategy:** Fallback ke in-memory state

**Implementation:**
1. Try to read from localStorage
2. On error (quota exceeded, disabled), use in-memory state
3. Log warning untuk user
4. Aplikasi tetap functional, hanya tidak persist

## Testing Strategy

### Dual Testing Approach

Project ini menggunakan kombinasi unit testing dan property-based testing untuk comprehensive coverage:

**Unit Tests:**
- Specific examples dan edge cases
- Integration points antar komponen
- Error conditions dan boundary cases
- UI interactions (clicks, scrolls, toggles)
- Responsive behavior pada breakpoints spesifik

**Property-Based Tests:**
- Universal properties yang hold untuk semua inputs
- Configuration validation dengan random configs
- Language switching dengan random language selections
- Image fallback dengan random invalid URLs
- Comprehensive input coverage melalui randomization

**Testing Library:** Jest + React Testing Library untuk unit tests, fast-check untuk property-based tests

**Property Test Configuration:**
- Minimum 100 iterations per property test
- Each property test references design document property
- Tag format: **Feature: landing-page-ui, Property {number}: {property_text}**

### Unit Test Coverage

**Hero Picture Component:**
- Renders with valid configuration
- Displays 3 floating labels
- Shows placeholder when image URL invalid
- Applies GSAP animations on mount
- Uses Tailwind classes with 'lp-' prefix

**Hero Login Component:**
- Renders all form fields with correct placeholders
- Password visibility toggle works
- Forgot password link is clickable
- Login and Sign Up buttons are present
- Form validation triggers on submit

**Hero Section Component:**
- Renders all child components
- Responsive layout changes at breakpoints
- Vertical stack on mobile
- Grid layout on desktop

**Navbar Component:**
- Renders logo and all menu items
- Language selector shows 3 options
- Becomes sticky after scroll threshold
- Returns to normal on scroll up
- GSAP animation on sticky transition

**Configuration Manager:**
- Loads config from localStorage
- Validates config structure
- Returns default config when invalid
- Saves config to localStorage

**Language Manager:**
- Gets text for selected language
- Falls back to 'Bahasa' when key missing
- Persists language selection
- Updates all components on language change

### Property-Based Test Coverage

**Property 1: Config Data Binding Consistency**
- Generate random valid configurations
- Verify all components render with correct data paths
- Check all expected fields are present

**Property 2: Multi-Language Text Rendering**
- Generate random language selections
- Generate random configs with varying language availability
- Verify correct language text is rendered
- Verify fallback to 'Bahasa' when language missing

**Property 3: Floating Labels Completeness**
- Generate random floating label configurations
- Verify each label has both icon and text

**Property 4: Image Fallback Behavior**
- Generate random invalid image URLs
- Verify placeholder is used
- Verify correct alt text and aspect ratio

**Property 5: Password Visibility Toggle**
- Generate random initial states (visible/hidden)
- Verify toggle flips state correctly

**Property 6: Language Selection Persistence**
- Generate random language selections
- Verify localStorage is updated
- Verify persistence across simulated reloads

**Property 7: Configuration Validation and Fallback**
- Generate random invalid configurations
- Verify system uses default values
- Verify system continues functioning

**Property 8: Tailwind Prefix Consistency**
- Generate random component renders
- Verify all classes use 'lp-' prefix

**Property 9: Next.js Image Component Usage**
- Verify all images use Next.js Image component
- Check img tags are not used for images

**Property 10: GSAP Animation Initialization**
- Verify GSAP instances are created on mount
- Check animations are executed

**Property 11: Configuration Storage Consistency**
- Generate random configurations
- Save to localStorage
- Verify retrieval returns same structure

**Property 12: Menu Items Rendering**
- Generate random navbar configurations
- Verify all menu items are rendered

**Property 13: Form Input Placeholder Binding**
- Generate random login configurations
- Verify placeholders match config values

### Test Execution

**Unit Tests:**
```bash
npm test
```

**Property-Based Tests:**
```bash
npm test -- --testPathPattern=property
```

**Coverage Report:**
```bash
npm test -- --coverage
```

**Target Coverage:**
- Statements: 80%
- Branches: 75%
- Functions: 80%
- Lines: 80%
