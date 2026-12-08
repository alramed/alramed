# Rodada 77 — verificações obrigatórias antes do GitHub Pages

A automação existente executa `npm test` no job `browser-tests`. O job `publish` depende do sucesso desse job e segue restrito à main fora de pull requests. O upload do relatório continua com `always()` e retenção de 30 dias, inclusive em caso de falha. Os arquivos de publicação e as fórmulas clínicas permanecem inalterados.

## Cobertura integrada

- O projeto Playwright `regressions` executa os sete scripts de review em processos Node isolados, uma vez por execução completa. A lista obrigatória impede que a exclusão de um deles passe despercebida. Também são descobertos novos arquivos com sufixo `-test.cjs` ou `-regression.cjs` nessa pasta.
- O código de saída deve ser zero. Falha, sinal ou estouro do limite de 30 segundos resultam em reprovação. Os logs individuais ficam anexados ao relatório HTML.
- Chromium, Firefox e WebKit móvel executam a mesma auditoria do catálogo a 390 × 844. Ela compara títulos, quantidades, erros de página, largura e os quatro arquivos de publicação com a matriz de aprovação. As contagens esperadas de 52 ativas e 20 suspensas devem ser revistas quando o catálogo mudar. Cada projeto anexa um resumo JSON.
- O teste de distribuição da rodada anterior foi preservado. A simulação de migração de cache continua exclusiva do Chromium. A CI rejeita testes marcados com `only`.

## Reprodução

Após instalar dependências e navegadores, executar `npm test`. Para rodar apenas os scripts usar `npm test -- --project=regressions`. Para conferir o catálogo nos três navegadores usar `npm test -- catalogue-audit.spec.cjs`. O comando independente `node review/catalogue-audit.cjs` permanece disponível.

A listagem completa contém 445 casos em 21 arquivos, com 7 regressões independentes e 146 casos por navegador. A contagem inclui testes suspensos ou específicos de navegador. Em cópia isolada, uma simulação atribuiu saída 17 ao script de sódio. A suíte registrou uma falha e seis aprovações, e npm test retornou 1. O teste negativo não foi enviado ao repositório nem executado em produção. A dependência de publicação foi conferida no workflow. A aprovação automatizada não equivale à validação médica ou comercial.
