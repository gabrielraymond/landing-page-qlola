/**
 * Next.js Document Component
 * 
 * Custom document structure with proper HTML setup and meta tags.
 * 
 * Validates Requirements: 10.5
 */

import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="description" content="Landing Page UI - Reusable components for landing pages" />
        <meta name="keywords" content="landing page, UI components, Next.js, React, Tailwind CSS" />
        <meta name="author" content="Landing Page UI" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
