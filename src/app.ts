import Fastify, { FastifyInstance } from "fastify";
import { sensorRoutes } from "./routes/sensors";

export function buildApp(): FastifyInstance {
  const app = Fastify({ logger: true });

  app.get("/health", async () => ({ status: "ok" }));

  app.register(sensorRoutes);

  return app;
}
