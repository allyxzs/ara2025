<p align="center"><img src="assets/demo.gif" alt="ARA 2025 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 2025 logo" width="120"></p>

# ARA 2025 — Planejador de Automação de Mineração

**Rotas de transporte autônomo comparadas por toneladas por hora, combustível por tonelada e segurança da rampa — localmente.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara2025/actions/workflows/ci.yml/badge.svg)

## O que faz

ARA 2025 planeja rotas de caminhões autônomos de transporte entre bancadas da cava: a partir de carga útil, tempo de ciclo, inclinação da rampa, combustível por ciclo e número de caminhões, calcula toneladas por hora, combustível por tonelada e um índice de rota que penaliza rampas íngremes e ciclos gastadores.

- Dashboard escuro premium com metáfora visual própria, números grandes e filtro/ordenação por índice
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo determinística offline, gráfico SVG do próprio código

## Interface

![ARA 2025](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara2025 demo
./bin/ara2025 plan exemplo/routes.json
./bin/ara2025 grafico assets/grafico.svg
./bin/ara2025 serve   # http://127.0.0.1:20250
make check
```

## Demo determinística

```text
ARA 2025 — Mining Automation Planner (demo, 2026-12-18)
- Bench 4 to Crusher score   60.3  watch    tonnes/h  2828.6  fuel (l/t)     0.4  high-throughput route
- Bench 7 to Waste   score   23.2  critical tonnes/h  1270.6  fuel (l/t)     0.6  fuel-hungry cycle
- Pit Floor Loop     score   84.0  good     tonnes/h  5236.4  fuel (l/t)     0.3  high-throughput route
- North Ramp         score    0.0  critical tonnes/h   878.0  fuel (l/t)     0.7  grade too steep: regrade or reroute
- Stockpile Shuttle  score   82.4  good     tonnes/h  2500.0  fuel (l/t)     0.3  high-throughput route
5 items · avg score 50.0 · 2 alerts · worst North Ramp
```

## Entrada de exemplo

[`exemplo/routes.json`](exemplo/routes.json) — Dados fictícios e fixos (data de referência 2026-12-18), totalmente offline. Formato de entrada: `{"items": [{{"name": "...", ...}}]}` — veja o arquivo para os campos exatos.

## API local

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/health` | verificação de saúde: `{"ok":true,"agente":"ara2025","porta":20250}` |
| GET | `/api/demo` | resumo da demo determinística |
| POST | `/api/plan` | avalia seus próprios itens `{"items":[...]}` |

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

Isto é uma ajuda local de planejamento com números que você fornece. Não substitui a regulamentação de segurança de mineração, avaliação geotécnica, o sistema de gestão de frota nem um engenheiro de minas qualificado. Zonas de exclusão de segurança devem seguir o plano oficial do local.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
