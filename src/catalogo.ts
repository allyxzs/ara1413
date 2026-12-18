// catalogo.ts — ARA 1413 Exoplanet Catalog core: curated worlds, discovery
// methods, classification, a toy Earth-likeness index, filters and stats.
// Local-first, private, zero dependencies.

export type Method = "transit" | "radial-velocity" | "imaging" | "microlensing";
export type PlanetClass = "gas-giant" | "mini-neptune" | "super-earth" | "earth-like";

export interface Planet {
  name: string; host: string; year: number; method: Method;
  distanceLy: number; massEarth: number | null; radiusEarth: number | null;
  periodDays: number | null; eqTempK: number | null; habitableZone: boolean;
  summary: { en: string; pt: string; es: string };
}

export interface EnrichedPlanet extends Planet {
  planetClass: PlanetClass;
  earthScore: number | null; // toy index 0..100, null when temperature unknown
}

export class CatalogError extends Error {}

const CATALOG: Planet[] = [
  {"name": "51 Pegasi b", "host": "51 Pegasi", "year": 1995, "method": "radial-velocity", "distanceLy": 50.9, "massEarth": 146, "radiusEarth": null, "periodDays": 4.23, "eqTempK": 1250, "habitableZone": false, "summary": {"en": "First exoplanet around a Sun-like star; a hot Jupiter.", "pt": "Primeiro exoplaneta ao redor de estrela tipo Sol; um Júpiter quente.", "es": "Primer exoplaneta alrededor de una estrella tipo Sol; un Júpiter caliente."}},
  {"name": "HD 209458 b", "host": "HD 209458", "year": 1999, "method": "transit", "distanceLy": 159, "massEarth": 220, "radiusEarth": 15.1, "periodDays": 3.52, "eqTempK": 1450, "habitableZone": false, "summary": {"en": "First transiting exoplanet; its atmosphere is evaporating.", "pt": "Primeiro exoplaneta em trânsito; sua atmosfera evapora.", "es": "Primer exoplaneta en tránsito; su atmósfera se evapora."}},
  {"name": "55 Cancri e", "host": "55 Cancri", "year": 2004, "method": "radial-velocity", "distanceLy": 41, "massEarth": 8.0, "radiusEarth": 1.95, "periodDays": 0.74, "eqTempK": 2573, "habitableZone": false, "summary": {"en": "Lava world racing around its star in 18 hours.", "pt": "Mundo de lava que orbita a estrela em 18 horas.", "es": "Mundo de lava que orbita su estrella en 18 horas."}},
  {"name": "GJ 1214 b", "host": "GJ 1214", "year": 2009, "method": "transit", "distanceLy": 48, "massEarth": 6.5, "radiusEarth": 2.68, "periodDays": 1.58, "eqTempK": 547, "habitableZone": false, "summary": {"en": "Mini-Neptune with a steamy, cloudy atmosphere.", "pt": "Mini-Netuno com atmosfera vaporosa e nublada.", "es": "Mini-Neptuno con atmósfera vaporosa y nublada."}},
  {"name": "HR 8799 e", "host": "HR 8799", "year": 2010, "method": "imaging", "distanceLy": 129, "massEarth": 2860, "radiusEarth": null, "periodDays": 15000, "eqTempK": 1150, "habitableZone": false, "summary": {"en": "Directly imaged super-Jupiter, still glowing from formation.", "pt": "Super-Júpiter fotografado direto, ainda brilhando da formação.", "es": "Super-Júpiter fotografiado directamente, aún brillando por su formación."}},
  {"name": "Kepler-16b", "host": "Kepler-16", "year": 2011, "method": "transit", "distanceLy": 245, "massEarth": 105, "radiusEarth": 8.4, "periodDays": 229, "eqTempK": 170, "habitableZone": false, "summary": {"en": "Real-life Tatooine: a planet orbiting two suns.", "pt": "Tatooine real: um planeta orbitando dois sóis.", "es": "Tatooine real: un planeta orbitando dos soles."}},
  {"name": "Kepler-22b", "host": "Kepler-22", "year": 2011, "method": "transit", "distanceLy": 635, "massEarth": null, "radiusEarth": 2.4, "periodDays": 290, "eqTempK": 262, "habitableZone": true, "summary": {"en": "First Kepler planet in a Sun-like star's habitable zone.", "pt": "Primeiro planeta do Kepler na zona habitável de estrela tipo Sol.", "es": "Primer planeta de Kepler en la zona habitable de una estrella tipo Sol."}},
  {"name": "Kepler-186f", "host": "Kepler-186", "year": 2014, "method": "transit", "distanceLy": 582, "massEarth": null, "radiusEarth": 1.17, "periodDays": 130, "eqTempK": 208, "habitableZone": true, "summary": {"en": "First Earth-size planet in another star's habitable zone.", "pt": "Primeiro planeta tamanho Terra em zona habitável alheia.", "es": "Primer planeta tamaño Tierra en zona habitable ajena."}},
  {"name": "K2-18 b", "host": "K2-18", "year": 2015, "method": "transit", "distanceLy": 124, "massEarth": 8.6, "radiusEarth": 2.61, "periodDays": 33, "eqTempK": 255, "habitableZone": true, "summary": {"en": "Sub-Neptune with water vapor seen in its atmosphere.", "pt": "Sub-Netuno com vapor de água detectado na atmosfera.", "es": "Sub-Neptuno con vapor de agua detectado en su atmósfera."}},
  {"name": "Proxima Centauri b", "host": "Proxima Centauri", "year": 2016, "method": "radial-velocity", "distanceLy": 4.24, "massEarth": 1.07, "radiusEarth": null, "periodDays": 11.19, "eqTempK": 234, "habitableZone": true, "summary": {"en": "Nearest exoplanet, in the habitable zone of our closest star.", "pt": "Exoplaneta mais próximo, na zona habitável da estrela mais perto.", "es": "Exoplaneta más cercano, en la zona habitable de la estrella más próxima."}},
  {"name": "OGLE-2016-BLG-1195Lb", "host": "OGLE-2016-BLG-1195L", "year": 2017, "method": "microlensing", "distanceLy": 13000, "massEarth": 1.0, "radiusEarth": null, "periodDays": null, "eqTempK": null, "habitableZone": true, "summary": {"en": "Earth-mass world found by gravitational microlensing.", "pt": "Mundo de massa terrestre achado por microlente gravitacional.", "es": "Mundo de masa terrestre hallado por microlente gravitacional."}},
  {"name": "TRAPPIST-1e", "host": "TRAPPIST-1", "year": 2017, "method": "transit", "distanceLy": 39.5, "massEarth": 0.69, "radiusEarth": 0.92, "periodDays": 6.1, "eqTempK": 251, "habitableZone": true, "summary": {"en": "Most Earth-like of the seven TRAPPIST-1 worlds.", "pt": "O mais parecido com a Terra dos sete mundos TRAPPIST-1.", "es": "El más parecido a la Tierra de los siete mundos TRAPPIST-1."}},
  {"name": "TRAPPIST-1f", "host": "TRAPPIST-1", "year": 2017, "method": "transit", "distanceLy": 39.5, "massEarth": 1.04, "radiusEarth": 1.05, "periodDays": 9.21, "eqTempK": 219, "habitableZone": true, "summary": {"en": "Earth-size, possibly water-rich, in the habitable zone.", "pt": "Tamanho Terra, talvez rico em água, na zona habitável.", "es": "Tamaño Tierra, quizá rico en agua, en la zona habitable."}},
  {"name": "TRAPPIST-1g", "host": "TRAPPIST-1", "year": 2017, "method": "transit", "distanceLy": 39.5, "massEarth": 1.32, "radiusEarth": 1.13, "periodDays": 12.35, "eqTempK": 199, "habitableZone": true, "summary": {"en": "Largest of the TRAPPIST-1 habitable-zone trio.", "pt": "Maior do trio da zona habitável do TRAPPIST-1.", "es": "Mayor del trío de la zona habitable de TRAPPIST-1."}},
  {"name": "Ross 128 b", "host": "Ross 128", "year": 2017, "method": "radial-velocity", "distanceLy": 11, "massEarth": 1.35, "radiusEarth": null, "periodDays": 9.87, "eqTempK": 213, "habitableZone": true, "summary": {"en": "Quiet red dwarf host makes this temperate world promising.", "pt": "Anã vermelha calma torna este mundo temperado promissor.", "es": "Enana roja tranquila hace prometedor este mundo templado."}},
  {"name": "LHS 1140 b", "host": "LHS 1140", "year": 2017, "method": "transit", "distanceLy": 49, "massEarth": 5.6, "radiusEarth": 1.73, "periodDays": 24.7, "eqTempK": 230, "habitableZone": true, "summary": {"en": "Rocky super-Earth, a prime target for atmosphere studies.", "pt": "Super-Terra rochosa, alvo principal para estudar atmosferas.", "es": "Super-Tierra rocosa, objetivo principal para estudiar atmósferas."}},
  {"name": "Teegarden's Star b", "host": "Teegarden's Star", "year": 2019, "method": "radial-velocity", "distanceLy": 12.5, "massEarth": 1.05, "radiusEarth": null, "periodDays": 4.91, "eqTempK": 264, "habitableZone": true, "summary": {"en": "One of the most Earth-like known, only 12.5 light-years away.", "pt": "Um dos mais parecidos com a Terra, a só 12,5 anos-luz.", "es": "Uno de los más parecidos a la Tierra, a solo 12,5 años luz."}},
  {"name": "TOI 700 d", "host": "TOI 700", "year": 2020, "method": "transit", "distanceLy": 101, "massEarth": null, "radiusEarth": 1.19, "periodDays": 37.4, "eqTempK": 269, "habitableZone": true, "summary": {"en": "Earth-size habitable-zone world found by TESS.", "pt": "Mundo tamanho Terra na zona habitável, achado pelo TESS.", "es": "Mundo tamaño Tierra en zona habitable, hallado por TESS."}},
  {"name": "Kepler-1649c", "host": "Kepler-1649", "year": 2020, "method": "transit", "distanceLy": 300, "massEarth": null, "radiusEarth": 1.06, "periodDays": 19.5, "eqTempK": 234, "habitableZone": true, "summary": {"en": "Near-twin of Earth in size and starlight received.", "pt": "Quase gêmeo da Terra em tamanho e luz recebida.", "es": "Casi gemelo de la Tierra en tamaño y luz recibida."}}
];

