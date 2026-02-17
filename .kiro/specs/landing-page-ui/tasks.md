# Implementation Plan: Landing Page UI

## Overview

Project ini akan mengimplementasikan reusable UI components untuk landing page menggunakan Next.js 13 (Pages Router), TypeScript, Tailwind CSS dengan prefix 'lp-', dan GSAP untuk animasi. Semua komponen dikonfigurasi melalui JSON untuk memudahkan customization.

Fokus implementasi:
- Hero Picture Component dengan floating labels
- Hero Login Component dengan form validation
- Hero Section Layout yang responsif
- Navbar Component dengan sticky behavior
- Multi-language support (Bahasa, English, Chinese)
- Configuration management dengan localStorage

## Tasks

- [x] 1. Setup project dan konfigurasi dasar
  - Initialize Next.js 13 project dengan Pages Router
  - Install dependencies: GSAP, Tailwind CSS, TypeScript, fast-check
  - Configure Tailwind CSS dengan prefix 'lp-'
  - Setup TypeScript configuration
  - Create project structure (components, utils, types, config)
  - _Requirements: 10.1, 10.2, 10.4, 7.1_

- [ ] 2. Implement TypeScript interfaces dan types
  - [x] 2.1 Create configuration types
    - Define ContentData interface
    - Define HeroSectionImageConfig interface
    - Define HeroSectionLoginConfig interface
    - Define NavbarConfig interface
    - Define AppConfig interface
    - _Requirements: 6.1, 6.2, 6.3_
  
  - [ ]* 2.2 Write property test for configuration types
    - **Property 1: Config Data Binding Consistency**
    - **Validates: Requirements 1.6, 2.10, 4.1, 4.2, 6.2**

- [ ] 3. Implement Configuration Manager
  - [x] 3.1 Create ConfigManager utility
    - Implement loadConfig() function
    - Implement saveConfig() function
    - Implement validateConfig() function
    - Implement getDefaultConfig() with default values
    - _Requirements: 6.1, 6.6, 6.7_
  
  - [ ]* 3.2 Write property test for configuration validation
    - **Property 7: Configuration Validation and Fallback**
    - **Validates: Requirements 6.6, 6.7**
  
  - [ ]* 3.3 Write property test for configuration storage
    - **Property 11: Configuration Storage Consistency**
    - **Validates: Requirements 6.8**



- [ ] 4. Implement Language Manager
  - [x] 4.1 Create LanguageManager utility
    - Implement language state management
    - Implement setLanguage() function
    - Implement getText() function dengan fallback ke 'Bahasa'
    - Implement getImageUrl() function dengan fallback
    - Integrate dengan localStorage untuk persistence
    - _Requirements: 5.1, 5.2, 5.3, 5.6, 5.7_
  
  - [ ]* 4.2 Write property test for multi-language text rendering
    - **Property 2: Multi-Language Text Rendering**
    - **Validates: Requirements 5.3, 5.4, 5.5, 5.6, 6.4**
  
  - [ ]* 4.3 Write property test for language persistence
    - **Property 6: Language Selection Persistence**
    - **Validates: Requirements 5.2, 5.7**

- [x] 5. Checkpoint - Ensure configuration and language utilities work
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 6. Implement Hero Picture Component
  - [x] 6.1 Create HeroPicture component
    - Create component file dengan TypeScript
    - Implement props interface
    - Render background image dengan Next.js Image
    - Render 3 floating labels dengan icon dan text
    - Apply Tailwind CSS dengan prefix 'lp-'
    - Implement responsive layout
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.6, 1.7_
  
  - [x] 6.2 Implement GSAP animations untuk floating labels
    - Create entrance animations (fade in + slide up)
    - Apply animations on component mount
    - _Requirements: 1.5, 8.1, 8.3_
  
  - [x] 6.3 Implement image fallback logic
    - Check image URL validity
    - Use placeholder image jika URL invalid
    - Maintain aspect ratio
    - _Requirements: 1.8, 11.1, 11.3, 11.4, 11.5_
  
  - [ ]* 6.4 Write property test for floating labels completeness
    - **Property 3: Floating Labels Completeness**
    - **Validates: Requirements 1.2, 1.4**
  
  - [ ]* 6.5 Write property test for image fallback
    - **Property 4: Image Fallback Behavior**
    - **Validates: Requirements 1.8, 11.1, 11.3, 11.4, 11.5**
  
  - [ ]* 6.6 Write unit tests for Hero Picture
    - Test renders with valid configuration
    - Test displays 3 floating labels
    - Test shows placeholder when image URL invalid
    - Test applies GSAP animations on mount
    - Test uses Tailwind classes with 'lp-' prefix



