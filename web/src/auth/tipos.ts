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
