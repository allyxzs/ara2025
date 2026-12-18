<p align="center"><img src="assets/demo.gif" alt="ARA 2025 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 2025 logo" width="120"></p>

# ARA 2025 — Planificador de Automatización Minera

**Rutas de transporte autónomo comparadas por toneladas por hora, combustible por tonelada y seguridad de la pendiente — localmente.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara2025/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 2025 planifica rutas de camiones autónomos de transporte entre bancos del tajo: a partir de carga útil, tiempo de ciclo, pendiente de la rampa, combustible por ciclo y número de camiones, calcula toneladas por hora, combustible por tonelada y un índice de ruta que penaliza pendientes pronunciadas y ciclos gastadores.

- Panel oscuro premium con metáfora visual propia, números grandes y filtro/orden por índice
- Interfaz trilingüe EN (por defecto) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión, gráfico SVG del propio código

## Interfaz

![ARA 2025](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara2025 demo
./bin/ara2025 plan exemplo/routes.json
./bin/ara2025 grafico assets/grafico.svg
./bin/ara2025 serve   # http://127.0.0.1:20250
make check
```

## Demo determinista

```text
ARA 2025 — Mining Automation Planner (demo, 2026-12-18)
- Bench 4 to Crusher score   60.3  watch    tonnes/h  2828.6  fuel (l/t)     0.4  high-throughput route
- Bench 7 to Waste   score   23.2  critical tonnes/h  1270.6  fuel (l/t)     0.6  fuel-hungry cycle
- Pit Floor Loop     score   84.0  good     tonnes/h  5236.4  fuel (l/t)     0.3  high-throughput route
- North Ramp         score    0.0  critical tonnes/h   878.0  fuel (l/t)     0.7  grade too steep: regrade or reroute
- Stockpile Shuttle  score   82.4  good     tonnes/h  2500.0  fuel (l/t)     0.3  high-throughput route
5 items · avg score 50.0 · 2 alerts · worst North Ramp
```

## Entrada de ejemplo

[`exemplo/routes.json`](exemplo/routes.json) — Datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión. Formato de entrada: `{"items": [{{"name": "...", ...}}]}` — vea el archivo para los campos exactos.

## API local

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | verificación de salud: `{"ok":true,"agente":"ara2025","porta":20250}` |
| GET | `/api/demo` | resumen de la demo determinista |
| POST | `/api/plan` | evalúa sus propios elementos `{"items":[...]}` |

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Se ejecuta solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Sus datos nunca salen de su máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Esto es una ayuda local de planificación con cifras que usted aporta. No sustituye la normativa de seguridad minera, la evaluación geotécnica, el sistema de gestión de flota ni a un ingeniero de minas cualificado. Las zonas de exclusión de seguridad deben seguir el plan oficial del sitio.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
