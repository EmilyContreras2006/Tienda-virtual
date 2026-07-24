type $$ComponentProps = {
    text?: string;
    borderColor?: string;
    iconColor?: string;
    width?: number;
    height?: number;
    accept?: string;
    maxSizeMB?: number;
    disabled?: boolean;
    multiple?: boolean;
    onfilechange?: (files: FileList) => void;
};
declare const Uploader: import("svelte").Component<$$ComponentProps, {}, "">;
type Uploader = ReturnType<typeof Uploader>;
export default Uploader;
