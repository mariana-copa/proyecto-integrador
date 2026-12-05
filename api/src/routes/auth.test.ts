import type { Server } from "node:http";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import app from "../app";

describe("POST /auth/registro", () => {
  let servidor: Server;
  let url: string;

  beforeAll(async () => {
    servidor = app.listen(0);
    await new Promise<void>((resolver) => servidor.once("listening", resolver));
    const direccion = servidor.address();
    if (!direccion || typeof direccion === "string") {
      throw new Error("No se pudo iniciar el servidor de prueba");
    }
    url = `http://127.0.0.1:${direccion.port}`;
  });

  afterAll(async () => {
    await new Promise<void>((resolver, rechazar) => {
      servidor.close((error) => (error ? rechazar(error) : resolver()));
    });
  });

  it("devuelve 201 y el usuario creado con datos correctos", async () => {
    const respuesta = await fetch(`${url}/auth/registro`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nombre: "Cooperativa Andina",
        email: "registro-andina@example.com",
        contrasena: "clave123",
        rol: "cooperativa",
      }),
    });

    expect(respuesta.status).toBe(201);
    await expect(respuesta.json()).resolves.toMatchObject({
      id: expect.any(String),
      nombre: "Cooperativa Andina",
      email: "registro-andina@example.com",
      contrasena: "clave123",
      rol: "cooperativa",
    });
  });

  it("devuelve 400 y el mensaje de registrarUsuario si el email no contiene @", async () => {
    const respuesta = await fetch(`${url}/auth/registro`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nombre: "Ana",
        email: "ana.example.com",
        contrasena: "clave123",
        rol: "comprador",
      }),
    });

    expect(respuesta.status).toBe(400);
    await expect(respuesta.json()).resolves.toEqual({ mensaje: "Email inválido" });
  });

  it("POST /auth/login devuelve 200 con las credenciales correctas", async () => {
    const registro = await fetch(`${url}/auth/registro`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nombre: "Compradora Login",
        email: "login-correcto@example.com",
        contrasena: "claveLogin",
        rol: "comprador",
      }),
    });
    expect(registro.status).toBe(201);

    const respuesta = await fetch(`${url}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "login-correcto@example.com",
        contrasena: "claveLogin",
      }),
    });

    expect(respuesta.status).toBe(200);
    await expect(respuesta.json()).resolves.toMatchObject({
      email: "login-correcto@example.com",
      contrasena: "claveLogin",
      rol: "comprador",
    });
  });

  it("POST /auth/login devuelve Usuario no encontrado si el email no existe", async () => {
    const respuesta = await fetch(`${url}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "desconocido@example.com",
        contrasena: "claveLogin",
      }),
    });

    expect(respuesta.status).toBe(400);
    await expect(respuesta.json()).resolves.toEqual({ mensaje: "Usuario no encontrado" });
  });

  it("POST /auth/login devuelve Contraseña incorrecta si no coincide", async () => {
    const respuesta = await fetch(`${url}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "login-correcto@example.com",
        contrasena: "claveIncorrecta",
      }),
    });

    expect(respuesta.status).toBe(400);
    await expect(respuesta.json()).resolves.toEqual({ mensaje: "Contraseña incorrecta" });
  });
});
