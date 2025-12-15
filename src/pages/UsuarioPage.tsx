import React, { useEffect, useState } from "react";
import {
    Card,
    CardContent,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    IconButton,
    MenuItem,
    Switch,
} from "@mui/material";
import { Add, Edit, Delete } from "@mui/icons-material";
import { Rol, type User } from "../interfaces";
import { listUsers, registerUser, updateUser } from "../services/usuario/usuarioServices";

export default function UsuarioPage() {
    const [open, setOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    const [form, setForm] = useState<any>({
        documento: "",
        nombre: "",
        email: "",
        password: "",
        rol: "",
        estado: true,
    });

    const loadUsers = async () => {
        setLoading(true);
        try {
            const { data } = await listUsers();
            if (data) {
                setUsers(data);
            }
        } catch (e) {
            console.error("Error cargando usuarios", e);
        }
        setLoading(false);
    };

    useEffect(() => {
        loadUsers();
    }, []);

    const handleOpen = (user?: User) => {
        if (user) {
            setEditingUser(user);
            setForm({
                documento: user.documento,
                nombre: user.nombre,
                email: user.email,
                rol: user.rol,
                estado: user.estado,
                password: "",
            });
        } else {
            setEditingUser(null);
            setForm({
                documento: "",
                nombre: "",
                email: "",
                password: "",
                rol: "",
                estado: true,
            });
        }

        setOpen(true);
    };

    const handleSave = async () => {
        try {
            if (editingUser) {
                await updateUser(editingUser.id, {
                    nombre: form.nombre,
                    email: form.email,
                    rol: form.rol,
                    estado: form.estado,
                });
            } else {
                await registerUser({
                    documento: form.documento,
                    nombre: form.nombre,
                    email: form.email,
                    password: form.password,
                    rol: form.rol,
                });
            }

            await loadUsers();
            setOpen(false);

        } catch (e) {
            console.error("Error guardando usuario", e);
        }
    };
    const handleToggleEstado = async (user: User) => {
        try {
            await updateUser(user.id, {
                nombre: user.nombre,
                email: user.email,
                rol: user.rol,
                estado: !user.estado, // cambiar el estado
            });

            await loadUsers();
        } catch (e) {
            console.error("Error cambiando estado", e);
        }
    };


    return (
        <div className="usuario-page">
            <div className="usuario-header">
                <h1>Gestión de Usuarios</h1>

                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => handleOpen()}
                    sx={{ backgroundColor: "#e02954", ":hover": { backgroundColor: "#c41f48" } }}
                >
                    Crear usuario
                </Button>
            </div>


            {loading ? (
                <p>Cargando usuarios...</p>
            ) : (
                <table className="usuario-table">
                    <thead>
                        <tr>
                            <th>Estado</th>
                            <th>Documento</th>
                            <th>Nombre</th>
                            <th>Email</th>
                            <th>Rol</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id}>
                                <td className="state-cell">
                                    <span
                                        className={`state-dot ${user.estado ? "dot-activo" : "dot-inactivo"}`}
                                    />
                                </td>
                                <td>{user.documento}</td>
                                <td>{user.nombre}</td>
                                <td>{user.email}</td>
                                <td>
                                    <span
                                        className={`role-badge ${user.rol === "ADMIN" ? "role-admin" : "role-empleado"
                                            }`}
                                    >
                                        {user.rol}
                                    </span>
                                </td>


                                <td className="usuario-actions">
                                    <IconButton onClick={() => handleOpen(user)}>
                                        <Edit />
                                    </IconButton>
                                    <Switch
                                        checked={user.estado}
                                        onChange={() => handleToggleEstado(user)}
                                        sx={{
                                            "& .MuiSwitch-switchBase.Mui-checked": {
                                                color: "#2ecc71",
                                            },
                                            "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                                                backgroundColor: "#2ecc71",
                                            },
                                            "& .MuiSwitch-switchBase:not(.Mui-checked)": {
                                                color: "#e02954",
                                            },
                                            "& .MuiSwitch-switchBase:not(.Mui-checked) + .MuiSwitch-track": {
                                                backgroundColor: "#e02954",
                                            },
                                        }}
                                        size="small"
                                    />

                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
                <DialogTitle>
                    {editingUser ? "Editar Usuario" : "Crear Usuario"}
                </DialogTitle>

                <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>

                    {!editingUser && (
                        <TextField
                            label="Documento"
                            value={form.documento}
                            onChange={(e) => setForm({ ...form, documento: e.target.value })}
                            fullWidth
                        />
                    )}

                    <TextField
                        label="Nombre"
                        value={form.nombre}
                        onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                        fullWidth
                    />

                    <TextField
                        label="Email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        fullWidth
                    />
                    {!editingUser && (
                        <TextField
                            label="Contraseña"
                            type="password"
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                            fullWidth
                        />
                    )}

                    <TextField
                        select
                        label="Rol"
                        value={form.rol}
                        onChange={(e) => setForm({ ...form, rol: e.target.value })}
                        fullWidth
                    >
                        {Object.values(Rol).map((rol) => (
                            <MenuItem key={rol} value={rol}>
                                {rol}
                            </MenuItem>
                        ))}
                    </TextField>
                </DialogContent>

                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancelar</Button>

                    <Button
                        onClick={handleSave}
                        variant="contained"
                        sx={{ backgroundColor: "#e02954" }}
                    >
                        Guardar
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    );
}
