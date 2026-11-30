# BankPulse (front-end demonstrativo) — Etapa 1

Dados 100% sintéticos. Sem backend, ML, ETL ou banco de dados.

## Executar
    npm install
    npm run dev

## Estrutura
- `src/mocks/` base sintética determinística (semente fixa)
- `src/services/api.ts` único ponto de acesso a dados — substitua pelo `fetch` ao FastAPI
- `src/types/` contratos de dados (Complaint, Filters, Kpis, MonthPoint…)
- `src/utils/format.ts` formatação pt-BR e agregações simples
- `src/layouts/`, `src/pages/` layout com sidebar e páginas

## Status
Etapa 1: identidade, navegação, tema, Visão geral. Demais páginas: placeholders (próximas etapas).