/** Classify by radius when known, else by mass. */
export function classify(p: Planet): PlanetClass {
  if (p.radiusEarth !== null) {
    if (p.radiusEarth >= 6) return "gas-giant";
    if (p.radiusEarth >= 2) return "mini-neptune";
    if (p.radiusEarth >= 1.25) return "super-earth";
    return "earth-like";
  }
  const m = p.massEarth ?? 0;
  if (m >= 50) return "gas-giant";
  if (m >= 10) return "mini-neptune";
  if (m >= 2) return "super-earth";
  return "earth-like";
}

/**
 * Toy Earth-likeness index (0..100) from size and equilibrium temperature
 * only. It is NOT a habitability verdict. Null when temperature is unknown.
 */
export function earthScore(p: Planet): number | null {
  if (p.eqTempK === null) return null;
  const size = p.radiusEarth ?? (p.massEarth !== null ? Math.cbrt(p.massEarth) : 1);
  const sizeTerm = Math.exp(-Math.pow(Math.log(size), 2) / 0.8);
  const tempTerm = Math.exp(-Math.pow((p.eqTempK - 255) / 160, 2));
  return Math.round(100 * (0.45 * sizeTerm + 0.55 * tempTerm));
}

export function enrich(p: Planet): EnrichedPlanet {
  return { ...p, planetClass: classify(p), earthScore: earthScore(p) };
}

