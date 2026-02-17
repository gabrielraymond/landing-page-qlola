/**
 * Footer Component
 * 
 * Displays footer with logo, contact info, links, and licensing information
 */

import React from 'react';
import Image from 'next/image';

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

interface FooterProps {
  logo?: string;
  headOffice?: {
    address: string;
    phone: string;
    email: string;
  };
  aboutLinks?: FooterLink[];
  licensingText?: string;
  licensingLinkText?: string;
  licensingLinkHref?: string;
  copyright?: string;
  bgColor?: string;
  onFAQClick?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  logo = '/qlola-logo.svg',
  headOffice = {
    address: 'Jl. Jenderal Sudirman Kav. 44-46, Jakarta 10210, Indonesia',
    phone: '1500001',
    email: 'Qlola@bri.co.id'
  },
  aboutLinks = [
    { label: 'FAQ', href: '/faq', external: true },
    { label: 'Contact Us', href: '/contact', external: true },
    { label: 'Privacy Policy', href: '/privacy', external: true }
  ],
  licensingText = 'BRI is licensed and supervised by the Financial Services Authority (OJK) and is a member of the Indonesia Deposit Insurance Corporation (LPS). Deposits are guaranteed up to IDR 2 billion per customer per bank. For the latest guaranteed interest rate, please',
  licensingLinkText = 'visit here',
  licensingLinkHref = '#',
  copyright = '© 2026 PT. Bank Rakyat Indonesia (Persero) Tbk. | All Rights Reserved.',
  bgColor = '#1B50B6',
  onFAQClick
}) => {
  
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, link: FooterLink) => {
    if (link.label === 'FAQ' && onFAQClick) {
      e.preventDefault();
      onFAQClick();
    }
  };
  return (
    <footer 
      className="lp-py-12 md:lp-py-16 lp-px-6 md:lp-px-8 lg:lp-px-12"
      style={{ backgroundColor: bgColor }}
    >
      <div className="lp-max-w-[1400px] lp-mx-auto">
        {/* Main Footer Content */}
        <div className="lp-grid lp-grid-cols-1 md:lp-grid-cols-2 lg:lp-grid-cols-4 lp-gap-8 lg:lp-gap-12 lp-mb-12">
          {/* Logo */}
          <div className="lp-flex lp-items-start">
            <div className="lp-text-white lp-text-3xl lp-font-bold">
              <div className="lp-mb-1">Qlola</div>
              <div className="lp-text-sm lp-font-normal lp-opacity-80">by BRI</div>
            </div>
          </div>

          {/* Head Office */}
          <div>
            <h3 className="lp-text-white lp-text-lg lp-font-semibold lp-mb-4">
              Head Office
            </h3>
            <div className="lp-space-y-3">
              <p className="lp-text-white/80 lp-text-sm lp-leading-relaxed">
                {headOffice.address}
              </p>
              <div className="lp-flex lp-items-center lp-gap-2 lp-text-white/80 lp-text-sm">
                <svg className="lp-w-4 lp-h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>{headOffice.phone}</span>
              </div>
              <div className="lp-flex lp-items-center lp-gap-2 lp-text-white/80 lp-text-sm">
                <svg className="lp-w-4 lp-h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>{headOffice.email}</span>
              </div>
            </div>
          </div>

          {/* About Qlola */}
          <div>
            <h3 className="lp-text-white lp-text-lg lp-font-semibold lp-mb-4">
              About Qlola
            </h3>
            <div className="lp-space-y-3">
              {aboutLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  className="lp-flex lp-items-center lp-gap-2 lp-text-white/80 lp-text-sm hover:lp-text-white lp-transition-colors lp-group lp-cursor-pointer"
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                >
                  <span>{link.label}</span>
                  {link.external && (
                    <svg className="lp-w-4 lp-h-4 lp-opacity-60 group-hover:lp-opacity-100 lp-transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Licensing & Supervision */}
          <div>
            <h3 className="lp-text-white lp-text-lg lp-font-semibold lp-mb-4">
              Licensing & Supervision
            </h3>
            <p className="lp-text-white/80 lp-text-sm lp-leading-relaxed">
              {licensingText}{' '}
              <a 
                href={licensingLinkHref}
                className="lp-text-white lp-underline hover:lp-no-underline lp-transition-all"
                target="_blank"
                rel="noopener noreferrer"
              >
                {licensingLinkText}
              </a>
              .
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="lp-pt-8 lp-border-t lp-border-white/20">
          <p className="lp-text-white/60 lp-text-sm lp-text-center">
            {copyright}
          </p>
        </div>
      </div>

      {/* Floating Chat Button (positioned in footer context) */}
      <div className="lp-fixed lp-bottom-8 lp-right-8 lp-z-50">
        <button
          className="lp-w-14 lp-h-14 lp-bg-blue-600 lp-rounded-full lp-flex lp-items-center lp-justify-center lp-shadow-lg hover:lp-shadow-xl hover:lp-scale-110 lp-transition-all lp-duration-300"
          aria-label="Chat support"
        >
          <svg className="lp-w-6 lp-h-6 lp-text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
