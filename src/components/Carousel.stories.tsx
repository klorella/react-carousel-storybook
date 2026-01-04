import type { Meta, StoryObj } from '@storybook/react';
import Carousel from './Carousel';

const meta = {
    title: 'Components/Carousel',
    component: Carousel,
    parameters: {
        layout: 'padded',
    },
    args: {
        title: 'Title',
        showArrows: true,
        arrowPosition: 'header',
        showIndicator: false,
        indicatorType: 'dots',
        showIndicatorArrows: false,
        showFade: false,
    },
    tags: ['autodocs'],
    argTypes: {
        items: {
            table: { disable: true },
        },
        title: {
            control: 'text',
            description: 'Carousel title displayed in header',
            table: { category: 'Header' },
        },
        description: {
            control: 'text',
            description: 'Description text below the title',
            table: { category: 'Header' },
        },
        action: {
            table: { disable: true },
        },
        showArrows: {
            control: 'boolean',
            description: 'Show/hide navigation arrows',
            table: { category: 'Navigation' },
        },
        arrowPosition: {
            control: 'select',
            options: ['header', 'footer'],
            description: 'Position of navigation arrows',
            if: { arg: 'showArrows', truthy: true },
            table: { category: 'Navigation' },
        },
        showIndicator: {
            control: 'boolean',
            description: 'Show/hide pagination indicator',
            table: { category: 'Pagination' },
        },
        indicatorType: {
            control: 'select',
            options: ['dots', 'counter'],
            description: 'Type of pagination indicator',
            if: { arg: 'showIndicator', truthy: true },
            table: { category: 'Pagination' },
        },
        showIndicatorArrows: {
            control: 'boolean',
            description: 'Show arrows around the indicator section',
            if: { arg: 'showIndicator', truthy: true },
            table: { category: 'Pagination' },
        },
        showFade: {
            control: 'boolean',
            description: 'Enable fade effect on carousel edges',
            table: { category: 'Display' },
        },
        slidesPerView: {
            control: 'object',
            description: 'Number of slides per view at breakpoints',
            table: { category: 'Display' },
        },
    },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

const mockItems = [
    { id: 1, content: 'Replace with your own content' },
    { id: 2, content: 'Replace with your own content' },
    { id: 3, content: 'Replace with your own content' },
    { id: 4, content: 'Replace with your own content' },
    { id: 5, content: 'Replace with your own content' },
    { id: 6, content: 'Replace with your own content' },
    { id: 7, content: 'Replace with your own content' },
    { id: 8, content: 'Replace with your own content' },
];

const baseArgs = {
    items: mockItems,
    title: 'Title',
    showFade: false,
    showIndicator: true,
    indicatorType: 'dots' as const,
};

const showAllAction = { label: 'Show all', onClick: () => { console.log('Show all clicked'); } };

export const TopPaginationArrowsOnly: Story = {
    name: 'Top pagination - arrows only',
    args: {
        ...baseArgs,
        showArrows: true,
        arrowPosition: 'header',
        showIndicator: false,
        slidesPerView: {
            xs: 1,
            sm: 2,
            md: 2.5,
            lg: 3,
            xl: 3.5,
            xxl: 4,
        },
    },
};

export const SeparatedBottomPaginationHasDots: Story = {
    name: 'Separated bottom pagination  - has dots',
    args: {
        ...baseArgs,
        arrowPosition: 'footer',
    },
};

export const SeparatedBottomPaginationHasNumbers: Story = {
    name: 'Separated bottom pagination - has numbers',
    args: {
        ...baseArgs,
        arrowPosition: 'footer',
        indicatorType: 'counter',
    },
};

export const CenteredBottomPaginationHasDots: Story = {
    name: 'Centered bottom pagination - has dots',
    args: {
        ...baseArgs,
        showArrows: false,
        showIndicatorArrows: true,
    },
};

export const CenteredBottomPaginationHasNumbers: Story = {
    name: 'Centered bottom pagination - has numbers',
    args: {
        ...baseArgs,
        showArrows: false,
        indicatorType: 'counter',
        showIndicatorArrows: true,
    },
};

export const CombinationsTopNavigationBottomDots: Story = {
    name: 'Combinations - top navigation, bottom dots',
    args: {
        ...baseArgs,
        showArrows: true,
        arrowPosition: 'header',
    },
};

export const Fade: Story = {
    name: 'Fade',
    args: {
        ...baseArgs,
        showArrows: true,
        arrowPosition: 'footer',
        showFade: true,
    },
};

export const HeaderWithTopNavigation: Story = {
    name: 'Header - with top navigation',
    args: {
        ...baseArgs,
        showArrows: true,
        arrowPosition: 'header',
        showIndicator: false,
    },
};

export const HeaderWithTopAction: Story = {
    name: 'Header - with top action',
    args: {
        ...baseArgs,
        showArrows: true,
        arrowPosition: 'footer',
        action: showAllAction,
    },
};

export const HeaderWithTopDescription: Story = {
    name: 'Header - with top description',
    args: {
        ...baseArgs,
        description: 'Description',
        showArrows: true,
        arrowPosition: 'footer',
        action: showAllAction,
    },
};
