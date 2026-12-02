# Review: previsão de 7 dias

## Achados

- `e2e/search.spec.ts` (bloqueante para merge, ambiente): os 5 cenários Playwright falham antes de abrir a página, porque o Chromium não encontra `libnspr4.so` no devcontainer. Esse é o mesmo sintoma registrado em `feedback/7-day-forecast-loop.md`. Portanto, CA5.1–CA5.3 e F1–F4/F2 não têm evidência E2E nesta execução.
- `intentions/7-day-forecast.md`, seção Dúvidas (baixa): as duas dúvidas continuam abertas, mas a spec já define o nome acessível da seção (`Previsão de 7 dias para {cidade}`) e o formato de data é tratado por `formatForecastDay` em `src/components/WeatherCard.tsx`. Recomendo fechá-las na intenção.
- Nenhum achado bloqueante no código: `src/services/weather.ts` solicita `forecast_days=7` e os campos diários, e `src/components/WeatherCard.tsx` renderiza sete entradas indexadas pelo mesmo índice.

## Matriz de rastreabilidade

| Âncora | Planejamento | Implementação e evidência | Status |
|---|---|---|---|
| Intenção: selecionar cidade e ver 7 dias | `intentions/7-day-forecast.md` | `specs/weather-app-spec.md` (v1.1, F5); `src/services/weather.ts`; `src/components/WeatherCard.tsx`; E2E `e2e/search.spec.ts:70` não executado | Parcial: unitário verde; E2E bloqueado por ambiente |
| CA5.1: exatamente 7 dias | `plans/weather-app-plan.md`, T9–T11 | `src/services/weather.test.ts:90-104` (`forecast_days=7`); `src/components/WeatherCard.test.tsx:51` (sete entradas); `e2e/search.spec.ts:70` não executado | Parcial: unitário verde; E2E não executado |
| CA5.2: máxima e mínima por dia | `plans/weather-app-plan.md`, T9–T11 | `src/services/weather.test.ts:90-104` (arrays `temperature_2m_max`/`_min`); `src/components/WeatherCard.test.tsx:60` (máxima e mínima no mesmo dia); `e2e/search.spec.ts:70` não executado | Parcial: unitário verde; E2E não executado |
| CA5.3: condição WMO por dia | `plans/weather-app-plan.md`, T9–T11 | `src/components/WeatherCard.tsx:68-73` (`role="img"` com descrição WMO por dia); `src/components/WeatherCard.test.tsx:73`; `e2e/search.spec.ts:70` não executado | Parcial: unitário verde; E2E não executado |
| F1–F4 preservadas | Baseline da spec e T1–T8 | `src/services/weather.test.ts` (6), `src/hooks/useWeather.test.ts` (3), `src/components/SearchBar.test.tsx` (1), `src/lib/temperature.test.ts` (7), `src/lib/wmo.test.ts` (5): 26 testes verdes; baseline E2E em `e2e/search.spec.ts:57` não executado | Parcial: unitários verdes; E2E não executado |
| Loop de validação | Regra de replanejamento | `feedback/7-day-forecast-loop.md`; `plans/weather-app-plan.md` (`## Iteração por feedback`) | Aberto: E2E vermelho por ambiente |

## Resumo

A mudança está pronta para abrir o PR como entrega do delta F5, mas **não está pronta para merge**. Validações desta revisão:

- `pnpm lint`: verde.
- `pnpm build`: verde.
- `pnpm test`: 6 arquivos e 26 testes verdes.
- `pnpm test:e2e`: 5 de 5 cenários falham ao iniciar o Chromium (`libnspr4.so` ausente). Não há evidência E2E de F1–F5 neste ambiente.
- `pnpm validate:sdd full`: verde.

Riscos residuais: o contrato de F5 só foi comprovado nas camadas de serviço e componente, e a jornada E2E precisa rodar com as bibliotecas do Chromium instaladas (ou em CI) antes do merge. Esse bloqueio é de ambiente e não altera spec, plano ou tasks.
