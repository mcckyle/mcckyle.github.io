//Filename: Header.test.jsx
//Author: Kyle McColgan
//Date: 31 December 2026
//Description: This file contains the Vitest unit tests for the React personal project Header component.

import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Header from '../src/components/Header/Header.jsx';

describe('Header Component', () => {
    beforeEach(() => {
        render(<Header />);
    });

    //Test #1
    it('renders the header with the correct title', () => {
        const title = screen.getByRole('heading', { level: 1 });
        expect(title).toHaveTextContent('Kyle D. McColgan');
    });

    //Test #2
    it('renders the header with the correct subtitle', () => {
        const subtitle = screen.getByText(/Building simple, modern software systems\./i);
        expect(subtitle).toBeInTheDocument();
    });

    //Test #3
    it('renders the header image', () => {
        const image = screen.getByAltText('Portrait of Kyle D. McColgan');
        expect(image).toBeInTheDocument();
    });
});
