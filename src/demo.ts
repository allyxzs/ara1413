// demo.ts — deterministic offline demo report (EN/PT/ES titles).
import { demo, type Result } from "./catalogo.ts";

export function executarDemo(): Result {
  return demo();
}

export function relatorio(r: Result, lang = "en"): string {
  const titles: Record<string, string> = {
    en: "ARA 1413 — Exoplanet Catalog (demo, 2026-12-18)",
    pt: "ARA 1413 — Catálogo de Exoplanetas (demo, 2026-12-18)",
    es: "ARA 1413 — Catálogo de Exoplanetas (demo, 2026-12-18)",
  };
  const lines = [titles[lang] ?? titles.en];
  for (const p of r.planets) {
    const score = p.earthScore === null ? "  ?" : String(p.earthScore).padStart(3);
    lines.push(
      `- ${p.name.padEnd(24)} ${String(p.year)}  ${p.method.padEnd(16)} ` +
      `${String(p.distanceLy).padStart(7)} ly  ${p.planetClass.padEnd(12)} ` +
      `${p.habitableZone ? "HZ " : "   "} score ${score}  ` +
      p.summary[lang as "en" | "pt" | "es"] ?? p.summary.en);
  }
  const s = r.stats;
  const byMethod = Object.entries(s.byMethod).sort().map(([k, v]) => `${k} ${v}`).join(" · ");
  lines.push(
    `${s.total} worlds · ${s.habitable} in habitable zone · ${s.methods} methods (${byMethod}) · ` +
    `nearest ${s.nearestName} at ${s.nearestLy} ly · median period ${s.medianPeriodDays} days`);
  return lines.join("\n") + "\n";
}
