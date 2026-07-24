type $$ComponentProps = {
    active?: boolean;
    colorOn?: string;
    colorOff?: string;
    size?: number;
    disabled?: boolean;
    label?: string;
    onchange?: (value: boolean) => void;
};
declare const Toggle: import("svelte").Component<$$ComponentProps, {}, "active">;
type Toggle = ReturnType<typeof Toggle>;
export default Toggle;
