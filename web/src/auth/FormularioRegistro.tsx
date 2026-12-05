import { useState, type FormEvent } from "react";
import type { DatosUsuario, Usuario } from "./tipos";
import "./registro.css";


type RespuestaError = {
  mensaje: string;
};

export default function FormularioRegistro() {
  const [datos, setDatos] = useState<DatosUsuario>({
    nombre: "",
    email: "",
    contrasena: "",
    rol: "cooperativa",
  });
  const [mensaje, setMensaje] = useState("");
  const [nombreRegistrado, setNombreRegistrado] = useState("");

  function actualizarCampo(campo: keyof DatosUsuario, valor: string): void {
    setDatos((datosActuales) => ({
      ...datosActuales,
      [campo]: valor,
    }));
  }

  async function enviarFormulario(evento: FormEvent<HTMLFormElement>): Promise<void> {
    evento.preventDefault();
    setMensaje("");
    setNombreRegistrado("");

    try {
      const respuesta = await fetch("/auth/registro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });

      if (respuesta.status === 201) {
        const usuario: Usuario = await respuesta.json();
        setNombreRegistrado(usuario.nombre);
        return;
      }

      if (respuesta.status === 400) {
        const error: RespuestaError = await respuesta.json();
        setMensaje(error.mensaje);
        return;
      }

      setMensaje("No se pudo completar el registro. Intentá nuevamente.");
    } catch {
      setMensaje("No se pudo conectar con el servidor. Intentá nuevamente.");
    }
  }

  return (
    <main>
      <h1>Sumate a Feria Andina</h1>
      <p>Registrate como cooperativa o como comprador.</p>

      <form onSubmit={enviarFormulario}>
        <label htmlFor="nombre">Nombre</label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          autoComplete="name"
          value={datos.nombre}
          onChange={(evento) => actualizarCampo("nombre", evento.target.value)}
          required
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={datos.email}
          onChange={(evento) => actualizarCampo("email", evento.target.value)}
          required
        />

        <label htmlFor="contrasena">Contraseña</label>
        <input
          id="contrasena"
          name="contrasena"
          type="password"
          autoComplete="new-password"
          value={datos.contrasena}
          onChange={(evento) => actualizarCampo("contrasena", evento.target.value)}
          required
        />

        <label htmlFor="rol">Quiero registrarme como</label>
        <select
          id="rol"
          name="rol"
          value={datos.rol}
          onChange={(evento) => actualizarCampo("rol", evento.target.value)}
        >
          <option value="cooperativa">Cooperativa</option>
          <option value="comprador">Comprador</option>
        </select>

        <button type="submit">Crear cuenta</button>
      </form>

      {nombreRegistrado && (
        <p role="status">¡Listo, ya estás registrada! {nombreRegistrado}</p>
      )}
      {mensaje && <p role="alert">{mensaje}</p>}
    </main>
  );
}
