type $$ComponentProps = {
    items?: Array<{
        id: number | string;
        label: string;
    }>;
    selected?: string;
    bgColor?: string;
    accentColor?: string;
    position?: 'left' | 'right';
    open?: boolean;
    widthOpen?: number;
    widthClosed?: number;
};
declare const Sidebar: import("svelte").Component<$$ComponentProps, {}, "selected" | "open">;
type Sidebar = ReturnType<typeof Sidebar>;
export default Sidebar;
