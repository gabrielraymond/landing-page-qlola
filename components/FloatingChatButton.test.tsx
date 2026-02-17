/**
 * FloatingChatButton Component Tests
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { FloatingChatButton } from './FloatingChatButton';

describe('FloatingChatButton', () => {
  it('renders the chat button', () => {
    render(<FloatingChatButton />);
    const button = screen.getByRole('button', { name: /open chat/i });
    expect(button).toBeInTheDocument();
  });

  it('calls onClick handler when clicked', () => {
    const handleClick = jest.fn();
    render(<FloatingChatButton onClick={handleClick} />);
    
    const button = screen.getByRole('button', { name: /open chat/i });
    fireEvent.click(button);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('has correct styling classes', () => {
    render(<FloatingChatButton />);
    const button = screen.getByRole('button', { name: /open chat/i });
    
    expect(button).toHaveClass('lp-fixed');
    expect(button).toHaveClass('lp-bottom-8');
    expect(button).toHaveClass('lp-right-8');
    expect(button).toHaveClass('lp-bg-blue-600');
    expect(button).toHaveClass('lp-rounded-full');
  });
});
