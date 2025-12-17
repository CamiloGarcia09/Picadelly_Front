import { useEffect, useState } from "react";
import { createInsumo, deleteInsumo, listInsumos, listTipoInsumos, updateInsumo } from "../../services/inventario/inventario";
import { UNIDADES_MEDIDA, type Insumo, type Tipo, type UnidadMedida } from "../../interfaces/inventarioInterface";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, InputAdornment, MenuItem, TextField } from "@mui/material";
import { Add, Delete, Edit } from "@mui/icons-material";
import dayjs from "dayjs";
import CountUp from "react-countup";
import { PinkPagination } from "../shared/PinkPagination";

export const Inventario: React.FC = () => {
    const [insumos, setInsumos] = useState<Insumo[]>([]);
    const [loading, setLoading] = useState(true);
    const [open, setOpen] = useState(false);
    const [editingInsumo, setEditingInsumo] = useState<Insumo | null>(null);
    const [tiposInsumo, setTiposInsumo] = useState<Tipo[]>([]);

    const [page, setPage] = useState<number>(0);
    const [totalPages, setTotalPages] = useState<number>(0);


    const [form, setForm] = useState<Insumo>({
        nombre: "",
        tipo: { id: "", nombre: "" },
        unidadMedida: "",
        fechaCaducidad: "",
        stockActual: 0,
        stockMinimo: 0,
        id: "",
        imagenURL: "",
    });



    const loadInsumos = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            params.append("page", page.toString());
            params.append("size", "10");
            const query = `?${params.toString()}`;
            const { data, totalPages } = await listInsumos(query);
            if (data) {
                setInsumos(data)
                setTotalPages(totalPages)
            };
        } catch (e) {
            console.error("Error cargando insumos", e);
        }
        setLoading(false);
    };

    const handleOpen = (insumo?: Insumo) => {
        loadTiposInsumo();
        if (insumo) {
            setEditingInsumo(insumo);
            setForm({
                nombre: insumo.nombre,
                tipo: insumo.tipo,
                unidadMedida: insumo.unidadMedida,
                fechaCaducidad: insumo.fechaCaducidad,
                stockMinimo: insumo.stockMinimo,
                id: insumo.id,
                stockActual: insumo.stockActual,
                imagenURL: insumo.imagenURL
            });
        } else {
            setEditingInsumo(null);
            setForm({
                nombre: "",
                tipo: { id: "", nombre: "" },
                unidadMedida: "",
                fechaCaducidad: "",
                stockMinimo: 0,
                id: "",
                stockActual: 0,
                imagenURL: "",
            });
        }
        setOpen(true);
    };


    const loadTiposInsumo = async () => {
        try {
            const response = await listTipoInsumos();
            if (response?.data) {
                setTiposInsumo(response.data);
            }
        } catch (e) {
            console.error("Error cargando tipos de insumo", e);
        }
    };

    const disponibles = insumos.length;

    const porCaducar = insumos.filter(i => {
        const hoy = new Date();
        const cad = new Date(i.fechaCaducidad);
        const diff = (cad.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24);
        return diff <= 3 && diff >= 0;
    }).length;

    const UMBRAL = 3;
    const bajoStock = insumos.filter(
        i => Number(i.stockActual) <= Number(i.stockMinimo) + UMBRAL
    ).length;

    const isBajoStock = (insumo: Insumo) => {
        return Number(insumo.stockActual) <= Number(insumo.stockMinimo) + UMBRAL;
    };



    const handleDelete = async (id: string) => {
        try {
            await deleteInsumo(id);
            await loadInsumos();
        } catch (e) {
            console.error("Error eliminando insumo", e);
        }
    }

    const handleSave = async () => {
        try {
            if (editingInsumo) {
                await updateInsumo(editingInsumo.id, {
                    nombre: form.nombre,
                    tipo: form.tipo,
                    stockActual: Number(form.stockActual),
                    unidadMedida: form.unidadMedida,
                    stockMinimo: Number(form.stockMinimo),
                    fechaCaducidad: form.fechaCaducidad,
                    imagenURL: form.imagenURL,
                });
            } else {
                await createInsumo({
                    nombre: form.nombre,
                    tipo: form.tipo,
                    unidadMedida: form.unidadMedida,
                    stockActual: Number(form.stockActual),
                    stockMinimo: Number(form.stockMinimo),
                    fechaCaducidad: form.fechaCaducidad,
                    imagenURL: form.imagenURL,
                });
            }
            await loadInsumos();
            setOpen(false);
        } catch (e) {
            console.error("Error guardando insumo", e);
        }
    };

    useEffect(() => {
        loadInsumos();
    }, [page]);

    return (
        <div className="inventario-container">

            <div className="inventario-cards">
                <div className="inv-card inv-ok">
                    <CountUp className="inv-number" end={disponibles} duration={1.5} />
                    <span className="inv-label">Disponibles</span>
                </div>

                <div className="inv-card inv-warning">
                    <CountUp className="inv-number" end={porCaducar} duration={1.5} />
                    <span className="inv-label">Por caducar</span>
                </div>

                <div className="inv-card inv-danger">
                    <CountUp className="inv-number" end={bajoStock} duration={1.5} />
                    <span className="inv-label">Bajo stock</span>
                </div>
            </div>
            <div className="inventario-actions">
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => handleOpen()}
                    sx={{
                        marginRight: 3,
                        backgroundColor: "#e02954",
                        ":hover": { backgroundColor: "#c41f48" }
                    }}
                >
                    Crear Insumo
                </Button>
            </div>
            <div>
                {loading ? (
                    <p>Cargando inventario...</p>
                ) : (
                    <table className="usuario-table">
                        <thead>
                            <tr>
                                <th>Insumo</th>
                                <th>Tipo</th>
                                <th>Caducidad</th>
                                <th>Stock Actual</th>
                                <th>Stock Min</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {insumos.map((i) => (
                                <tr key={i.id}>
                                    <td>{isBajoStock(i) ? "⚠️" : ""} {i.nombre}</td>
                                    <td>{i.tipo.nombre}</td>
                                    <td>{dayjs(i.fechaCaducidad).format("DD/MM/YYYY")}</td>
                                    <td>{i.stockActual}  {i.unidadMedida}</td>
                                    <td>{i.stockMinimo}  {i.unidadMedida}</td>
                                    <td>
                                        <IconButton onClick={() => handleOpen(i)}>
                                            <Edit />
                                        </IconButton>
                                        <IconButton onClick={() => handleDelete(i.id)}>
                                            <Delete sx={{ color: '#e02954' }} />
                                        </IconButton>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
                <PinkPagination
                    page={page}
                    count={totalPages}
                    onChange={(newPage) => {
                        setPage(newPage);
                    }}
                />
            </div>
            <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
                <DialogTitle>
                    {editingInsumo ? "Editar Insumo" : "Crear Insumo"}
                </DialogTitle>

                <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <TextField label="Nombre" value={form.nombre}
                        onChange={(e) => setForm({ ...form, nombre: e.target.value })} />

                    <TextField
                        select
                        fullWidth
                        label="Tipo de insumo"
                        value={form.tipo.id}
                        onChange={(e) =>
                            setForm({ ...form, tipo: { id: e.target.value, nombre: tiposInsumo.find(t => t.id === e.target.value)?.nombre || '' } })
                        }
                    >
                        {tiposInsumo.map((tipo) => (
                            <MenuItem key={tipo.id} value={tipo.id}>
                                {tipo.nombre}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        select
                        label="Unidad de medida"
                        value={form.unidadMedida}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                unidadMedida: e.target.value as UnidadMedida,
                            })
                        }
                        fullWidth
                    >
                        {Object.values(UNIDADES_MEDIDA).map((unidad) => (
                            <MenuItem key={unidad} value={unidad}>
                                {unidad}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        type="date"
                        label="Caducidad"
                        InputLabelProps={{ shrink: true }}
                        value={form.fechaCaducidad
                            ? dayjs(form.fechaCaducidad).format("YYYY-MM-DD")
                            : ""}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                fechaCaducidad: dayjs(e.target.value)
                                    .startOf("day")
                                    .toISOString(),
                            })
                        }
                    />

                    <TextField
                        type="number"
                        label="Stock mínimo"
                        inputProps={{ min: 0 }}
                        value={form.stockMinimo}
                        slotProps={{
                            input: {
                                endAdornment: <InputAdornment position="end">{form.unidadMedida}</InputAdornment>,
                            },
                        }}
                        onChange={(e) => {
                            const value = e.target.value;
                            setForm({
                                ...form,
                                stockMinimo: value === "" ? "" : Number(value),
                            });
                        }}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancelar</Button>
                    <Button variant="contained" onClick={handleSave} sx={{ backgroundColor: "#e02954" }}>
                        Guardar
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    );
};
