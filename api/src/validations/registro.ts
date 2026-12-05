import type { DatosInicioSesion, DatosUsuario } from "../auth/usuario";

export function esDatosUsuario(valor: unknown): valor is DatosUsuario {
  if (typeof valor !== "object" || valor === null) {
    return false;
  }

  const datos = valor as Record<string, unknown>;
  return (
    typeof datos.nombre === "string" &&
    typeof datos.email === "string" &&
    typeof datos.contrasena === "string" &&
    typeof datos.rol === "string"
  );
}

export function esDatosInicioSesion(valor: unknown): valor is DatosInicioSesion {
  if (typeof valor !== "object" || valor === null) {
    return false;
  }

  const datos = valor as Record<string, unknown>;
  return typeof datos.email === "string" && typeof datos.contrasena === "string";
}
