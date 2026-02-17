# Hero Login Component

## Overview

The Hero Login component provides a complete login form with Corporate ID, User ID, and Password inputs. It includes form validation, password visibility toggle, multi-language support, and styled action buttons.

## Props Interface

```typescript
interface HeroLoginProps {
  config: HeroSectionLoginConfig;
  languageManager: LanguageManager;
  onLogin?: (credentials: LoginCredentials) => void;
  onSignUp?: () => void;
}

interface HeroSectionLoginConfig {
  title: ContentData;           // Form heading
  corp_id: ContentData;         // Corporate ID placeholder
  user_id: ContentData;         // User ID placeholder
  password: ContentData;        // Password placeholder
  forgot_password: ContentData; // Forgot password link text
  text_button: ContentData;     // Login button text
}

interface LoginCredentials {
  corporateId: string;
  userId: string;
  password: string;
}
```

## Features

- **Form Validation**: Real-time validation with error messages
- **Password Toggle**: Show/hide password functionality
- **Multi-language Support**: All text adapts to selected language
- **Error Handling**: Visual feedback for validation errors
- **Responsive Design**: Adapts to different screen sizes
- **Tailwind CSS**: All styles use 'lp-' prefix to avoid conflicts
- **Accessibility**: ARIA attributes for screen readers

## Usage Example

```typescript
import { HeroLogin } from '@/components/HeroLogin';
import { LanguageManager } from '@/utils/languageManager';
import { getDefaultConfig } from '@/utils/configManager';

function MyPage() {
  const config = getDefaultConfig();
  const languageManager = new LanguageManager('Bahasa');
  
  const heroLoginConfig = config.state.content['Hero Section']
    .hero_section_login.Login;

  const handleLogin = (credentials) => {
    console.log('Login attempt:', credentials);
    // Implement your login logic here
  };

  const handleSignUp = () => {
    console.log('Sign up clicked');
    // Implement your sign up logic here
  };

  return (
    <HeroLogin 
      config={heroLoginConfig}
      languageManager={languageManager}
      onLogin={handleLogin}
      onSignUp={handleSignUp}
    />
  );
}
```

## JSON Configuration Structure

```json
{
  "title": {
    "contentType": "text_view",
    "textData": {
      "Bahasa": "Masuk ke Akun Anda",
      "English": "Login to Your Account",
      "Chinese": "登录您的账户"
    }
  },
  "corp_id": {
    "contentType": "form_placeholder",
    "textData": {
      "Bahasa": "ID Korporat",
      "English": "Corporate ID",
      "Chinese": "企业ID"
    }
  },
  "user_id": {
    "contentType": "form_placeholder",
    "textData": {
      "Bahasa": "ID Pengguna",
      "English": "User ID",
      "Chinese": "用户ID"
    }
  },
  "password": {
    "contentType": "form_placeholder",
    "textData": {
      "Bahasa": "Kata Sandi",
      "English": "Password",
      "Chinese": "密码"
    }
  },
  "forgot_password": {
    "contentType": "link",
    "textData": {
      "Bahasa": "Lupa Kata Sandi?",
      "English": "Forgot Password?",
      "Chinese": "忘记密码？"
    },
    "linkData": {
      "link": "/forgot-password"
    }
  },
  "text_button": {
    "contentType": "text_view",
    "textData": {
      "Bahasa": "Masuk",
      "English": "Log in",
      "Chinese": "登录"
    }
  }
}
```

## Validation Rules

### Corporate ID
- **Required**: Cannot be empty
- **Format**: Alphanumeric only (a-z, A-Z, 0-9)
- **Error Messages**:
  - "Corporate ID is required" (when empty)
  - "Corporate ID must be alphanumeric" (when invalid format)

### User ID
- **Required**: Cannot be empty
- **Format**: Alphanumeric only (a-z, A-Z, 0-9)
- **Error Messages**:
  - "User ID is required" (when empty)
  - "User ID must be alphanumeric" (when invalid format)

### Password
- **Required**: Cannot be empty
- **Minimum Length**: 8 characters
- **Error Messages**:
  - "Password is required" (when empty)
  - "Password must be at least 8 characters" (when too short)

## Styling

The component uses Tailwind CSS with 'lp-' prefix:

### Container
- `lp-bg-white lp-rounded-2xl lp-shadow-xl lp-p-8`
- `lp-w-full lp-max-w-md`

### Input Fields
- Normal: `lp-border-gray-300 focus:lp-border-blue-500`
- Error: `lp-border-red-500 focus:lp-border-red-500`
- Focus ring: `focus:lp-ring-2 focus:lp-ring-blue-200`

### Buttons
- **Login (Primary)**: `lp-bg-blue-600 lp-text-white hover:lp-bg-blue-700`
- **Sign Up (Secondary)**: `lp-bg-white lp-text-blue-600 lp-border lp-border-blue-600 hover:lp-bg-blue-50`

## Password Visibility Toggle

The password field includes a toggle button that switches between:
- **Hidden**: Input type="password", shows eye icon
- **Visible**: Input type="text", shows eye-slash icon

Click the icon to toggle between states.

## Form Behavior

### Validation Timing
- **On Blur**: Validates field when user leaves the input
- **On Submit**: Validates all fields when form is submitted
- **Visual Feedback**: Red border and error message for invalid fields

### Submit Behavior
1. Marks all fields as "touched"
2. Validates all fields
3. If validation fails: Shows error messages, prevents submission
4. If validation passes: Calls `onLogin` callback with credentials

## Logo Display

The component displays "Qlola by BRI" logo at the top using a placeholder image. To customize:

```typescript
// In HeroLogin.tsx, update the logoUrl constant:
const logoUrl = 'https://your-domain.com/logo.png';
```

## Requirements Validated

- **2.1**: Displays logo at top of form
- **2.2**: Displays heading from config
- **2.3**: Corporate ID input with placeholder
- **2.4**: User ID input with placeholder
- **2.5**: Password input with placeholder
- **2.6**: Password visibility toggle
- **2.7**: Forgot Password link
- **2.8**: Login button with primary styling
- **2.9**: Sign Up button with secondary styling
- **2.10**: Gets all config from JSON structure
- **2.11**: Uses Tailwind CSS with 'lp-' prefix

## Accessibility

- ARIA attributes for invalid states (`aria-invalid`)
- ARIA descriptions for error messages (`aria-describedby`)
- Proper label associations with inputs
- Keyboard navigation support
- Focus management
- Screen reader friendly error messages

## Browser Support

- Modern browsers with ES6+ support
- Form validation works in all modern browsers
- Password toggle uses SVG icons (universal support)

## Customization Tips

### Change Validation Rules

Edit the validation functions in `HeroLogin.tsx`:

```typescript
const validateCorporateId = (value: string): string | undefined => {
  // Add your custom validation logic
  if (!value.trim()) return 'Corporate ID is required';
  if (value.length < 5) return 'Corporate ID must be at least 5 characters';
  return undefined;
};
```

### Add Additional Fields

1. Add state for the new field
2. Add validation function
3. Add input element in the form
4. Update the `LoginCredentials` interface
5. Update the `handleLogin` function

### Style Customization

All styles use Tailwind classes with 'lp-' prefix. Modify classes directly in the component or override in your global CSS:

```css
.lp-custom-input {
  @apply lp-border-2 lp-border-purple-500;
}
```
