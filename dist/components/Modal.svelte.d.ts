import type { Snippet } from 'svelte';
type $$ComponentProps = {
    variant?: 'base' | 'success' | 'error' | 'info';
    title?: string;
    subtitle?: string;
    body?: string;
    centered?: boolean;
    buttons?: Array<{
        texto: string;
        tipo: string;
    }>;
    buttonColor?: string;
    overlayColor?: string;
    overlayOpacity?: number;
    backgroundColor?: string;
    customIcon?: string;
    visible?: boolean;
    onclose?: () => void;
    onbuttonclick?: (boton: {
        texto: string;
        tipo: string;
    }) => void;
    children?: Snippet;
};
declare const Modal: import("svelte").Component<$$ComponentProps, {}, "visible">;
type Modal = ReturnType<typeof Modal>;
export default Modal;
