# ALRAMED — protocolo de qualidade (beta)
Os testes automatizados verificam implementação, não validade clínica. Casos PRAM e qSOFA são fixtures preliminares, sujeitos a conferência médica independente.
## Execução
npm install; npx playwright install; npm test. CI em Actions > ALRAMED Quality. Relatório HTML disponível nos artefatos.
## Critérios de liberação
- Todos os testes passam; nenhum defeito crítico aberto.
- Cada calculadora possui fonte primária conferida, versão, população, unidades, limites e casos independentes com resultados esperados.
- Revisão por dois profissionais qualificados, com registro de data, versão e aprovação.
- Testes reais em Android/iOS, acessibilidade, segurança, privacidade, atualização e expiração offline.
- Avaliação regulatória brasileira e finalidade pretendida documentadas.
- Mudanças clínicas exigem revisão e regressão antes da publicação assistencial.
## Lacunas
Catálogo de 72 ferramentas com fixtures automatizadas; estas não são casos clínicos independentes. O workflow de Pages depende do sucesso dos testes em três navegadores. Proteção de branch e concorrência ainda precisam de verificação. A aprovação assistencial permanece bloqueada até revisão clínica independente, revisão de versões parciais, política de expiração offline e avaliação regulatória. Não usar dados identificáveis de pacientes nos testes. Não retirar aviso beta até aprovação formal.

## Catálogo atual
67 ferramentas ativas e 5 suspensas preventivamente. A aprovação de testes desta versão ainda não foi confirmada.

Atualização: 66 ferramentas ativas e 6 suspensas, incluindo FLACC. CI pendente.
