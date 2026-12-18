import { test } from "node:test";
import assert from "node:assert/strict";
import { catalog, classify, earthScore, explore, demo, CatalogError } from "../src/catalogo.ts";

test("catalog has 19 worlds, all with trilingual summaries", () => {
  const ps = catalog();
  assert.equal(ps.length, 19);
  for (const p of ps) {
    assert.ok(p.summary.en && p.summary.pt && p.summary.es, p.name);
    assert.ok(p.distanceLy > 0, p.name);
  }
  assert.equal(ps[0].name, "51 Pegasi b");
});

test("classify by radius, then by mass", () => {
  const by = Object.fromEntries(catalog().map((p) => [p.name, p.planetClass]));
  assert.equal(by["HD 209458 b"], "gas-giant");
  assert.equal(by["GJ 1214 b"], "mini-neptune");
  assert.equal(by["LHS 1140 b"], "super-earth");
  assert.equal(by["TRAPPIST-1e"], "earth-like");
  assert.equal(by["51 Pegasi b"], "gas-giant"); // mass-only
  assert.equal(by["Proxima Centauri b"], "earth-like"); // mass-only
});

test("earthScore is a bounded toy index, null without temperature", () => {
  const ps = catalog();
  for (const p of ps) {
    if (p.earthScore !== null) assert.ok(p.earthScore >= 0 && p.earthScore <= 100, p.name);
  }
  const ogle = ps.find((p) => p.name.startsWith("OGLE"))!;
  assert.equal(ogle.earthScore, null);
  const trappist = ps.find((p) => p.name === "TRAPPIST-1e")!;
  const lava = ps.find((p) => p.name === "55 Cancri e")!;
  assert.ok(trappist.earthScore! > lava.earthScore!);
  assert.equal(earthScore({ ...trappist, eqTempK: null }), null);
});

test("filters: method, habitable, query, distance, years", () => {
  assert.ok(explore({ method: "transit" }).planets.every((p) => p.method === "transit"));
  const hz = explore({ habitableOnly: true });
  assert.ok(hz.planets.every((p) => p.habitableZone));
  assert.equal(hz.stats.total, hz.stats.habitable);
  assert.equal(explore({ query: "trappist" }).stats.total, 3);
  assert.ok(explore({ maxDistanceLy: 15 }).planets.every((p) => p.distanceLy <= 15));
  const yrs = explore({ fromYear: 2017, toYear: 2017 });
  assert.ok(yrs.planets.every((p) => p.year === 2017) && yrs.stats.total >= 5);
  assert.equal(explore({ query: "no-such-world" }).stats.total, 0);
});

test("sorts: distance default, year, period, score", () => {
  const d = explore({});
  assert.equal(d.planets[0].name, "Proxima Centauri b");
  const y = explore({ sort: "year" });
  assert.equal(y.planets[0].year, 1995);
  const per = explore({ sort: "period" });
  assert.equal(per.planets[0].name, "55 Cancri e");
  assert.equal(per.planets[per.planets.length - 1].periodDays, null);
  const sc = explore({ sort: "score" });
  assert.ok((sc.planets[0].earthScore ?? 0) >= (sc.planets[1].earthScore ?? 0));
});

test("validation errors", () => {
  assert.throws(() => explore({ method: "astrometry" }), CatalogError);
  assert.throws(() => explore({ sort: "mass" }), CatalogError);
  assert.throws(() => explore({ maxDistanceLy: -1 }), CatalogError);
  assert.throws(() => explore({ fromYear: 2020, toYear: 1990 }), CatalogError);
});

test("demo stats", () => {
  const s = demo().stats;
  assert.equal(s.total, 19);
  assert.equal(s.methods, 4);
  assert.equal(s.nearestName, "Proxima Centauri b");
  assert.equal(s.nearestLy, 4.24);
  assert.equal(Object.values(s.byMethod).reduce((a, b) => a + b, 0), 19);
  assert.ok(s.habitable >= 10);
  assert.ok(s.medianPeriodDays !== null && s.medianPeriodDays > 0);
});
