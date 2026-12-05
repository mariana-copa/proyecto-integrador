import { useState, type FormEvent } from "react";
import type { Usuario } from "./tipos";

type DatosLogin = {
  email: string;
  contrasena: string;
};

type RespuestaError = {
  mensaje: string;
};

export default function FormularioLogin() {
  const [datos, setDatos] = useState<DatosLogin>({ email: "", contrasena: "" });
  const [mensaje, setMensaje] = useState("");
  const [usuario, setUsuario] = useState<Usuario | null>(null);

  function actualizarCampo(campo: keyof DatosLogin, valor: string): void {
    setDatos((datosActuales) => ({
      ...datosActuales,
      [campo]: valor,
    }));
  }

  async function enviarFormulario(evento: FormEvent<HTMLFormElement>): Promise<void> {
    evento.preventDefault();
    setMensaje("");
    setUsuario(null);

    try {
      const respuesta = await fetch("/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });

      if (respuesta.status === 200) {
        setUsuario(await respuesta.json() as Usuario);
        return;
      }

      if (respuesta.status === 400) {
        const error: RespuestaError = await respuesta.json();
        setMensaje(error.mensaje);
        return;
      }

      setMensaje("No se pudo iniciar sesión. Intentá nuevamente.");
    } catch {
      setMensaje("No se pudo conectar con el servidor. Intentá nuevamente.");
    }
  }

  return (
    <section>
      <h2>Iniciar sesión</h2>
      <form onSubmit={enviarFormulario}>
        <label htmlFor="login-email">Email</label>
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          value={datos.email}
          onChange={(evento) => actualizarCampo("email", evento.target.value)}
          required
        />

        <label htmlFor="login-contrasena">Contraseña</label>
        <input
          id="login-contrasena"
          name="contrasena"
          type="password"
          autoComplete="current-password"
          value={datos.contrasena}
          onChange={(evento) => actualizarCampo("contrasena", evento.target.value)}
          required
        />

        <button type="submit">Entrar</button>
      </form>

      {usuario && (
        <p role="status">
          ¡Hola, {usuario.nombre}! Rol: {usuario.rol}
        </p>
      )}
      {mensaje && <p role="alert">{mensaje}</p>}
    </section>
  );
}
