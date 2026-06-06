export type SensorType = "temperature" | "humidity";

export interface Sensor {
  id: string;
  name: string;
  type: SensorType;
  unit: string;
  location: string;
}

export interface Reading {
  id: string;
  sensorId: string;
  value: number;
  recordedAt: string;
}
