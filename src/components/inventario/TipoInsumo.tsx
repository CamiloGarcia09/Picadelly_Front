import { Add, Delete, Edit } from "@mui/icons-material";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import type { Tipo } from "../../interfaces/inventarioInterface";
import { createTipoInsumos, deleteTipoInsumos, listTipoInsumos, updateTipoInsumos } from "../../services/inventario/inventario";

export const TipoInsumo: React.FC = () => {
    const [tiposInsumo, setTiposInsumo] = useState<Tipo[]>([]);
    const [loading, setLoading] = useState(true);

    const [open, setOpen] = useState(false);
    const [nombre, setNombre] = useState("");
    const [editingTipoInsumo, setEditingTipoInsumo] = useState<Tipo | null>(null);


    const [form, setForm] = useState<Tipo>({
        id: "",
        nombre: ""
    });

    const loadTiposInsumo = async () => {
        try {
            setLoading(true);
            const response = await listTipoInsumos();
            if (response?.data) {
                setTiposInsumo(response.data);
            }
        } catch (e) {
            console.error("Error cargando tipos de insumo", e);
        }
        setLoading(false);
    };

    const handleDelete = async (id: string) => {
        try {
            await deleteTipoInsumos(id);
            await loadTiposInsumo();
        } catch (e) {
            console.error("Error eliminando insumo", e);
        }
    }
    const handleOpen = (tipo?: Tipo) => {
        if (tipo) {
            setEditingTipoInsumo(tipo);
            setForm({
                nombre: tipo.nombre,
                id: tipo.id
            });
        } else {
            setEditingTipoInsumo(null);
            setForm({
                nombre: "",
                id: ""
            });
        }
        setOpen(true);
    };

    const handleSave = async () => {
        try {
            if (editingTipoInsumo) {
                await updateTipoInsumos(editingTipoInsumo.id, form);
            } else {
                await createTipoInsumos(form);
            }
            await loadTiposInsumo();
            setOpen(false);
        } catch (e) {
            console.error("Error guardando tipo de insumo", e);
        }
    };


    useEffect(() => {
        loadTiposInsumo();
    }, []);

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
                    Tipo Insumo
                </Button>
            </div>

            {loading ? (
                <p>Cargando insumos...</p>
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
                            <th style={{ textAlign: "left", padding: "12px" }}>
                                Tipo
                            </th>
                            <th
                                style={{
                                    textAlign: "right",
                                    padding: "12px",
                                    whiteSpace: "nowrap"
                                }}
                            >
                                Acciones
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {tiposInsumo.map((i) => (
                            <tr key={i.id}>
                                <td style={{ padding: "12px" }}>
                                    {i.nombre}
                                </td>
                                <td
                                    style={{
                                        padding: "12px",
                                        textAlign: "right",
                                        whiteSpace: "nowrap"
                                    }}
                                >
                                    <IconButton onClick={() => handleOpen(i)}>
                                        <Edit />
                                    </IconButton>
                                    <IconButton onClick={() => handleDelete(i.id)}>
                                        <Delete sx={{ color: "#e02954" }} />
                                    </IconButton>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                fullWidth
                maxWidth="xs"
            >
                <DialogTitle>Crear Tipo de Insumo</DialogTitle>

                <DialogContent
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                        mt: 1,
                    }}
                >
                    <TextField
                        label="Nombre del tipo"
                        value={form.nombre}
                        onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                        autoFocus
                        fullWidth
                    />
                </DialogContent>

                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancelar</Button>
                    <Button
                        variant="contained"
                        sx={{ backgroundColor: "#e02954" }}
                        onClick={() => handleSave()}
                    >
                        Guardar
                    </Button>
                </DialogActions>
            </Dialog>

        </div>
    );
};
