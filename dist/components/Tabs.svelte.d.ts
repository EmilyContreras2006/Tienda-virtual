import type { Snippet } from 'svelte';
type $$ComponentProps = {
    tabs?: Array<{
        id: number | string;
        label: string;
        active?: boolean;
    }>;
    variant?: 'linea' | 'pills';
    size?: 'sm' | 'md' | 'lg';
    children?: Snippet<[{
        tab: {
            id: number | string;
            label: string;
            active?: boolean;
        };
        index: number;
    }]>;
};
declare const Tabs: import("svelte").Component<$$ComponentProps, {}, "tabs">;
type Tabs = ReturnType<typeof Tabs>;
export default Tabs;
