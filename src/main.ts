// main.ts — CLI of ARA 1413 Exoplanet Catalog.
//
//   bin/ara1413 demo [--lang en|pt|es] [--json]
//   bin/ara1413 catalog exemplo/filtros.json [--json]
//   bin/ara1413 grafico [file.svg]
//   bin/ara1413 serve [--porta 14130]
//   bin/ara1413 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { CatalogError, explore, type Filter } from "./catalogo.ts";
import { executarDemo, relatorio } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1413 · Exoplanet Catalog ${VERSAO}
A wall of other worlds — local and private.

Explores 19 famous exoplanets by discovery method (transit, radial
velocity, direct imaging, microlensing), habitable-zone flag, distance,
mass/radius, orbital period and equilibrium temperature, with a toy
Earth-likeness index. It observes nothing by itself and is not an
official archive.

Usage:
  ./bin/ara1413 demo                          offline demo (nearest first)
  ./bin/ara1413 demo --lang pt                demo titles/summaries in PT
  ./bin/ara1413 catalog exemplo/filtros.json  filter worlds from a JSON file
  ./bin/ara1413 grafico                       print assets/grafico.svg
  ./bin/ara1413 grafico out.svg               write the chart to out.svg
  ./bin/ara1413 serve                         catalog at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1413 --version                     version

Filter JSON: {"method":"transit","habitableOnly":true,"query":"trappist",
"maxDistanceLy":100,"fromYear":2010,"toYear":2020,"sort":"distance"}
sort: distance | year | period | score.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  const lang = opcao(rest, "--lang") ?? "en";
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1413 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const d = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(d, null, 2) : relatorio(d, lang).trimEnd());
    } else if (cmd === "catalog" || cmd === "catalogo") {
      const file = rest.find((a) => !a.startsWith("--") && a !== lang);
      if (!file) throw new CatalogError("usage: ara1413 catalog <filtros.json> [--json]");
      let parsed: Filter;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")) as Filter; }
      catch (e) { throw new CatalogError(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const r = explore(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(r, null, 2) : relatorio(r, lang).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new CatalogError("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
