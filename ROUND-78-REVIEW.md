# Rodada 78 — instalação reproduzível e manutenção

Base ea1948ca71cd0f35a31edf94809dcaa1d965dbd2. A versão direta de @playwright/test permaneceu em 1.56.1. O arquivo package-lock.json registra também playwright e playwright-core 1.56.1 e o pacote opcional fsevents 2.3.2. Nenhuma fórmula ou arquivo do site foi alterado.

## Verificações locais em 08/12/2026

- Node.js 24.22.3 e npm 11.19.1 no ambiente local. A automação usa a série 22 do Node.js.
- Duas instalações com npm ci concluídas. O SHA-256 do lockfile permaneceu idêntico após a reinstalação.
- Em cópia descartável, a troca isolada da versão declarada para 1.55.1 gerou EUSAGE e saída 1. A divergência não entrou no repositório.
- Sete regressões aprovadas. A listagem identificou 445 casos em 21 arquivos, incluindo os casos condicionalmente suspensos.
- npm audit encontrou zero vulnerabilidades conhecidas na árvore consultada. O resultado não cobre falhas no código clínico, infraestrutura ou privacidade.

Consultar o [guia de manutenção](MAINTENANCE.md) e o [histórico de execuções](https://github.com/alramed/alramed/actions/workflows/quality.yml). A aprovação comercial permanece pendente.

A execução 261 atingiu o limite de 20 minutos ao baixar dependências do Ubuntu. A revisão seguinte usa a imagem oficial do Playwright v1.56.1-noble com navegadores pré-instalados e confere a versão do pacote instalado antes dos testes.
