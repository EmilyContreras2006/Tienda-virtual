type $$ComponentProps = {
    toasts?: Array<{
        id: number;
        title: string;
        type: 'success' | 'error' | 'info' | 'base';
        animation?: string;
        neon?: boolean;
        color?: string;
    }>;
    duration?: number;
    position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center';
    maxVisible?: number;
};
declare const Toast: import("svelte").Component<$$ComponentProps, {}, "toasts">;
type Toast = ReturnType<typeof Toast>;
export default Toast;
