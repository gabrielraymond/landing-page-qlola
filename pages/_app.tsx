/**
 * Next.js App Component
 * 
 * Global application wrapper that imports Tailwind CSS and sets up global styles.
 * 
 * Validates Requirements: 10.5
 */

import '@/styles/globals.css'
import type { AppProps } from 'next/app'

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />
}
