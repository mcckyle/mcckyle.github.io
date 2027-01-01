//Filename: Projects.test.jsx
//Author: Kyle McColgan
//Date: 31 December 2026
//Description: This file contains the Vitest unit tests for the personal React project Projects component.

import { render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import Projects from '../src/components/Projects/Projects.jsx';

describe('Projects component', () => {
    beforeEach(() => {
        render(<Projects />);
    });

    //Test #1
    it('renders all seven projects', () => {
        const projects = screen.getAllByRole("article");
        expect(projects).toHaveLength(7);
    });

    //Test #2
    it('renders project titles and descriptions correctly', () => {
        expect(screen.getByText(/STL Events/i)).toBeInTheDocument();
        expect(screen.getByText(/A modern calendar experience/i)).toBeInTheDocument();

        expect(screen.getByText(/ShowMeTasks/i)).toBeInTheDocument();
        expect(screen.getByText(/A modular task management platform/i)).toBeInTheDocument();
    });

    //Test #3
    it('renders each project\'s technologies correctly', () => {
        const projects = screen.getAllByRole("article");
        projects.forEach((project) => {
            const techItems = within(project).getAllByRole("listitem");
            expect(techItems.length).toBeGreaterThan(0);
        });
    });

    //Test #4
    it('renders external project links with the correct destination', () => {
        const links = screen.getAllByRole("link");
        expect(links.length).toBeGreaterThan(0);
        expect(links[0]).toHaveAttribute('href', "https://mcckyle.github.io/the-calendar");
    });

    //Test #5
    it('opens external links safely', () => {
        const links = screen.getAllByRole("link");
        links.forEach((link) => {
            expect(link).toHaveAttribute("target", "_blank");
            expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
            expect(link).toHaveAttribute("rel", expect.stringContaining("noreferrer"));
        });
    });

    //Test #6
    it('does not render links for projects without URLs', () => {
        const projects = screen.getAllByRole("article");
        const projectsWithoutLinks = projects.filter(
          (project) => within(project).queryAllByRole("link").length === 0
        );
        expect(projectsWithoutLinks.length).toBeGreaterThan(0);
    });
});
