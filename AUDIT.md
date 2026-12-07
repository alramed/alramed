# ALRAMED — auditoria técnica inicial (2026-12-06)

Escopo: index.html, testes clinical/smoke, workflow quality, sw.js, VALIDATION.md. Catálogo congelado em 73 entradas, incluindo variantes e somadores.

## Evidências
- 73 títulos únicos, todos com referência indicada (não verificada integralmente).
- Enumeração de totais possíveis dos instrumentos aditivos com múltiplas faixas: nenhuma lacuna/sobreposição encontrada. Excluídos numéricos, Phoenix e Robson.
- Corrigida exposição de pontuação incompleta em Wells, PERC, PRAM; testes de regressão reforçados.
- Workflow exige browser-tests antes de deploy. Última execução consultada 47728956462 ainda em andamento; não declarar aprovação atual.

## Bloqueios para lançamento assistencial
- Conferir Phoenix, GRACE, PEWS e demais critérios com fontes primárias; revisar versões parciais (PSI, NIHSS, SOFA, Lawton etc.).
- Revisar fórmulas numéricas e casos independentes, unidades e limites; não confundir fixtures com validação clínica.
- Expiração e atualização de cache offline; testes reais iOS/Android.
- Acessibilidade, segurança, privacidade, proteção de branch e concorrência de deploy.
- Revisão médica independente e avaliação regulatória brasileira.

Status: auditoria inicial concluída, aprovação técnica e clínica pendentes. Não liberar para uso assistencial.

## Segunda etapa — conferência dirigida
- GRACE: pesos divergentes do nomograma hospitalar AHA/ACC 2014 e protocolo brasileiro de 2011. Corrigidos os oito domínios e fixtures (1, 372 e caso 185). Fonte: https://professional.heart.org/en/-/media/PHD-Files-2/Science-News/2/2014/2014_AHA_ACC_Guideline_for_the_Management_of_Patients_With_NonSTElevation_Acute_Coronary_Syndromes.pdf#page=15 . Não equivale a GRACE 2.0; revisão independente pendente.
- Phoenix: comparação com tabela 2 https://doi.org/10.1001/jama.2024.0196 e https://cloud.r-project.org/web/packages/phoenix/vignettes/phoenix.html . Pesos e limites laboratoriais concordantes; divergência de fronteiras respiratórias 200/220 e tratamento de dados ausentes requerem revisão. Referência primária e aviso atualizados. Não liberar para assistência.
- Wells, PERC, PRAM, qSOFA, NEWS2 e PEWS: código inspecionado, confronto integral com fontes ainda pendente.
- Testes atualizados, execução e deploy não confirmados.
