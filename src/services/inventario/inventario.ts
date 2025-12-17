import { apiPicadelly } from "../../api";
import type { Insumo, InsumoFormRQ, MovimientoInventarioRQ, MovimientoInventarioRS, Tipo } from "../../interfaces/inventarioInterface";
import type { ApiResponse, ApiResponsePage } from "../../shared/interfaces/interfaceServices";

//INSUMOS SERVICES
export const listInsumos = async (query:string) => {
    try {
        const response = await apiPicadelly.get<ApiResponsePage<Insumo[]>>(`/insumo${query}`);
        return response.data;
    } catch (error: any) {
        console.error("Error fetching insumos:", error.response || error);
        throw error;
    }
};

export const createInsumo = async (insumo: InsumoFormRQ) => {
    try {
        const response = await apiPicadelly.post<ApiResponse<Insumo>>("/insumo", insumo);
        return response.data;
    } catch (error: any) {
        console.error("Error fetching insumos:", error.response || error);
        throw error;
    }
};

export const updateInsumo = async (id: string, insumo: InsumoFormRQ) => {
    try {
        const response = await apiPicadelly.put<ApiResponse<Insumo>>(`/insumo/${id}`, insumo);
        return response.data;
    } catch (error: any) {
        console.error("Error fetching insumos:", error.response || error);
        throw error;
    }
};

export const deleteInsumo = async (id: string) => {
    try {
        const response = await apiPicadelly.delete<ApiResponse<Insumo>>(`/insumo/${id}`);
        return response.data;
    } catch (error: any) {
        console.error("Error fetching insumos:", error.response || error);
        throw error;
    }
};

export const listTipoInsumos = async () => {
    try {
        const response = await apiPicadelly.get<ApiResponse<Tipo[]>>("/tipoinsumo");
        return response.data;
    } catch (error: any) {
        console.error("Error fetching insumos:", error.response || error);
        throw error;
    }
};

//TIPO INSUMOS SERVICES
export const createTipoInsumos = async (tipo: Tipo) => {
    try {
        const response = await apiPicadelly.post<ApiResponse<Tipo>>("/tipoinsumo", tipo);
        return response.data;
    } catch (error: any) {
        console.error("Error fetching insumos:", error.response || error);
        throw error;
    }
}

export const updateTipoInsumos = async (id: string, tipo: Tipo) => {
    try {
        const response = await apiPicadelly.put<ApiResponse<Tipo>>(`/tipoinsumo/${id}`, tipo);
        return response.data;
    } catch (error: any) {
        console.error("Error fetching insumos:", error.response || error);
        throw error;
    }
};

export const deleteTipoInsumos = async (id: string) => {
    try {
        const response = await apiPicadelly.delete<ApiResponse<Tipo>>(`/tipoinsumo/${id}`);
        return response.data;
    } catch (error: any) {
        console.error("Error fetching insumos:", error.response || error);
        throw error;
    }
};

//MOVIMIENTOS INVENTARIO SERVICES
export const listMovimientosInventario = async (query:string) => {
    try {
        const response = await apiPicadelly.get<ApiResponsePage<MovimientoInventarioRS[]>>(`/movimientoinventario${query}`);
        return response.data;
    } catch (error: any) { 
        console.error("Error fetching insumos:", error.response || error);
        throw error;
    }
};
export const createMovimientoInventario = async (movimiento:MovimientoInventarioRQ) => {
    try {
        const response = await apiPicadelly.post<ApiResponse<MovimientoInventarioRQ>>("/movimientoinventario", movimiento);
        return response.data;
    } catch (error: any) {
        console.error("Error fetching insumos:", error.response || error);
        throw error;
    }
}