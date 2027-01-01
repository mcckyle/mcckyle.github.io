//Filename: Mission.test.jsx
//Author: Kyle McColgan
//Date: 31 December 2026
//Description: This file contains the Vitest unit tests for the React personal project mission section.

import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Mission from '../src/components/Mission/Mission.jsx';

describe('Mission Component', () => {
    beforeEach(() => {
        render(<Mission />);
    });

    //Test #1
    it('renders the section title correctly', () => {
        const title = screen.getByRole('heading', { level: 2 });
        expect(title).toHaveTextContent('Mission');
    });

    //Test #2
    it('renders the first paragraph correctly', () => {
        const firstParagraph = screen.getByText(/My mission is to share the wealth of knowledge/);
        const secondParagraph = screen.getByText(/investing in others through mentorship and collaboration/);

        expect(firstParagraph).toBeInTheDocument();
        expect(secondParagraph).toBeInTheDocument();
    });
});
