import type { Request, Response } from "express";
import { iniciarSesion } from "../auth/usuario";
import { registrarUsuarioEnMemoria } from "../services/usuarios";
import { usuariosRegistrados } from "../services/usuarios";
import { esDatosInicioSesion, esDatosUsuario } from "../validations/registro";

export function registrar(req: Request, res: Response): void {
  if (!esDatosUsuario(req.body)) {
    res.status(400).json({ mensaje: "Datos inválidos" });
    return;
  }

  try {
    const usuario = registrarUsuarioEnMemoria(req.body);
    res.status(201).json(usuario);
  } catch (error: unknown) {
    const mensaje = error instanceof Error ? error.message : "Error al registrar usuario";
    res.status(400).json({ mensaje });
  }
}

export function iniciarSesionController(req: Request, res: Response): void {
  if (!esDatosInicioSesion(req.body)) {
    res.status(400).json({ mensaje: "Datos inválidos" });
    return;
  }

  try {
    const usuario = iniciarSesion(usuariosRegistrados, req.body);
    res.status(200).json(usuario);
  } catch (error: unknown) {
    const mensaje = error instanceof Error ? error.message : "Error al iniciar sesión";
    res.status(400).json({ mensaje });
  }
}
