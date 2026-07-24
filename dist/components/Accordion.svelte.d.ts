type $$ComponentProps = {
    items?: Array<{
        id: number | string;
        title: string;
        content: string;
        open?: boolean;
        color?: string;
    }>;
    allowMultiple?: boolean;
};
declare const Accordion: import("svelte").Component<$$ComponentProps, {}, "items">;
type Accordion = ReturnType<typeof Accordion>;
export default Accordion;