export function catalog(): EnrichedPlanet[] {
  return CATALOG.map(enrich).sort((a, b) => a.year - b.year || a.name.localeCompare(b.name));
}

export interface Filter {
  method?: string; habitableOnly?: boolean; query?: string;
  maxDistanceLy?: number; fromYear?: number; toYear?: number; sort?: string;
}

export interface Stats {
  total: number; habitable: number; methods: number;
  nearestLy: number | null; nearestName: string | null;
  byMethod: Record<string, number>; byClass: Record<string, number>;
  medianPeriodDays: number | null;
}

export interface Result {
  referenceDate: string; planets: EnrichedPlanet[]; stats: Stats;
}

const METHODS: Method[] = ["transit", "radial-velocity", "imaging", "microlensing"];
const SORTS = ["distance", "year", "period", "score"];

export function computeStats(ps: EnrichedPlanet[]): Stats {
  const byMethod: Record<string, number> = {};
  const byClass: Record<string, number> = {};
  let habitable = 0;
  let nearest: EnrichedPlanet | null = null;
  const periods: number[] = [];
  for (const p of ps) {
    byMethod[p.method] = (byMethod[p.method] ?? 0) + 1;
    byClass[p.planetClass] = (byClass[p.planetClass] ?? 0) + 1;
    if (p.habitableZone) habitable++;
    if (!nearest || p.distanceLy < nearest.distanceLy) nearest = p;
    if (p.periodDays !== null) periods.push(p.periodDays);
  }
  periods.sort((a, b) => a - b);
  const median = periods.length
    ? (periods.length % 2
        ? periods[(periods.length - 1) / 2]
        : (periods[periods.length / 2 - 1] + periods[periods.length / 2]) / 2)
    : null;
  return {
    total: ps.length, habitable, methods: Object.keys(byMethod).length,
    nearestLy: nearest ? nearest.distanceLy : null,
    nearestName: nearest ? nearest.name : null,
    byMethod, byClass,
    medianPeriodDays: median === null ? null : Math.round(median * 100) / 100,
  };
}

