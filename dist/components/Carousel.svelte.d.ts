type $$ComponentProps = {
    slides?: Array<{
        id: number | string;
        title?: string;
        description?: string;
        image: string;
        buttonText?: string;
        textColor?: string;
        buttonColor?: string;
    }>;
    autoPlay?: boolean;
    interval?: number;
    showArrows?: boolean;
    showIndicators?: boolean;
    showInfo?: boolean;
    showButton?: boolean;
    arrowColor?: string;
    arrowOpacity?: number;
    alignY?: string;
    alignX?: string;
    width?: number;
    height?: number;
    onchange?: (index: number) => void;
    onbuttonclick?: (slide: {
        id: number | string;
        title?: string;
        description?: string;
        image: string;
        buttonText?: string;
        textColor?: string;
        buttonColor?: string;
    }) => void;
};
declare const Carousel: import("svelte").Component<$$ComponentProps, {}, "slides">;
type Carousel = ReturnType<typeof Carousel>;
export default Carousel;
