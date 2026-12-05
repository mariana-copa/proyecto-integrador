import app from "./app";

const puerto = Number(process.env.PORT ?? 3000);

app.listen(puerto, () => {
  console.log(`Servidor iniciado en puerto ${puerto}`);
});
