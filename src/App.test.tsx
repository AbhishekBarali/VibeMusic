import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import { describe, it, expect } from 'vitest';

describe('Vibe Check App', () => {
  it('renders landing page initially', () => {
    render(<App />);
    expect(screen.getByText(/VIBE CHECK/i)).toBeInTheDocument();
    expect(screen.getByText(/Let's Find Your Vibe!/i)).toBeInTheDocument();
  });

  it('starts quiz when button is clicked', () => {
    render(<App />);
    const button = screen.getByText(/Let's Find Your Vibe!/i);
    fireEvent.click(button);
    // There are multiple "Question" texts (header and maybe content), we need to be more specific or use regex with getAllBy
    // Or just look for the question number part
    expect(screen.getByText(/Question/i, { selector: 'h2' })).toBeInTheDocument();
  });
});
