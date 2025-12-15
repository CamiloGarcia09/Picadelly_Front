export interface User {
  documento: string;
  email: string;
  estado: boolean;
  id: string;
  nombre: string;
  rol: keyof typeof Rol;
}

export const Rol = Object.freeze({
  ADMIN: 'ADMIN',
  EMPLEADO: 'EMPLEADO',
});

export interface LoginRQ {
  username: string;
  password: string;
}

export interface LoginRS {
  token: string;
}

export interface RegisterRQ {
  nombre: string;
  documento: string;
  email: string;
  password: string;
  rol: keyof typeof Rol;
}


export interface UpdatedRQ {
  token: string;
}
