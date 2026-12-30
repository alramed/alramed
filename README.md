# ALRAMED

[Consultar calculadoras](https://alramed.github.io/alramed/) · [Piloto educacional](PILOTO.md) · [Resultados dos testes](https://github.com/alramed/alramed/actions/workflows/quality.yml) · [Matriz de aprovação](APPROVAL-MATRIX.md)

Biblioteca de calculadoras médicas em português, com pesquisa por nome e especialidade, favoritos e acesso offline após o primeiro carregamento e a instalação do cache.

**Beta educacional** com 53 calculadoras disponíveis para estudos com casos fictícios e 20 suspensas. Consulte a [revisão técnica de 15 de dezembro de 2026](BETA-TECNICO.md) e as [pendências do produto](DECISAO-COMERCIAL.md). O lançamento comercial continua pendente. A aprovação nos testes técnicos não comprova validade clínica, autorização de uso comercial ou regularidade sanitária.

## Executar localmente

Use Node.js 24.12 ou superior da série 24, npm e Python 3. Na raiz do repositório, execute os comandos abaixo em Linux.

```sh
npm ci
npm ci --prefix conta --ignore-scripts
npm test --prefix conta
npm run build --prefix conta
npx playwright install --with-deps chromium firefox webkit
npm test
```

O Playwright inicia seu próprio servidor na porta 4173. Para navegar manualmente, execute `python3 -m http.server 8080 --bind 127.0.0.1` e abra [localhost:8080](http://localhost:8080/). Use apenas dados fictícios nos testes.

| Objetivo | Comando |
|---|---|
| Conferir os testes disponíveis | `npm test -- --list` |
| Rodar as regressões numéricas isoladas | `npm test -- --project=regressions` |
| Comparar o catálogo com a matriz | `npm test -- catalogue-audit.spec.cjs` |
| Verificar suspensões e migração do cache | `npm test -- distribution.spec.cjs` |
| Consultar o relatório após a execução | `npx playwright show-report` |
| Verificar dependências conhecidas como vulneráveis | `npm audit` |

## Onde encontrar cada informação

| Documento | Uso |
|---|---|
| [Guia de manutenção](MAINTENANCE.md) | Atualizar dependências, revisar mudanças e conferir a publicação |
| [Matriz individual](APPROVAL-MATRIX.md) | Identificar ferramentas, prioridades e pendências registradas |
| [Protocolo de validação médica](CLINICAL-VALIDATION-PROTOCOL.md) | Planejar a revisão independente e documentar divergências |
| [Triagem comercial individual das 52 ferramentas ativas](ROUND-79-REVIEW.md) | Consultar restrições, evidências e decisões pendentes por calculadora |
| [Revisão das nove prioridades](ROUND-79B-REVIEW.md) | Alternativas aritméticas e restrições propostas para a primeira oferta comercial |
| [Preservação das cinco ferramentas](ROUND-79C-REVIEW.md) | Versões de Wells, PRAM, Katz, Robson e minutas de autorização |
| [Enquadramento sanitário](ROUND-80-REVIEW.md) | [Matriz das 53 ferramentas](REGULATORY-MATRIX.md), [orientação sanitária e limites](ANVISA-V67.md) e [consulta à Anvisa](ANVISA-CONSULTA.md) |
| [Revisão de licenciamento](LICENSING-REVIEW.md) | Consultar o histórico de permissões e restrições |
| [Auditoria consolidada](ROUND-75-REVIEW.md) | Entender os riscos e a classificação das ferramentas experimentais |
| [Distribuição](ROUND-76-REVIEW.md) e [automação](ROUND-77-REVIEW.md) | Conferir a retirada das suspensas e os testes obrigatórios |
| [Rodada 78](ROUND-78-REVIEW.md) | Consultar a verificação das dependências e da instalação limpa |

Os relatórios de rodada registram o estado na data da revisão. Ao verificar uma ferramenta, confira a versão atual do código, a matriz e os registros posteriores. Se houver divergência, documente-a antes de decidir pela publicação.

[Rodada 81 — privacidade e segurança do beta](ROUND-81-REVIEW.md)
