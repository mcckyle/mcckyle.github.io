//Filename: Footer.test.jsx
//Author: Kyle McColgan
//Date: 31 December 2026
//Description: This file contains the Vitest unit tests for the personal React project Footer component.

import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Footer from '../src/components/Footer/Footer.jsx';

describe('Footer Component', () => {
  beforeEach(() => {
    render(<Footer />);
  });

  //Test #1
  test('renders as a semantic contentinfo landmark', () => {
    const footer = screen.getByRole('contentinfo');
    expect(footer).toBeInTheDocument();
    expect(footer.tagName.toLowerCase()).toBe('footer');
  });

  //Test #2
  test('renders attribution and dedication correctly', () => {
    expect(screen.getByText(/Designed and developed in Saint Louis/i)).toBeInTheDocument();
    expect(screen.getByText(/Dedicated to the friends and family/i)).toBeInTheDocument();
  });
});
