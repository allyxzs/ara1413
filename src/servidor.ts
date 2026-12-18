// servidor.ts — local HTTP server, 127.0.0.1 only, zero dependencies.
import { createServer } from "node:http";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { CatalogError, explore, type Filter } from "./catalogo.ts";
import { executarDemo } from "./demo.ts";
import { paginaHtml } from "./pagina.ts";

export const PORTA_PADRAO = 14130;
export const VERSAO = "1.0.0";

function json(res: ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

async function lerCorpo(req: IncomingMessage): Promise<string> {
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req) {
    total += (chunk as Buffer).length;
    if (total > 1_000_000) throw new CatalogError("request body too large (max 1 MB)");
    chunks.push(chunk as Buffer);
  }
  return Buffer.concat(chunks).toString("utf-8");
}

export function criarServidor(): Server {
  return createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? "/", "http://127.0.0.1");
      if (req.method === "GET" && url.pathname === "/") {
        res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
        res.end(paginaHtml());
      } else if (req.method === "GET" && url.pathname === "/api/health") {
        json(res, 200, { ok: true, agente: "ara1413", porta: PORTA_PADRAO });
      } else if (req.method === "GET" && url.pathname === "/api/demo") {
        json(res, 200, executarDemo());
      } else if (req.method === "POST" && (url.pathname === "/api/catalog" || url.pathname === "/api/catalogo")) {
        let parsed: Filter;
        try { parsed = JSON.parse(await lerCorpo(req)) as Filter; }
        catch (e) {
          if (e instanceof CatalogError) throw e;
          throw new CatalogError("request body must be valid JSON");
        }
        json(res, 200, explore(parsed));
      } else {
        json(res, 404, { ok: false, error: "not found" });
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      json(res, e instanceof CatalogError ? 400 : 500, { ok: false, error: msg });
    }
  });
}

export function servir(porta = PORTA_PADRAO): Server {
  const server = criarServidor();
  server.listen(porta, "127.0.0.1", () => {
    console.log(`ARA 1413 Exoplanet Catalog ${VERSAO} at http://127.0.0.1:${porta}/ (local only)`);
  });
  return server;
}
