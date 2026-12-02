# Loop de feedback: previsão de 7 dias

## Comandos e estados

| Comando | Estado |
|---|---|
| `pnpm lint` | verde |
| `pnpm build` | verde |
| `pnpm test` | verde |
| `pnpm test:e2e` | vermelho (ambiente) |

## Evidências

- `pnpm lint` e `pnpm build` terminaram com código 0.
- `pnpm test`: 6 arquivos e 26 testes Vitest aprovados.
- `pnpm test:e2e`: 5 cenários Playwright falharam ao iniciar o Chromium, antes de abrir a página. Primeiro por `libnspr4.so` ausente; após instalar `libnss3` e `libnspr4`, por `libatk-1.0.so.0` ausente. `ldd` lista 11 bibliotecas sem resolução. O cenário F5 (CA5.1–CA5.3) não foi executado.

## Critérios afetados

CA5.1, CA5.2 e CA5.3 têm cobertura unitária verde (serviço e componente). A cobertura E2E desses critérios não foi executada, pois o navegador não inicia neste ambiente. A falha não está relacionada ao comportamento de CA5.1–CA5.3.

## Decisão de planejamento

Vermelho de ambiente, sem mudança de contrato. A hipótese e a decisão mínima estão registradas em `plans/weather-app-plan.md`, na seção `## Iteração por feedback`. Nenhuma spec ou task foi alterada. A correção das bibliotecas do sistema depende de decisão do usuário.

## Artefatos alterados

- `plans/weather-app-plan.md` (seção `## Iteração por feedback`)
- `feedback/7-day-forecast-loop.md` (este registro)

## Resultado da revalidação

Após o registro, `pnpm lint`, `pnpm build` e `pnpm test` permanecem verdes. `pnpm test:e2e` continua vermelho pelo bloqueio de bibliotecas do Chromium (`libatk` e outras), o que indica que o loop não pode ser fechado como verde completo neste ambiente. O Step 8 permanece aberto até o E2E rodar com sucesso em um ambiente com as dependências disponíveis.
