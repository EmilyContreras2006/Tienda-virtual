type $$ComponentProps = {
    text?: string;
    variant?: 'primario' | 'secundario' | 'info';
    color?: string;
    iconLeft?: string;
    iconRight?: string;
    disabled?: boolean;
    fullWidth?: boolean;
    size?: 'sm' | 'md' | 'lg';
    type?: 'button' | 'submit' | 'reset';
    onclick?: () => void;
};
declare const Button: import("svelte").Component<$$ComponentProps, {}, "">;
type Button = ReturnType<typeof Button>;
export default Button;
