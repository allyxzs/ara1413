<p align="center"><img src="assets/demo.gif" alt="ARA 1413 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1413 logo" width="120"></p>

# ARA 1413 — Catálogo de Exoplanetas

**19 outros mundos numa parede só — métodos de descoberta, zonas habitáveis e um índice ilustrativo de semelhança com a Terra, só na sua máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1413/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1413 é um catálogo local de 19 exoplanetas famosos com método de descoberta (trânsito, velocidade radial, imagem direta, microlente), distância, massa, raio, período orbital, temperatura de equilíbrio e marca de zona habitável. Filtre por método, só zona habitável ou texto livre; ordene por distância, ano de descoberta, período orbital ou pelo índice ilustrativo de semelhança com a Terra, calculado de tamanho e temperatura. Medidas desconhecidas ficam honestamente desconhecidas.

- UI em parede de cartões de mundos: orbes tingidos pela temperatura, selos de método/ZH, toque para inspecionar
- Filtros e ordenações servidos pela API JSON local
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo determinística offline, gráfico SVG do próprio código

## Interface

![ARA 1413](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

Sem dependências externas. TypeScript no Node 22+ (type stripping nativo), só biblioteca padrão.

```bash
./bin/ara1413 demo
./bin/ara1413 catalog exemplo/filtros.json
./bin/ara1413 grafico assets/grafico.svg
./bin/ara1413 serve   # http://127.0.0.1:14130
make check
```

## Demo determinística

```text
ARA 1413 — Exoplanet Catalog (demo, 2026-12-18)
- Proxima Centauri b       2016  radial-velocity     4.24 ly  earth-like   HZ  score  99  Nearest exoplanet, in the habitable zone of our closest star.
- Ross 128 b               2017  radial-velocity       11 ly  earth-like   HZ  score  96  Quiet red dwarf host makes this temperate world promising.
- Teegarden's Star b       2019  radial-velocity     12.5 ly  earth-like   HZ  score 100  One of the most Earth-like known, only 12.5 light-years away.
- TRAPPIST-1e              2017  transit             39.5 ly  earth-like   HZ  score 100  Most Earth-like of the seven TRAPPIST-1 worlds.
...
19 worlds · 13 in habitable zone · 4 methods (imaging 1 · microlensing 1 · radial-velocity 5 · transit 12) · nearest Proxima Centauri b at 4.24 ly · median period 11.77 days
```

## Exemplo de entrada

Veja [`exemplo/filtros.json`](exemplo/filtros.json) — um objeto de filtro (`method`, `habitableOnly`, `query`, `maxDistanceLy`, `fromYear`, `toYear`, `sort`: distance|year|period|score). O catálogo é curado e fixo; a demo é totalmente offline (data de referência 2026-12-18).

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1413","porta":14130}` |
| GET | `/api/demo` | catálogo completo, mais próximos primeiro, com estatísticas |
| POST | `/api/catalog` | mundos filtrados + estatísticas para um objeto de filtro |

O servidor escuta só em `127.0.0.1:14130`. Método/ordenação desconhecidos ou faixa de anos invertida retornam HTTP 400.

## Privacidade

Local e privado: sem chamadas de rede, sem CDN, sem telemetria, sem contas. Seus filtros nunca saem da sua máquina.

## Limites honestos

Catálogo curado de 19 exoplanetas famosos com valores públicos arredondados; massas/raios marcados como desconhecidos não foram medidos. O número de semelhança com a Terra é um índice ilustrativo só de tamanho e temperatura — não é veredito de habitabilidade nem arquivo oficial. Para dados autoritativos, veja o NASA Exoplanet Archive.

## Testes

```bash
make check
```

Os testes em Node cobrem o catálogo (resumos trilíngues), classificação por raio/massa, o índice ilustrativo limitado (nulo sem temperatura), cada filtro e ordenação, erros de validação, estatísticas da demo, contrato da API, página trilíngue (mesmas chaves EN/PT/ES, seletor, EN padrão, preferência salva, sem recursos externos) e os três READMEs. O `make check` também compara o gráfico gerado e roda a demo e o exemplo.

## Licença

MIT © 2026 allyxzs. Parte da família ARA de allyxzs.
