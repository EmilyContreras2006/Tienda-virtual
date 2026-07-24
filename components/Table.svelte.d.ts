type $$ComponentProps = {
    columns?: Array<{
        clave: string;
        etiqueta: string;
        conFiltro: boolean;
        tipo: string;
    }>;
    rows?: Array<Record<string, any>>;
    searchable?: boolean;
    editable?: boolean;
    width?: number;
    maxHeight?: number;
    pageSize?: number;
    deletable?: boolean;
    onrowdelete?: (index: number, row: Record<string, any>) => void;
    onrowupdate?: (index: number, row: Record<string, any>) => void;
};
declare const Table: import("svelte").Component<$$ComponentProps, {}, "rows">;
type Table = ReturnType<typeof Table>;
export default Table;
