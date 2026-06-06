import { FastifyInstance } from "fastify";
import {
  addReading,
  createSensor,
  getSensor,
  listReadings,
  listSensors,
} from "../store";
import { SensorType } from "../types";

// Schemas de validacao do proprio Fastify (JSON Schema).
const createSensorSchema = {
  body: {
    type: "object",
    required: ["name", "type", "unit", "location"],
    properties: {
      name: { type: "string", minLength: 1 },
      type: { type: "string", enum: ["temperature", "humidity"] },
      unit: { type: "string", minLength: 1 },
      location: { type: "string", minLength: 1 },
    },
  },
};

const createReadingSchema = {
  body: {
    type: "object",
    required: ["value"],
    properties: {
      value: { type: "number" },
    },
  },
};

export async function sensorRoutes(app: FastifyInstance): Promise<void> {
  app.get("/sensors", async () => listSensors());

  app.get<{ Params: { id: string } }>("/sensors/:id", async (req, reply) => {
    const sensor = getSensor(req.params.id);
    if (!sensor) {
      return reply.code(404).send({ error: "Sensor nao encontrado." });
    }
    return sensor;
  });

  app.post<{
    Body: { name: string; type: SensorType; unit: string; location: string };
  }>("/sensors", { schema: createSensorSchema }, async (req, reply) => {
    const sensor = createSensor(req.body);
    return reply.code(201).send(sensor);
  });

  app.post<{ Params: { id: string }; Body: { value: number } }>(
    "/sensors/:id/readings",
    { schema: createReadingSchema },
    async (req, reply) => {
      const sensor = getSensor(req.params.id);
      if (!sensor) {
        return reply.code(404).send({ error: "Sensor nao encontrado." });
      }
      const reading = addReading(sensor.id, req.body.value);
      return reply.code(201).send(reading);
    },
  );

  app.get<{ Params: { id: string } }>(
    "/sensors/:id/readings",
    async (req, reply) => {
      const sensor = getSensor(req.params.id);
      if (!sensor) {
        return reply.code(404).send({ error: "Sensor nao encontrado." });
      }
      return listReadings(sensor.id);
    },
  );
}
