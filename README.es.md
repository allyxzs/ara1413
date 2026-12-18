<p align="center"><img src="assets/demo.gif" alt="ARA 1413 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1413 logo" width="120"></p>

# ARA 1413 — Catálogo de Exoplanetas

**19 otros mundos en un solo muro: métodos de descubrimiento, zonas habitables y un índice ilustrativo de parecido con la Tierra, solo en tu máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1413/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1413 es un catálogo local de 19 exoplanetas famosos con su método de descubrimiento (tránsito, velocidad radial, imagen directa, microlente), distancia, masa, radio, período orbital, temperatura de equilibrio y marca de zona habitable. Filtra por método, solo zona habitable o texto libre; ordena por distancia, año de descubrimiento, período orbital o por el índice ilustrativo de parecido con la Tierra, calculado desde tamaño y temperatura. Las medidas desconocidas quedan honestamente desconocidas.

- UI de muro de tarjetas de mundos: orbes teñidos por la temperatura, insignias de método/ZH, toca para inspeccionar
- Filtros y ordenamientos servidos por la API JSON local
- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión, gráfico SVG del propio código

## Interfaz

![ARA 1413](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutar

Sin dependencias externas. TypeScript en Node 22+ (type stripping nativo), solo biblioteca estándar.

```bash
./bin/ara1413 demo
./bin/ara1413 catalog exemplo/filtros.json
./bin/ara1413 grafico assets/grafico.svg
./bin/ara1413 serve   # http://127.0.0.1:14130
make check
```

## Demo determinista

```text
ARA 1413 — Exoplanet Catalog (demo, 2026-12-18)
- Proxima Centauri b       2016  radial-velocity     4.24 ly  earth-like   HZ  score  99  Nearest exoplanet, in the habitable zone of our closest star.
- Ross 128 b               2017  radial-velocity       11 ly  earth-like   HZ  score  96  Quiet red dwarf host makes this temperate world promising.
- Teegarden's Star b       2019  radial-velocity     12.5 ly  earth-like   HZ  score 100  One of the most Earth-like known, only 12.5 light-years away.
- TRAPPIST-1e              2017  transit             39.5 ly  earth-like   HZ  score 100  Most Earth-like of the seven TRAPPIST-1 worlds.
...
19 worlds · 13 in habitable zone · 4 methods (imaging 1 · microlensing 1 · radial-velocity 5 · transit 12) · nearest Proxima Centauri b at 4.24 ly · median period 11.77 days
```

## Ejemplo de entrada

Mira [`exemplo/filtros.json`](exemplo/filtros.json): un objeto de filtro (`method`, `habitableOnly`, `query`, `maxDistanceLy`, `fromYear`, `toYear`, `sort`: distance|year|period|score). El catálogo es curado y fijo; la demo es totalmente sin conexión (fecha de referencia 2026-12-18).

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1413","porta":14130}` |
| GET | `/api/demo` | catálogo completo, más cercanos primero, con estadísticas |
| POST | `/api/catalog` | mundos filtrados + estadísticas para un objeto de filtro |

El servidor escucha solo en `127.0.0.1:14130`. Método/orden desconocidos o un rango de años invertido devuelven HTTP 400.

## Privacidad

Local y privado: sin llamadas de red, sin CDN, sin telemetría, sin cuentas. Tus filtros nunca salen de tu máquina.

## Límites honestos

Catálogo curado de 19 exoplanetas famosos con valores públicos redondeados; las masas/radios marcados desconocidos no fueron medidos. El número de parecido con la Tierra es un índice ilustrativo solo de tamaño y temperatura: no es un veredicto de habitabilidad ni un archivo oficial. Para datos autorizados, mira el NASA Exoplanet Archive.

## Pruebas

```bash
make check
```

Las pruebas en Node cubren el catálogo (resúmenes trilingües), clasificación por radio/masa, el índice ilustrativo acotado (nulo sin temperatura), cada filtro y orden, errores de validación, estadísticas de la demo, contrato de la API, página trilingüe (mismas claves EN/PT/ES, selector, EN predeterminado, preferencia guardada, sin recursos externos) y los tres README. `make check` también compara el gráfico generado y ejecuta la demo y el ejemplo.

## Licencia

MIT © 2026 allyxzs. Parte de la familia ARA de allyxzs.
