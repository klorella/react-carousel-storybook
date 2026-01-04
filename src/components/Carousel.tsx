import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import './Carousel.scss';
import Arrow from './Arrow';
import flowerIcon from '../assets/flower.svg';

const TRANSITION_DURATION = 500;
const RESET_DURATION = 50;
const SLIDE_GAP_REM = 1;

interface CarouselItem {
    id: number;
    content: string;
}

interface CarouselAction {
    label: string;
    onClick: () => void;
}

interface CarouselProps {
    items: CarouselItem[];
    title?: string;
    description?: string;
    showArrows?: boolean;
    arrowPosition?: 'header' | 'footer';
    showIndicator?: boolean;
    indicatorType?: 'dots' | 'counter';
    showIndicatorArrows?: boolean;
    showFade?: boolean;
    slidesPerView?: SlidesPerViewConfig;
    action?: CarouselAction;
}

const BREAKPOINTS = {
    xs: 0,
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    xxl: 1536,
} as const;

interface SlidesPerViewConfig {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
    xxl?: number;
}

const defaultSlidesPerView: SlidesPerViewConfig = {
    xs: 1,
    sm: 2,
    md: 2.5,
    lg: 3,
    xl: 3.5,
    xxl: 4,
};

function useSlidesPerView(config: SlidesPerViewConfig = {}) {
    const mergedConfig = { ...defaultSlidesPerView, ...config };

    // Calculate slides per view based on window width
    const calculateSlidesPerView = () => {
        const width = window.innerWidth;
        if (width < BREAKPOINTS.sm) {
            return mergedConfig.xs || 1;
        } else if (width < BREAKPOINTS.md) {
            return mergedConfig.sm || 2;
        } else if (width < BREAKPOINTS.lg) {
            return mergedConfig.md || 2.5;
        } else if (width < BREAKPOINTS.xl) {
            return mergedConfig.lg || 3;
        } else if (width < BREAKPOINTS.xxl) {
            return mergedConfig.xl || 3.5;
        } else {
            return mergedConfig.xxl || 4;
        }
    };

    const [slidesPerView, setSlidesPerView] = useState(calculateSlidesPerView);

    useEffect(() => {
        // Recalculate when config changes
        setSlidesPerView(calculateSlidesPerView());

        const updateSlidesPerView = () => {
            setSlidesPerView(calculateSlidesPerView());
        };

        window.addEventListener('resize', updateSlidesPerView);

        return () => window.removeEventListener('resize', updateSlidesPerView);
    }, [config.xs, config.sm, config.md, config.lg, config.xl, config.xxl]);

    return slidesPerView;
}

