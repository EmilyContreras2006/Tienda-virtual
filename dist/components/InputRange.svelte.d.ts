type $$ComponentProps = {
    startDay?: number | null;
    endDay?: number | null;
    color?: string;
    allowPast?: boolean;
    allowFuture?: boolean;
    month?: number;
    year?: number;
    minDate?: string;
    maxDate?: string;
    required?: boolean;
    disabled?: boolean;
    placeholder?: string;
    autoClose?: boolean;
    width?: number;
    onchange?: (range: {
        startDay: number | null;
        endDay: number | null;
        month: number;
        year: number;
    }) => void;
};
declare const InputRange: import("svelte").Component<$$ComponentProps, {}, "startDay" | "endDay" | "month" | "year">;
type InputRange = ReturnType<typeof InputRange>;
export default InputRange;
