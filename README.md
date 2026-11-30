# BankPulse (front-end demonstrativo) — Etapa 1

Dados 100% sintéticos. Sem backend, ML, ETL ou banco de dados.

## Executar
    npm ci
    npm run dev

## Estrutura
- `src/mocks/` base sintética determinística (semente fixa)
- `src/services/api.ts` único ponto de acesso a dados — substitua pelo `fetch` ao FastAPI
- `src/types/` contratos de dados (Complaint, Filters, Kpis, MonthPoint…)
- `src/utils/format.ts` formatação pt-BR e agregações simples
- `src/layouts/`, `src/pages/` layout com sidebar e páginas

## Status
Etapa 1: identidade, navegação, tema, Visão geral. Demais páginas: placeholders (próximas etapas).

## GitHub Pages

Em Settings → Pages → Build and deployment, selecione GitHub Actions como fonte.
O workflow publica a pasta dist após um push na main e também pode ser executado manualmente.

Para testar o build, execute npm run build e npm run preview.
Abra http://localhost:4173/-BankPulse/ no navegador.
As rotas internas usam #, como /-BankPulse/#/reclamacoes, para abrir e recarregar diretamente no GitHub Pages.
