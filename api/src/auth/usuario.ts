import { randomUUID } from "node:crypto";

export type Usuario = {
  id: string;
  nombre: string;
  email: string;
  contrasena: string;
  rol: "cooperativa" | "comprador";
};

export type DatosUsuario = {
  nombre: string;
  email: string;
  contrasena: string;
  rol: "cooperativa" | "comprador";
};

export type DatosInicioSesion = {
  email: string;
  contrasena: string;
};

export function registrarUsuario(datos: DatosUsuario): Usuario {
  if (datos.nombre.trim().length === 0) {
    throw new Error("Nombre inválido");
  }

  if (!datos.email.includes("@")) {
    throw new Error("Email inválido");
  }

  if (datos.contrasena.length < 6) {
    throw new Error("Contraseña inválida");
  }

  if (datos.rol !== "cooperativa" && datos.rol !== "comprador") {
    throw new Error("Rol inválido");
  }

  return {
    id: randomUUID(),
    nombre: datos.nombre,
    email: datos.email,
    contrasena: datos.contrasena,
    rol: datos.rol,
  };
}

export function iniciarSesion(
  usuarios: Usuario[],
  datos: DatosInicioSesion,
): Usuario {
  const usuario = usuarios.find((usuarioRegistrado) => usuarioRegistrado.email === datos.email);

  if (!usuario) {
    throw new Error("Usuario no encontrado");
  }

  if (usuario.contrasena !== datos.contrasena) {
    throw new Error("Contraseña incorrecta");
  }

  return usuario;
}
