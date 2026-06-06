import { buildApp } from "./app";

const PORT = Number(process.env.PORT ?? 3000);

const app = buildApp();

app
  .listen({ port: PORT, host: "0.0.0.0" })
  .then((address) => {
    app.log.info(`Servidor de sensores rodando em ${address}`);
  })
  .catch((err) => {
    app.log.error(err);
    process.exit(1);
  });
