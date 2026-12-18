import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1413", porta: 14130 });
});

test("GET /api/demo returns the catalog, nearest first", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.stats.total, 19);
  assert.equal(d.planets[0].name, "Proxima Centauri b");
});

test("POST /api/catalog filters worlds", async () => {
  const r = await fetch(`${baseUrl}/api/catalog`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ method: "transit", habitableOnly: true }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.ok(d.planets.length > 0);
  assert.ok(d.planets.every((p: { method: string; habitableZone: boolean }) =>
    p.method === "transit" && p.habitableZone));
});

test("POST /api/catalog rejects invalid JSON and invalid filters", async () => {
  const bad = await fetch(`${baseUrl}/api/catalog`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/catalog`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ method: "astrometry" }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1413"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
