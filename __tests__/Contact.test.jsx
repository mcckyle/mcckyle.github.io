//Filename: Contact.test.jsx
//Author: Kyle McColgan
//Date: 31 December 2026
//Description: This file contains the Vitest unit tests for the React personal project Contact component.

import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Contact from '../src/components/Contact/Contact.jsx';

describe('Contact component', () => {
  beforeEach(() => {
    render(<Contact />);
  });

  //Test #1
  it('renders all four contact entries', () => {
    const listItems = screen.getAllByRole('listitem');
    expect(listItems).toHaveLength(4);
  });

  //Test #2
  it('renders the GitHub link with correct href', () => {
    const githubLink = screen.getByRole('link', { name: /github.com\/mcckyle/i });
    expect(githubLink).toHaveAttribute('href', 'https://www.github.com/mcckyle');
  });

  //Test #3
  it('renders the LinkedIn link with correct href', () => {
    const linkedinLink = screen.getByRole('link', { name: /linkedin.com\/in\/kylemccolgan/i });
    expect(linkedinLink).toHaveAttribute('href', 'https://www.linkedin.com/in/kylemccolgan/');
  });

  //Test #4
  it('renders the resume link with the correct PDF destination', () => {
    const resumeLink = screen.getByRole('link', { name: /View PDF/i });
    expect(resumeLink).toHaveAttribute('href', '/Kyle-McColgan-Resume-May-2026.pdf');
  });

  //Test #5
  it('sets appropriate security attributes on external links', () => {
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(3);

    links.forEach((link) => {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });
  });

  //Test #6
  it('renders the location as text', () => {
    const location = screen.getByText(/South Saint Louis, Missouri, USA/i);
    expect(location).toBeInTheDocument();
    expect(location.closest("a")).toBeNull();
  });

});
