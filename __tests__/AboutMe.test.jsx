//Filename: AboutMe.test.jsx
//Author: Kyle McColgan
//Date: 31 December 2026
//Description: This file contains the Vitest unit tests for the React personal project AboutMe component.

import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import AboutMe from '../src/components/AboutMe/AboutMe.jsx';

describe('AboutMe Component', () => {
  beforeEach(() => {
    render(<AboutMe />);
  });

  //Test #2
  it('renders a heading with text "About"', () => {
    const heading = screen.getByRole('heading', { level: 2, name: /about/i });
    expect(heading).toBeInTheDocument();
  });

  //Test #9
  it('renders all four biography paragraphs', () => {
    const paragraphs = screen.getAllByText((_, element) => element.tagName.toLowerCase() === 'p');
    expect(paragraphs).toHaveLength(4);

    paragraphs.forEach((paragraph) => {
      expect(paragraph.textContent.trim().length).toBeGreaterThan(0);
    });

    expect(screen.getByText(/I'm Kyle McColgan/i)).toBeInTheDocument();
    expect(screen.getByText(/I'm always learning something new\./)).toBeInTheDocument();
  });
});
