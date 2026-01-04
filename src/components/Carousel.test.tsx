import { describe, test, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import Carousel from './Carousel';

// Mock window.innerWidth for responsive tests
const mockInnerWidth = (width: number) => {
    Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: width,
    });
    window.dispatchEvent(new Event('resize'));
};

describe('Carousel', () => {
    const mockItems = [
        { id: 1, content: 'Slide 1' },
        { id: 2, content: 'Slide 2' },
        { id: 3, content: 'Slide 3' },
        { id: 4, content: 'Slide 4' },
    ];

    beforeEach(() => {
        mockInnerWidth(1024);
    });

    test('renders carousel with items', () => {
        render(<Carousel items={mockItems} />);

        const slide1Elements = screen.getAllByText('Slide 1');
        const slide2Elements = screen.getAllByText('Slide 2');

        expect(slide1Elements.length).toBeGreaterThan(0);
        expect(slide2Elements.length).toBeGreaterThan(0);
    });

    test('renders title and description when provided', () => {
        render(
            <Carousel
                items={mockItems}
                title="Test Title"
                description="Test Description"
            />
        );

        expect(screen.getByText('Test Title')).toBeInTheDocument();
        expect(screen.getByText('Test Description')).toBeInTheDocument();
    });

    test('navigates to next slide when next button is clicked', async () => {
        const { container } = render(
            <Carousel items={mockItems} showArrows={true} indicatorType="dots" />
        );

        const nextButton = screen.getByLabelText('Next slide');
        const dots = container.querySelectorAll('.carouselDots button');

        fireEvent.click(nextButton);

        await waitFor(() => {
            expect(dots[1]).toHaveClass('active');
        });
    });

    test('navigates to previous slide when prev button is clicked', async () => {
        const { container } = render(
            <Carousel items={mockItems} showArrows={true} indicatorType="dots" />
        );

        const prevButton = screen.getByLabelText('Previous slide');
        const dots = container.querySelectorAll('.carouselDots button');

        fireEvent.click(prevButton);

        await waitFor(() => {
            expect(dots[3]).toHaveClass('active');
        });
    });

    test('navigates to specific slide when dot is clicked', () => {
        const { container } = render(
            <Carousel items={mockItems} showIndicator={true} indicatorType="dots" />
        );

        const dots = container.querySelectorAll('.carouselDots button');
        const lastDot = dots[dots.length - 1] as HTMLElement;

        fireEvent.click(lastDot);

        expect(lastDot).toHaveClass('active');
    });

    test('displays counter indicator correctly', () => {
        render(
            <Carousel items={mockItems} showIndicator={true} indicatorType="counter" />
        );

        expect(screen.getByText('1')).toBeInTheDocument();
        expect(screen.getByText('4')).toBeInTheDocument();
    });

    test('calls action onClick when action button is clicked', () => {
        const mockAction = {
            label: 'View All',
            onClick: vi.fn(),
        };

        render(<Carousel items={mockItems} action={mockAction} />);

        const actionButton = screen.getByText('View All');
        fireEvent.click(actionButton);

        expect(mockAction.onClick).toHaveBeenCalledTimes(1);
    });

    test('handles keyboard navigation with ArrowRight', async () => {
        const { container } = render(
            <Carousel items={mockItems} showArrows={true} indicatorType="dots" />
        );

        const carousel = container.querySelector('.carousel') as HTMLElement;
        const dots = container.querySelectorAll('.carouselDots button');

        fireEvent.keyDown(carousel, { key: 'ArrowRight' });

        await waitFor(() => {
            expect(dots[1]).toHaveClass('active');
        });
    });

    test('shows indicator arrows when showIndicatorArrows is true', () => {
        render(<Carousel items={mockItems} showArrows={false} showIndicatorArrows={true} />);

        const arrows = screen.getAllByLabelText(/Previous slide|Next slide/);
        expect(arrows.length).toBe(2);
    });

    test('adjusts slides per view on different screen sizes', () => {
        mockInnerWidth(500);
        const { rerender } = render(<Carousel items={mockItems} />);
        expect(screen.getAllByText('Slide 1').length).toBeGreaterThan(0);

        mockInnerWidth(1280);
        rerender(<Carousel items={mockItems} />);
        expect(screen.getAllByText('Slide 1').length).toBeGreaterThan(0);
    });

    test('applies fade effect when showFade is true', () => {
        const { container } = render(
            <Carousel items={mockItems} showFade={true} />
        );

        const fadeContainer = container.querySelector('[data-fade="true"]');
        expect(fadeContainer).toBeInTheDocument();
    });
});
