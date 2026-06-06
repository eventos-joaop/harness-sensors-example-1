import { after, before, describe, test } from "node:test";
import assert from "node:assert/strict";
import { buildApp } from "../app";

describe("GET /health", () => {
  const app = buildApp();

  before(() => app.ready());
  after(() => app.close());

  test("retorna status ok", async () => {
    const res = await app.inject({ method: "GET", url: "/health" });
    assert.equal(res.statusCode, 200);
    assert.deepEqual(res.json(), { status: "ok" });
  });
});

describe("Sensors", () => {
  const app = buildApp();

  before(() => app.ready());
  after(() => app.close());

  test("GET /sensors retorna lista vazia inicialmente", async () => {
    const res = await app.inject({ method: "GET", url: "/sensors" });
    assert.equal(res.statusCode, 200);
    assert.deepEqual(res.json(), []);
  });

  test("POST /sensors cria um sensor e retorna 201", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/sensors",
      payload: {
        name: "Sensor Sala",
        type: "temperature",
        unit: "°C",
        location: "Sala A",
      },
    });
    assert.equal(res.statusCode, 201);
    const body = res.json();
    assert.equal(body.name, "Sensor Sala");
    assert.equal(body.type, "temperature");
    assert.ok(body.id);
  });

  test("POST /sensors rejeita body invalido com 400", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/sensors",
      payload: { name: "Sem tipo" },
    });
    assert.equal(res.statusCode, 400);
  });

  test("GET /sensors/:id retorna o sensor criado", async () => {
    const created = await app.inject({
      method: "POST",
      url: "/sensors",
      payload: {
        name: "Sensor Umidade",
        type: "humidity",
        unit: "%",
        location: "Lab",
      },
    });
    const sensor = created.json();

    const res = await app.inject({
      method: "GET",
      url: `/sensors/${sensor.id}`,
    });
    assert.equal(res.statusCode, 200);
    assert.equal(res.json().id, sensor.id);
  });

  test("GET /sensors/:id retorna 404 para id inexistente", async () => {
    const res = await app.inject({ method: "GET", url: "/sensors/nao-existe" });
    assert.equal(res.statusCode, 404);
  });
});

describe("Readings", () => {
  const app = buildApp();

  before(() => app.ready());
  after(() => app.close());

  test("POST /sensors/:id/readings cria uma leitura", async () => {
    const created = await app.inject({
      method: "POST",
      url: "/sensors",
      payload: {
        name: "Sensor Temp",
        type: "temperature",
        unit: "°C",
        location: "Externo",
      },
    });
    const sensor = created.json();

    const res = await app.inject({
      method: "POST",
      url: `/sensors/${sensor.id}/readings`,
      payload: { value: 23.5 },
    });
    assert.equal(res.statusCode, 201);
    const reading = res.json();
    assert.equal(reading.sensorId, sensor.id);
    assert.equal(reading.value, 23.5);
    assert.ok(reading.recordedAt);
  });

  test("GET /sensors/:id/readings retorna leituras do sensor", async () => {
    const created = await app.inject({
      method: "POST",
      url: "/sensors",
      payload: {
        name: "Sensor Hum",
        type: "humidity",
        unit: "%",
        location: "Interno",
      },
    });
    const sensor = created.json();

    await app.inject({
      method: "POST",
      url: `/sensors/${sensor.id}/readings`,
      payload: { value: 60 },
    });

    const res = await app.inject({
      method: "GET",
      url: `/sensors/${sensor.id}/readings`,
    });
    assert.equal(res.statusCode, 200);
    const readings = res.json();
    assert.equal(readings.length, 1);
    assert.equal(readings[0].value, 60);
  });

  test("POST /sensors/:id/readings retorna 404 para sensor inexistente", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/sensors/nao-existe/readings",
      payload: { value: 10 },
    });
    assert.equal(res.statusCode, 404);
  });
});
