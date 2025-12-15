import type { User } from "./userInterface";

export interface Insumo {
    fechaCaducidad: string;
    id: string;
    imagenURL: string;
    nombre: string;
    stockActual: number | "";
    stockMinimo: number | "";
    tipo: Tipo;
    unidadMedida: UnidadMedida | "";
}

export interface Tipo {
    id: string;
    nombre: string;
}

export const UNIDADES_MEDIDA = {
    KG: "KG",
    G: "G",
    L: "L",
    ML: "ML",
    UNIDAD: "UNIDAD",
} as const;

export type UnidadMedida =
    typeof UNIDADES_MEDIDA[keyof typeof UNIDADES_MEDIDA];

export interface InsumoFormRQ {
    nombre: string;
    tipo: tipoInsumo;
    unidadMedida: string;
    stockMinimo: number;
    stockActual:number;
    fechaCaducidad: string;
    imagenURL: string;
}
export interface tipoInsumo {
    id: string;
}


export interface MovimientoInventarioRQ {
    cantidad: number;
    detalle: string;
    fecha: string;
    insumo: { id: string; };
    movimiento: MovimientoTipo;
    usuario: { id: string; };
}

export interface MovimientoInventarioRS {
    cantidad: number;
    detalle: string;
    fecha: string;
    id: string;
    insumo: Insumo;
    movimiento: MovimientoTipo;
    usuario: User;
}

export const MOVIMIENTO_TIPO = {
    ENTRADA: "ENTRADA",
    SALIDA: "SALIDA",
} as const;

export type MovimientoTipo =
    typeof MOVIMIENTO_TIPO[keyof typeof MOVIMIENTO_TIPO];

