type $$ComponentProps = {
    items?: Array<{
        id: number | string;
        label: string;
    }>;
    multiple?: boolean;
    searchable?: boolean;
    width?: number;
    selected?: string | string[] | null;
    placeholder?: string;
    required?: boolean;
    disabled?: boolean;
    maxSelections?: number;
    minSelections?: number;
    allowClear?: boolean;
    onchange?: (selected: string | string[] | null) => void;
};
declare const Select: import("svelte").Component<$$ComponentProps, {}, "selected">;
type Select = ReturnType<typeof Select>;
export default Select;
