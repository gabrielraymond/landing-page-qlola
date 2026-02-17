/**
 * Floating Chat Button Component
 * 
 * A fixed position chat button that appears in the bottom right corner.
 * Provides quick access to customer support or chat functionality.
 */

import React from 'react';

interface FloatingChatButtonProps {
  onClick?: () => void;
}

export const FloatingChatButton: React.FC<FloatingChatButtonProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="lp-fixed lp-bottom-8 lp-right-8 lp-bg-blue-600 lp-text-white lp-w-14 lp-h-14 lp-rounded-full lp-shadow-2xl hover:lp-bg-blue-700 lp-transition-all hover:lp-scale-110 lp-z-50 lp-flex lp-items-center lp-justify-center"
      aria-label="Open chat"
    >
      <svg 
        className="lp-w-6 lp-h-6" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={2} 
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" 
        />
      </svg>
    </button>
  );
};

export default FloatingChatButton;
