import { randomUUID } from "node:crypto";
import { Reading, Sensor, SensorType } from "./types";

// Armazenamento em memoria (apenas para exemplo).
const sensors = new Map<string, Sensor>();
const readings: Reading[] = [];

export function listSensors(): Sensor[] {
  return [...sensors.values()];
}

export function getSensor(id: string): Sensor | undefined {
  return sensors.get(id);
}

export function createSensor(input: {
  name: string;
  type: SensorType;
  unit: string;
  location: string;
}): Sensor {
  const sensor: Sensor = { id: randomUUID(), ...input };
  sensors.set(sensor.id, sensor);
  return sensor;
}

export function addReading(sensorId: string, value: number): Reading {
  const reading: Reading = {
    id: randomUUID(),
    sensorId,
    value,
    recordedAt: new Date().toISOString(),
  };
  readings.push(reading);
  return reading;
}

export function listReadings(sensorId: string): Reading[] {
  return readings.filter((r) => r.sensorId === sensorId);
}
