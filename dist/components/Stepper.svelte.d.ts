type $$ComponentProps = {
    steps?: Array<{
        id: number | string;
        label: string;
        content?: string;
    }>;
    current?: number;
    activeColor?: string;
    backColor?: string;
    nextColor?: string;
    allowSkip?: boolean;
    onchange?: (step: number) => void;
};
declare const Stepper: import("svelte").Component<$$ComponentProps, {}, "current">;
type Stepper = ReturnType<typeof Stepper>;
export default Stepper;
