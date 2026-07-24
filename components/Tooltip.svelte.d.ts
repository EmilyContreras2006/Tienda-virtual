type $$ComponentProps = {
    text?: string;
    title?: string;
    subtitle?: string;
    description?: string;
    bgColor?: string;
    btnColor?: string;
    borderRadius?: number;
    mediaSrc?: string;
    isVideo?: boolean;
    showTitle?: boolean;
    showSubtitle?: boolean;
    showDescription?: boolean;
    showMedia?: boolean;
    position?: 'top' | 'bottom' | 'left' | 'right';
};
declare const Tooltip: import("svelte").Component<$$ComponentProps, {}, "">;
type Tooltip = ReturnType<typeof Tooltip>;
export default Tooltip;