/** Validate a filter and return matching worlds plus stats. */
export function explore(f: Filter = {}): Result {
  if (f.method && !METHODS.includes(f.method as Method))
    throw new CatalogError(`unknown method "${f.method}" (${METHODS.join("|")})`);
  if (f.sort && !SORTS.includes(f.sort))
    throw new CatalogError(`unknown sort "${f.sort}" (${SORTS.join("|")})`);
  if (f.maxDistanceLy !== undefined && !(f.maxDistanceLy > 0))
    throw new CatalogError("maxDistanceLy must be positive");
  if (f.fromYear !== undefined && f.toYear !== undefined && f.fromYear > f.toYear)
    throw new CatalogError(`fromYear ${f.fromYear} is after toYear ${f.toYear}`);
  const q = (f.query ?? "").trim().toLowerCase();
  let out = catalog().filter((p) =>
    (!f.method || p.method === f.method) &&
    (!f.habitableOnly || p.habitableZone) &&
    (f.maxDistanceLy === undefined || p.distanceLy <= f.maxDistanceLy) &&
    (f.fromYear === undefined || p.year >= f.fromYear) &&
    (f.toYear === undefined || p.year <= f.toYear) &&
    (!q || (p.name + " " + p.host).toLowerCase().includes(q)));
  const sort = f.sort ?? "distance";
  out = [...out].sort((a, b) => {
    if (sort === "year") return a.year - b.year || a.distanceLy - b.distanceLy;
    if (sort === "period") return (a.periodDays ?? Infinity) - (b.periodDays ?? Infinity);
    if (sort === "score") return (b.earthScore ?? -1) - (a.earthScore ?? -1);
    return a.distanceLy - b.distanceLy;
  });
  return { referenceDate: "2026-12-18", planets: out, stats: computeStats(out) };
}

/** Deterministic offline demo: nearest worlds first. */
export function demo(): Result {
  return explore({});
}
