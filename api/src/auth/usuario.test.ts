import { describe, expect, it } from "vitest";
import { iniciarSesion, registrarUsuario } from "./usuario";

describe("registrarUsuario", () => {
  it("registra una cooperativa correctamente", () => {
    const usuario = registrarUsuario({
      nombre: "Cooperativa Andina",
      email: "andina@example.com",
      contrasena: "clave123",
      rol: "cooperativa",
    });

    expect(usuario).toEqual({
      id: expect.any(String),
      nombre: "Cooperativa Andina",
      email: "andina@example.com",
      contrasena: "clave123",
      rol: "cooperativa",
    });
    expect(usuario.id.length).toBeGreaterThan(0);
  });

  it("registra un comprador correctamente", () => {
    const usuario = registrarUsuario({
      nombre: "Ana",
      email: "ana@example.com",
      contrasena: "clave123",
      rol: "comprador",
    });

    expect(usuario).toEqual({
      id: expect.any(String),
      nombre: "Ana",
      email: "ana@example.com",
      contrasena: "clave123",
      rol: "comprador",
    });
    expect(usuario.id.length).toBeGreaterThan(0);
  });

  it("rechaza un email sin @", () => {
    expect(() =>
      registrarUsuario({
        nombre: "Ana",
        email: "ana.example.com",
        contrasena: "clave123",
        rol: "comprador",
      }),
    ).toThrow("Email inválido");
  });

  it("rechaza una contraseña de menos de 6 caracteres", () => {
    expect(() =>
      registrarUsuario({
        nombre: "Ana",
        email: "ana@example.com",
        contrasena: "12345",
        rol: "comprador",
      }),
    ).toThrow("Contraseña inválida");
  });

  it("rechaza un rol inválido", () => {
    expect(() =>
      registrarUsuario({
        nombre: "Ana",
        email: "ana@example.com",
        contrasena: "clave123",
        rol: "administrador" as "comprador",
      }),
    ).toThrow("Rol inválido");
  });
});

describe("iniciarSesion", () => {
  it("inicia sesión con un usuario registrado", () => {
    const usuario = registrarUsuario({
      nombre: "Ana",
      email: "ana@example.com",
      contrasena: "clave123",
      rol: "comprador",
    });

    expect(
      iniciarSesion([usuario], {
        email: "ana@example.com",
        contrasena: "clave123",
      }),
    ).toBe(usuario);
  });

  it("lanza Usuario no encontrado si el email no existe", () => {
    expect(() =>
      iniciarSesion([], {
        email: "inexistente@example.com",
        contrasena: "clave123",
      }),
    ).toThrow("Usuario no encontrado");
  });

  it("lanza Contraseña incorrecta si la contraseña no coincide", () => {
    const usuario = registrarUsuario({
      nombre: "Ana",
      email: "ana@example.com",
      contrasena: "clave123",
      rol: "comprador",
    });

    expect(() =>
      iniciarSesion([usuario], {
        email: "ana@example.com",
        contrasena: "otraClave",
      }),
    ).toThrow("Contraseña incorrecta");
  });

  it("permite iniciar sesión a una cooperativa y un comprador con sus propios datos", () => {
    const cooperativa = registrarUsuario({
      nombre: "Cooperativa Andina",
      email: "andina@example.com",
      contrasena: "claveAndina",
      rol: "cooperativa",
    });
    const comprador = registrarUsuario({
      nombre: "Ana",
      email: "ana@example.com",
      contrasena: "claveAna",
      rol: "comprador",
    });

    expect(
      iniciarSesion([cooperativa, comprador], {
        email: "andina@example.com",
        contrasena: "claveAndina",
      }),
    ).toBe(cooperativa);
    expect(
      iniciarSesion([cooperativa, comprador], {
        email: "ana@example.com",
        contrasena: "claveAna",
      }),
    ).toBe(comprador);
  });
});
