# Landing Page UI

Reusable UI components for landing pages built with Next.js 13 (Pages Router), TypeScript, Tailwind CSS, and GSAP. This project provides plug-and-play components that can be easily copied to other projects with minimal dependencies.

## Features

- **Next.js 13 with Pages Router**: Server-side rendering and optimized performance
- **TypeScript**: Type-safe development with comprehensive interfaces
- **Tailwind CSS with 'lp-' prefix**: Scoped styling to avoid conflicts when copying to other projects
- **GSAP Animations**: Smooth, professional entrance animations and transitions
- **JSON Configuration**: Easy customization without code changes
- **Multi-language Support**: Bahasa Indonesia, English, and Chinese (简体中文)
- **Responsive Design**: Mobile-first approach with breakpoints for all screen sizes
- **Form Validation**: Built-in validation for login forms with error handling
- **LocalStorage Integration**: Persistent configuration and language preferences

## Table of Contents

- [Getting Started](#getting-started)
- [Running the Development Server](#running-the-development-server)
- [Running Tests](#running-tests)
- [Customizing via JSON Config](#customizing-via-json-config)
- [Copying Components to Other Projects](#copying-components-to-other-projects)
- [Project Structure](#project-structure)
- [Available Components](#available-components)
- [Configuration Reference](#configuration-reference)
- [Troubleshooting](#troubleshooting)

## Getting Started

### Prerequisites

- Node.js 16.x or higher
- npm or yarn package manager

### Installation

1. Clone or download this repository
2. Install dependencies:

```bash
npm install
```

This will install all required dependencies including:
- Next.js 13
- React 18
- TypeScript
- Tailwind CSS
- GSAP
- Jest and Testing Library
- fast-check (for property-based testing)

## Running the Development Server

Start the development server with hot-reload:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

The development server includes:
- Hot module replacement (HMR) for instant updates
- TypeScript type checking
- Tailwind CSS compilation with 'lp-' prefix
- Error overlay for debugging

### Production Build

To create an optimized production build:

```bash
npm run build
npm start
```

The production build includes:
- Minified JavaScript and CSS
- Optimized images with Next.js Image component
- Static page generation where possible

## Running Tests

This project includes both unit tests and property-based tests for comprehensive coverage.

### Run All Tests

```bash
npm test
```

### Run Tests in Watch Mode

Useful during development to automatically re-run tests on file changes:

```bash
npm run test:watch
```

### Generate Coverage Report

```bash
npm run test:coverage
```


