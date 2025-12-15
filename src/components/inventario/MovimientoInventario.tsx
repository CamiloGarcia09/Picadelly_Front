import { Add } from "@mui/icons-material";
import { Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, InputAdornment, MenuItem, TextField } from "@mui/material";
import { createMovimientoInventario, listInsumos, listMovimientosInventario } from "../../services/inventario/inventario";
import { useEffect, useState } from "react";
import { MOVIMIENTO_TIPO, type Insumo, type MovimientoInventarioRS, type MovimientoTipo } from "../../interfaces/inventarioInterface";
import dayjs from "dayjs";
import { useSelector } from "react-redux";
import type { RootState } from "../../store";

const DETALLE_SUGERENCIAS: Record<MovimientoTipo, string[]> = {
    ENTRADA: [
        "Compra a proveedor",
        "Ingreso por ajuste de inventario",
        "Devolución de cliente",
        "Producción interna",
        "Ingreso por traslado",
    ],
    SALIDA: [
        "Venta",
        "Consumo en producción",
        "Merma / desperdicio",
        "Ajuste de inventario",
        "Salida por traslado",
    ],
};

export const MovimientoInventario: React.FC = () => {
    const { user } = useSelector((state: RootState) => state.authUser);
    const [movimientosInventario, setMovimientosInventario] = useState<MovimientoInventarioRS[]>([]);
    const [loading, setLoading] = useState(true);

    const [open, setOpen] = useState(false);
    const [saving, setSaving] = useState(false);

    const [insumos, setInsumos] = useState<Insumo[]>([]);

    const [cantidadError, setCantidadError] = useState<string>("");

    const [form, setForm] = useState<{
        tipoMovimiento: MovimientoTipo | "";
        insumoId: string;
        cantidad: number | "";
        detalle: string;
    }>({
        tipoMovimiento: "",
        insumoId: "",
        cantidad: "",
        detalle: "",
    });

    const insumoSeleccionado = insumos.find(i => i.id === form.insumoId);
    const stockActual = insumoSeleccionado?.stockActual ?? 0;

    const loadMovimientos = async () => {
        try {
            setLoading(true);
            const response = await listMovimientosInventario();
            if (response?.data) setMovimientosInventario(response.data);
        } catch (e) {
            console.error("Error cargando movimientos de inventario", e);
        } finally {
            setLoading(false);
        }
    };

    const loadInsumos = async () => {
        try {
            const response = await listInsumos();
            if (response?.data) setInsumos(response.data);
        } catch (e) {
            console.error("Error cargando insumos", e);
        }
    };

    useEffect(() => {
        loadMovimientos();
    }, []);

    const handleOpen = () => {
        loadInsumos();
        setForm({
            tipoMovimiento: "",
            insumoId: "",
            cantidad: "",
            detalle: "",
        });
        setOpen(true);
    };

    const handleCantidadChange = (value: number | "") => {
        if (form.tipoMovimiento === MOVIMIENTO_TIPO.SALIDA && value !== "" && value > Number(stockActual)) {
            setCantidadError(`No puede ser mayor al stock actual (${stockActual})`);
        } else {
            setCantidadError("");
        }

        setForm({
            ...form,
            cantidad: value,
        });
    };


    const handleSave = async () => {
        if (
            !form.tipoMovimiento ||
            !form.insumoId ||
            form.cantidad === "" ||
            form.cantidad <= 0
        ) {
            return;
        }
        try {
            setSaving(true);
            await createMovimientoInventario(
                {
                    movimiento: form.tipoMovimiento,
                    insumo: { id: form.insumoId },
                    cantidad: Number(form.cantidad),
                    detalle: form.detalle,
                    fecha: new Date().toISOString(),
                    usuario: { id: user?.id ?? "" },
                }
            );
            setOpen(false);
            await loadMovimientos();
        } catch (e) {
            console.error("Error creando movimiento", e);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div>
            <div className="inventario-actions">
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => handleOpen()}
                    sx={{
                        backgroundColor: "#e02954",
                        ":hover": { backgroundColor: "#c41f48" }
                    }}
                >
                    Crear Movimiento
                </Button>
            </div>
            {loading ? (
                <p>Cargando movimientos...</p>
            ) : (
                <table
                    className="usuario-table"
                    style={{
                        width: "100%",
                        borderCollapse: "collapse"
                    }}
                >
                    <thead>
                        <tr>
                            <th>Movimiento</th>
                            <th>Insumo</th>
                            <th>Cantidad</th>
                            <th>Fecha</th>
                            <th>Detalle</th>
                            <th>Usuario</th>
                        </tr>
                    </thead>
                    <tbody>
                        {movimientosInventario.map((i) => (
                            <tr key={i.id}>
                                <td>
                                    <span
                                        className={`movimiento-badge ${i.movimiento === "ENTRADA"
                                            ? "movimiento-entrada"
                                            : "movimiento-salida"
                                            }`}
                                    >
                                        {i.movimiento === "ENTRADA" ? "⬆ Entrada" : "⬇ Salida"}
                                    </span>
                                </td>
                                <td>{i.insumo.nombre}</td>
                                <td>{i.movimiento === "ENTRADA" ? "+" : "-"} {i.cantidad} {i.insumo.unidadMedida}</td>

                                <td>{dayjs(i.fecha).format("DD/MM/YYYY")}</td>
                                <td>
                                    <span className="detalle-text">
                                        {i.detalle}
                                    </span>
                                </td>
                                <td>{i.usuario.nombre}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
            <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
                <DialogTitle>Crear Movimiento de Inventario</DialogTitle>
                <DialogContent
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                        mt: 1,
                    }}
                >
                    <TextField
                        select
                        label="Tipo de movimiento"
                        value={form.tipoMovimiento}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                tipoMovimiento: e.target.value as MovimientoTipo,
                            })
                        }
                        fullWidth
                    >
                        {Object.values(MOVIMIENTO_TIPO).map((tipo) => (
                            <MenuItem key={tipo} value={tipo}>
                                {tipo === MOVIMIENTO_TIPO.ENTRADA ? "Entrada ⬆" : "Salida ⬇"}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        select
                        label="Insumo"
                        value={form.insumoId}
                        onChange={(e) =>
                            setForm({ ...form, insumoId: e.target.value })
                        }
                        fullWidth
                    >
                        {insumos.map((i) => (
                            <MenuItem key={i.id} value={i.id}>
                                {i.nombre}
                            </MenuItem>
                        ))}
                    </TextField>
                    <TextField
                        type="number"
                        label="Cantidad"
                        inputProps={{ min: 1 }}
                        value={form.cantidad}
                        onChange={(e) => handleCantidadChange(e.target.value === "" ? "" : Number(e.target.value))}
                        fullWidth
                        slotProps={{
                            input: {
                                endAdornment: <InputAdornment position="end">{insumos.find(insumo => insumo.id === form.insumoId)?.unidadMedida}</InputAdornment>,
                            },
                        }}
                        error={!!cantidadError}
                        helperText={cantidadError}
                    />

                    <TextField
                        label="Detalle"
                        value={form.detalle}
                        onChange={(e) =>
                            setForm({ ...form, detalle: e.target.value })
                        }
                        fullWidth
                        multiline
                        rows={2}
                    />
                    {form.tipoMovimiento && (
                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
                            {DETALLE_SUGERENCIAS[form.tipoMovimiento].map((texto) => (
                                <Chip
                                    key={texto}
                                    label={texto}
                                    size="small"
                                    variant="outlined"
                                    onClick={() =>
                                        setForm({ ...form, detalle: texto })
                                    }
                                />
                            ))}
                        </div>
                    )}

                </DialogContent>

                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancelar</Button>
                    <Button
                        variant="contained"
                        disabled={saving}
                        sx={{ backgroundColor: "#e02954" }}
                        onClick={handleSave}
                    >
                        Guardar
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    );
}