function Carousel({ items, title, description, showArrows = true, arrowPosition = 'header', showIndicator = true, indicatorType = 'dots', showIndicatorArrows = false, showFade = true, slidesPerView: slidesPerViewConfig, action }: CarouselProps) {
    const carouselRef = useRef<HTMLDivElement>(null);
    const slidesPerView = useSlidesPerView(slidesPerViewConfig);
    const cloneCount = useMemo(() => Math.ceil(slidesPerView), [slidesPerView]);
    const totalSlides = items.length;

    const [currentIndex, setCurrentIndex] = useState(cloneCount);
    const [isTransitioning, setIsTransitioning] = useState(true);
    const isNavigatingRef = useRef(false);

    // Clone slides for infinite loop
    const clonedItems = [
        ...items.slice(-cloneCount),
        ...items,
        ...items.slice(0, cloneCount)
    ];

    const nextSlide = useCallback(() => {
        if (isNavigatingRef.current) return;
        isNavigatingRef.current = true;
        setIsTransitioning(true);
        setCurrentIndex((prev) => prev + 1);
        setTimeout(() => {
            isNavigatingRef.current = false;
        }, TRANSITION_DURATION);
    }, []);

    const prevSlide = useCallback(() => {
        if (isNavigatingRef.current) return;
        isNavigatingRef.current = true;
        setIsTransitioning(true);
        setCurrentIndex((prev) => prev - 1);
        setTimeout(() => {
            isNavigatingRef.current = false;
        }, TRANSITION_DURATION);
    }, []);

    const goToSlide = useCallback((index: number) => {
        if (isNavigatingRef.current) return;
        isNavigatingRef.current = true;
        setIsTransitioning(true);
        setCurrentIndex(cloneCount + index);
        setTimeout(() => {
            isNavigatingRef.current = false;
        }, TRANSITION_DURATION);
    }, [cloneCount]);

    // Handle infinite loop reset
    useEffect(() => {
        const timer = setTimeout(() => {
            if (currentIndex >= totalSlides + cloneCount) {
                setIsTransitioning(false);
                setCurrentIndex(cloneCount);
            } else if (currentIndex < cloneCount) {
                setIsTransitioning(false);
                setCurrentIndex(totalSlides + cloneCount - 1);
            }
        }, TRANSITION_DURATION);

        return () => clearTimeout(timer);
    }, [currentIndex, totalSlides, cloneCount]);

    // Re-enable transition after instant jump
    useEffect(() => {
        if (!isTransitioning) {
            const timer = setTimeout(() => {
                setIsTransitioning(true);
            }, RESET_DURATION);
            return () => clearTimeout(timer);
        }
    }, [isTransitioning]);

    // Maintain current slide position when slidesPerView changes on resize
    const prevSlidesPerView = useRef(slidesPerView);
    useEffect(() => {
        if (prevSlidesPerView.current !== slidesPerView) {
            const actualSlideIndex = ((currentIndex - Math.ceil(prevSlidesPerView.current)) + totalSlides) % totalSlides;
            const newCloneCount = Math.ceil(slidesPerView);
            setIsTransitioning(false);
            setCurrentIndex(newCloneCount + actualSlideIndex);
            setTimeout(() => setIsTransitioning(true), RESET_DURATION);
            prevSlidesPerView.current = slidesPerView;
        }
    }, [slidesPerView, currentIndex, totalSlides]);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                prevSlide();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                nextSlide();
            }
        };

        const carousel = carouselRef.current;
        carousel?.addEventListener('keydown', handleKeyDown);
        return () => carousel?.removeEventListener('keydown', handleKeyDown);
    }, [nextSlide, prevSlide]);

    const actualIndex = useMemo(
        () => ((currentIndex - cloneCount) + totalSlides) % totalSlides,
        [currentIndex, cloneCount, totalSlides]
    );

    const renderArrows = () => (
        <div className="carouselArrows">
            <button
                className="carouselArrows_button carouselArrows_button-prev"
                onClick={prevSlide}
                aria-label="Previous slide"
            >
                <Arrow />
            </button>
            <button
                className="carouselArrows_button carouselArrows_button-next"
                onClick={nextSlide}
                aria-label="Next slide"
            >
                <Arrow />
            </button>
        </div>
    );

    return (
        <div className="carousel" role="region" aria-label="Carousel" ref={carouselRef} tabIndex={0}>
            <div aria-live="polite" aria-atomic="true" className="sr-only">
                Currently showing slide {actualIndex + 1} of {totalSlides}
            </div>
            <div className="carouselHeader">
                <div className="carouselHeader_heading">
                    {title && <h2 className="carouselHeader_title">{title}</h2>}
                    {description && <div className="carouselHeader_description">{description}</div>}
                </div>

                {showArrows && arrowPosition === 'header' && !action && (
                    <div className="carouselHeader_nav">
                        {renderArrows()}
                    </div>
                )}

                {action && (
                    <button
                        className="carouselHeader_actionButton"
                        onClick={action.onClick}
                        aria-label={action.label}
                    >
                        {action.label} <Arrow />
                    </button>
                )}

            </div>

            <div className="container" data-fade={showFade}>
                <div
                    className="carouselSlides"
                    style={{
                        transform: `translateX(calc(-${currentIndex * (100 / slidesPerView)}% - ${currentIndex * SLIDE_GAP_REM}rem))`,
                        '--slides-per-view': slidesPerView,
                        '--slide-gap-rem': SLIDE_GAP_REM,
                        transition: isTransitioning ? 'transform 0.5s ease-in-out' : 'none'
                    } as React.CSSProperties}
                >
                    {clonedItems.map((item, index) => (
                        <div
                            key={`${item.id}-${index}`}
                            className="carouselSlides_slide"
                        >
                            <div className="carouselSlides_slideIcon">
                                <img src={flowerIcon} alt="flower" />
                            </div>
                            <div className="carouselSlides_slideContent">{item.content}</div>
                        </div>
                    ))}
                </div>
            </div>

            <div className={`carouselFooter ${!(showArrows && arrowPosition === 'footer') ? 'carouselFooter-centered' : ''}`}>
                <div className="carouselIndicators">
                    {showIndicator && showIndicatorArrows && (
                        <button
                            className="carouselIndicators_button carouselIndicators_button-prev"
                            onClick={prevSlide}
                            aria-label="Previous slide"
                        >
                            <Arrow />
                        </button>
                    )}
                    {showIndicator && indicatorType === 'dots' && (
                        <div className="carouselDots">
                            {Array.from({ length: totalSlides }, (_, index) => (
                                <button
                                    key={index}
                                    className={`carouselDots_dot ${index === actualIndex ? 'active' : ''}`}
                                    onClick={() => goToSlide(index)}
                                    aria-label={`Go to slide ${index + 1}`}
                                    aria-current={index === actualIndex ? 'page' : undefined}
                                />
                            ))}
                        </div>
                    )}
                    {showIndicator && indicatorType === 'counter' && (
                        <div className="carouselCounter" aria-label={`Slide ${actualIndex + 1} of ${totalSlides}`}>
                            <div className="carouselCounter_current">
                                {actualIndex + 1}
                            </div>
                            /
                            <div className="carouselCounter_all">
                                {totalSlides}
                            </div>
                        </div>
                    )}
                    {showIndicator && showIndicatorArrows && (
                        <button
                            className="carouselIndicators_button carouselIndicators_button-next"
                            onClick={nextSlide}
                            aria-label="Next slide"
                        >
                            <Arrow />
                        </button>
                    )}
                </div>
                {showArrows && arrowPosition === 'footer' && (
                    <div className="carouselFooter_nav">
                        {renderArrows()}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Carousel;