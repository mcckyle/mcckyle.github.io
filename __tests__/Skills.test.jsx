//Filename: Skills.test.jsx
//Author: Kyle McColgan
//Date: 31 December 2026
//Description: This file contains the Vitest unit tests for the React personal project Skills component.

import { render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import Skills from '../src/components/Skills/Skills.jsx';

describe('Skills Component', () => {
    beforeEach(() => {
        render(<Skills />);
    });

    //Test #1
    it('renders four skill categories', () => {
        const listItems = screen.getAllByRole('listitem');
        expect(listItems).toHaveLength(4);
    });

    //Test #2
    it('renders a heading for each skill category', () => {
        const listItems = screen.getAllByRole("listitem");
        listItems.forEach((item) => {
            const heading = within(item).getByRole("heading", { level: 3 });
            expect(heading).toBeInTheDocument();
            expect(heading.textContent.trim().length).toBeGreaterThan(0);
        });
    });

    //Test #3
    it('renders a meaningful description for each skill category', () => {
        const listItems = screen.getAllByRole("listitem");
        listItems.forEach((item) => {
            const heading = within(item).getByRole("heading", { level: 3 });
            const descriptionText = item.textContent.replace(heading.textContent, "").trim();
            expect(descriptionText.length).toBeGreaterThan(0);
        });
    });
});
