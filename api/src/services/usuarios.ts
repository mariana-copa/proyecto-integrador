import { registrarUsuario, type DatosUsuario, type Usuario } from "../auth/usuario";

export const usuariosRegistrados: Usuario[] = [];

export function registrarUsuarioEnMemoria(datos: DatosUsuario): Usuario {
  const usuario = registrarUsuario(datos);
  usuariosRegistrados.push(usuario);
  return usuario;
}