- [ ] 7. Implement Hero Login Component
  - [x] 7.1 Create HeroLogin component
    - Create component file dengan TypeScript
    - Implement props interface dan state management
    - Render logo di bagian atas
    - Render heading dari config
    - Render Corporate ID input dengan placeholder
    - Render User ID input dengan placeholder
    - Render Password input dengan placeholder dan toggle
    - Render Forgot Password link
    - Render Login dan Sign Up buttons
    - Apply Tailwind CSS dengan prefix 'lp-'
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.7, 2.8, 2.9, 2.10, 2.11_
  
  - [x] 7.2 Implement password visibility toggle
    - Add state untuk showPassword
    - Implement toggle icon click handler
    - Toggle input type antara 'password' dan 'text'
    - _Requirements: 2.6_
  
  - [x] 7.3 Implement form validation
    - Validate Corporate ID (required, alphanumeric)
    - Validate User ID (required, alphanumeric)
    - Validate Password (required, min 8 characters)
    - Show error messages on validation failure
    - Provide visual feedback untuk input states
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_
  
  - [ ]* 7.4 Write property test for password toggle
    - **Property 5: Password Visibility Toggle**
    - **Validates: Requirements 2.6**
  
  - [ ]* 7.5 Write property test for form input placeholders
    - **Property 13: Form Input Placeholder Binding**
    - **Validates: Requirements 2.3, 2.4, 2.5**
  
  - [ ]* 7.6 Write unit tests for Hero Login
    - Test renders all form fields with correct placeholders
    - Test password visibility toggle works
    - Test forgot password link is clickable
    - Test Login and Sign Up buttons are present
    - Test form validation triggers on submit

- [ ] 8. Implement Hero Section Component
  - [x] 8.1 Create HeroSection component
    - Create component file dengan TypeScript
    - Implement props interface
    - Render HeroPicture di sisi kiri
    - Render HeroLogin di sisi kanan
    - Implement responsive grid layout
    - Apply Tailwind CSS dengan prefix 'lp-'
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_
  
  - [ ]* 8.2 Write unit tests for Hero Section
    - Test renders all child components
    - Test responsive layout changes at breakpoints
    - Test vertical stack on mobile
    - Test grid layout on desktop



- [x] 9. Checkpoint - Ensure Hero Section components work correctly
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 10. Implement Navbar Component
  - [x] 10.1 Create Navbar component
    - Create component file dengan TypeScript
    - Implement props interface dan state management
    - Render logo dari config
    - Render menu items dari config
    - Render language selector dengan 3 pilihan
    - Render Login dan Register buttons
    - Apply Tailwind CSS dengan prefix 'lp-'
    - _Requirements: 4.1, 4.2, 4.3, 4.6, 4.7_
  
  - [x] 10.2 Implement sticky behavior
    - Add scroll event listener
    - Detect scroll position threshold
    - Toggle sticky state saat melewati threshold
    - Apply sticky styles (fixed position, shadow, etc)
    - _Requirements: 4.4, 4.5_
  
  - [x] 10.3 Implement GSAP animation untuk sticky transition
    - Create fade in + slide down animation
    - Apply animation saat navbar menjadi sticky
    - _Requirements: 4.8, 8.2, 8.3_
  
  - [x] 10.4 Implement language selector functionality
    - Handle language selection change
    - Call onLanguageChange callback
    - Update UI untuk show selected language
    - _Requirements: 4.3, 5.3_
  
  - [ ]* 10.5 Write property test for menu items rendering
    - **Property 12: Menu Items Rendering**
    - **Validates: Requirements 4.2**
  
  - [ ]* 10.6 Write unit tests for Navbar
    - Test renders logo and all menu items
    - Test language selector shows 3 options
    - Test becomes sticky after scroll threshold
    - Test returns to normal on scroll up
    - Test GSAP animation on sticky transition

- [ ] 11. Implement main page (index.tsx)
  - [x] 11.1 Create index page
    - Create pages/index.tsx file
    - Load configuration dari ConfigManager
    - Manage language state
    - Render Navbar component
    - Render HeroSection component
    - Pass config dan language props ke components
    - _Requirements: 10.1, 10.2_
  
  - [x] 11.2 Implement _app.tsx
    - Create pages/_app.tsx
    - Import Tailwind CSS
    - Setup global styles
    - _Requirements: 10.5_
  
  - [x] 11.3 Implement _document.tsx
    - Create pages/_document.tsx
    - Setup HTML structure
    - Add meta tags
    - _Requirements: 10.5_



- [ ] 12. Implement Tailwind CSS configuration
  - [x] 12.1 Configure Tailwind dengan prefix 'lp-'
    - Update tailwind.config.js dengan prefix
    - Add custom colors untuk primary blue, secondary white
    - Add custom spacing dan typography
    - Configure responsive breakpoints
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_
  
  - [ ]* 12.2 Write property test for Tailwind prefix consistency
    - **Property 8: Tailwind Prefix Consistency**
    - **Validates: Requirements 1.7, 2.11, 3.5, 4.6, 7.2, 7.3**

- [ ] 13. Implement property-based tests dengan fast-check
  - [ ]* 13.1 Write property test for Next.js Image usage
    - **Property 9: Next.js Image Component Usage**
    - **Validates: Requirements 10.3**
  
  - [ ]* 13.2 Write property test for GSAP animation initialization
    - **Property 10: GSAP Animation Initialization**
    - **Validates: Requirements 8.4**

- [ ] 14. Create default configuration dan dummy images
  - [x] 14.1 Create default JSON configuration
    - Define default config untuk Hero Section
    - Define default config untuk Navbar
    - Include placeholder image URLs
    - Include text untuk 3 bahasa
    - _Requirements: 6.1, 6.7, 11.1, 11.2_
  
  - [x] 14.2 Setup placeholder images
    - Configure placeholder URLs untuk building, icon, logo
    - Test fallback behavior
    - _Requirements: 11.2, 11.3, 11.4, 11.5_

- [ ] 15. Integration dan testing
  - [x] 15.1 Test end-to-end flow
    - Test page loads dengan default config
    - Test language switching works
    - Test navbar sticky behavior
    - Test form interactions
    - Test responsive layout
    - _Requirements: All_
  
  - [ ]* 15.2 Run all property-based tests
    - Run dengan minimum 100 iterations
    - Verify all properties pass
    - Fix any failing tests
  
  - [ ]* 15.3 Run all unit tests
    - Verify all unit tests pass
    - Check code coverage (target: 80%)
    - Fix any failing tests

- [x] 16. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 17. Create component documentation
  - [x] 17.1 Document Hero Picture component
    - Document props interface
    - Document usage examples
    - Document JSON config structure
    - _Requirements: 9.4, 9.5_
  
  - [x] 17.2 Document Hero Login component
    - Document props interface
    - Document usage examples
    - Document JSON config structure
    - Document validation rules
    - _Requirements: 9.4, 9.5_
  
  - [x] 17.3 Document Navbar component
    - Document props interface
    - Document usage examples
    - Document JSON config structure
    - _Requirements: 9.4, 9.5_
  
  - [x] 17.4 Create README.md
    - Document project setup
    - Document how to run development server
    - Document how to run tests
    - Document how to customize via JSON config
    - Document how to copy components to other projects
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_

## Notes

- Tasks marked with `*` are optional test-related tasks and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties dengan minimum 100 iterations
- Unit tests validate specific examples and edge cases
- All components harus menggunakan Tailwind CSS dengan prefix 'lp-'
- All images harus menggunakan Next.js Image component
- All animations harus menggunakan GSAP
- All text harus support 3 bahasa (Bahasa, English, Chinese)
