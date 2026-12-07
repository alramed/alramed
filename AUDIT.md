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

## Terceira rodada
- Wells TVP/TEP: NICE NG158 tabelas 1–2, pesos e cortes concordantes; TEP padronizado para >3 dias de imobilização conforme NICE, referência ajustada.
- PERC: Kline 2008 DOI 10.1111/j.1538-7836.2008.02944.x; explicitados ar ambiente e intubação/internação. Elegibilidade continua dependente de avaliação clínica.
- PRAM: CPS tabela 1 https://cps.ca/en/documents/position/managing-an-acute-asthma-exacerbation ; pesos e cortes concordantes; notas de assimetria e segurança adicionadas.
- qSOFA: Sepsis-3 DOI 10.1001/jama.2016.0287; três critérios e corte concordantes. SSC 2026 não revalidada nesta rodada.
- Bedside PEWS: https://pmc.ncbi.nlm.nih.gov/articles/PMC3387627/ tabela 1; quatro domínios diretos concordantes, três subscores etários manuais; nota de maior pontuação de oxigênio. Não é integral.
- NEWS2: confronto integral com tabela RCP pendente. Testes e deploy das alterações não confirmados. Nenhuma validação médica independente.

## Quarta rodada
- NEWS2 escala 1: sete domínios e pesos confrontados com RCP https://www.rcp.ac.uk/media/mjdns10c/nrap-copd-clinical-audit-dataset-v62-june-2025-final.pdf#page=15 ; fonte RCP 2017 e elegibilidade explicitadas. Escala 2 não implementada.
- SIRS: critérios confrontados com tabela histórica https://cdn-links.lww.com/permalink/ccx/b/ccx_1_1_2025_07_09_simpson_cce-d-25-00088_sdc1.pdf#page=9 ; sem mudança de pesos.
- SOFA-2: seis domínios 0–4, total 0–24 concordantes com JAMA 2025 DOI 10.1001/jama.2025.20516. Apenas somador; não auditado como cálculo integral. SOFA original e Glasgow inspecionados, fonte integral pendente.
- FOUR: estrutura e descritores confrontados com DOI 10.1002/ana.20611 e https://www.coma.uliege.be/wp-content/uploads/2020/10/four-en.pdf ; refinados estímulo verbal, gesto e estado de mal mioclônico.
- RASS: descritores refinados com MSD https://www.msdmanuals.com/pt/profissional/multimedia/table/escala-de-agita%C3%A7%C3%A3o-seda%C3%A7%C3%A3o-de-richmond ; fronteira exata 10 s requer conferência no original.
- NIHSS: revisão parcial do manual NINDS https://www.ninds.nih.gov/sites/default/files/documents/NIH_Stroke_Scale_508C_0.pdf ; explicitada regra de ataxia; ainda não integral, requer treinamento e regras especiais.
- Sem mudança de pesos nesta rodada. Sintaxe JS conferida; testes de navegador e deploy pendentes.

## Quinta rodada
- TIMI STEMI e sem supra: pesos e critérios concordantes com AHA/ACC 2025 DOI 10.1161/CIR.0000000000001309.
- CHA2DS2-VA: ESC 2024 tabela 10 DOI 10.1093/eurheartj/ehae176; definições e interpretação refinadas.
- HEART: estudo Six 2008 tabela 1 usa >2x troponina; adaptação SBC 2021 usa ≥3x. Identificada versão adaptada e corrigida fronteira de 3x; referência SBC 2021. Revisão independente necessária.
- HAS-BLED: ESC 2020 tabela 10 e JCS/JHRS 2020 tabela 34; INR lábil explicitado, divergência renal > versus ≥200 µmol/L e álcool requerem fonte original.
- PESI/sPESI: ESC 2019 tabela 7 DOI 10.1093/eurheartj/ehz405; pesos e classes concordantes exceto FR PESI >30 na tabela ESC versus ≥30 no código. Mantido provisoriamente com aviso, verificar original. sPESI concordante.
- Killip, Geneva e YEARS: código inspecionado, confronto específico pendente.
- Sintaxe JS conferida; CI e deploy não confirmados. Sem aprovação assistencial.

## Sexta rodada
- CKD-EPI cr e cr-cys: coeficientes, expoentes e unidades conferidos com NIDDK https://www.niddk.nih.gov/research-funding/research-programs/kidney-clinical-research-epidemiology/laboratory/glomerular-filtration-rate-equations/adults ; concordantes.
- Cockcroft-Gault: fórmula concordante com KDIGO 2011 https://kdigo.org/wp-content/uploads/2017/02/KDIGO-DrugDosingReportFinal.pdf ; referência original e aviso de creatinina estável.
- KDIGO TFG e albuminúria: KDIGO 2024 quadro nomenclatura S126; discrepância interna no limite 300 mg/g documentada, mantida convenção A2 30–300. https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf
- Geneva revisado: pesos e cortes conferidos em https://www.jthjournal.org/article/S1538-7836%2822%2900862-5/fulltext ; definições de cirurgia/fratura e câncer refinadas com revisão https://doi.org/10.3389/fcvm.2025.1738139 .
- YEARS: três critérios e limiares FEU concordantes com AHA/ACC 2026 DOI 10.1016/j.jacc.2025.11.005; apenas contador de critérios, aviso explícito.
- H2FPEF: pesos concordantes com revisão https://pmc.ncbi.nlm.nih.gov/articles/PMC10814482/ ; fonte primária ainda requer conferência integral.
- Killip e índice de choque: inspeção de código, confronto bibliográfico pendente. Sintaxe JS verificada, CI/deploy não confirmados. Nenhuma validação independente.

## Sétima rodada
- MELD 3.0 adultos: fórmula, limites, diálise e arredondamento concordantes com OPTN 9.1.D vigente 01/10/2026 https://www.hrsa.gov/sites/default/files/hrsa/optn/optn_policies.pdf#page=183 e estudo https://pmc.ncbi.nlm.nih.gov/articles/PMC8608337/ .
- AIMS65: cinco critérios concordantes com estudo original https://pubmed.ncbi.nlm.nih.gov/21907980/ (idade >65).
- Rockall completo e pré-endoscópico: pesos e intervalos concordantes com tabela 2 https://pmc.ncbi.nlm.nih.gov/articles/PMC9750535/ ; descritor de comorbidade refinado. Fonte original ainda requer confronto integral.
- Glasgow-Blatchford: comparação parcial com tabela 5 https://pmc.ncbi.nlm.nih.gov/articles/PMC4753192/ ; conversões de ureia/BUN explicitadas; limites exatos e recomendação de alta pendentes de fonte primária/diretriz.
- Alvarado: tabela WSES https://pmc.ncbi.nlm.nih.gov/articles/PMC8467193/ apresenta inconsistência interna na descompressão (2 pontos mas total declarado 10); não alterado até conferir original. AIR, BISAP, Child-Pugh, Killip e índice de choque inspecionados, conferência específica pendente.
- Sintaxe JS conferida; CI/deploy e validação independente pendentes.

## Oitava rodada
- AIR: tabela 1 e proposta de revisão de 2021 https://doi.org/10.1007/s00268-021-06042-2 ; pesos concordantes, faixas 0–3/4–8/9–12 implementadas; intervalos decimais contíguos e fixtures 0,3,4,8,9,12. Não confundir com corte original ≥5. Revisão independente pendente.
- CURB-65: NICE NG250 quadro 2 https://www.nice.org.uk/guidance/NG250/chapter/recommendations ; pesos e cortes concordantes; definição de confusão, contexto hospitalar e conversão BUN explicitados.
- Westley: fonte paramédica consultada apresenta adaptação diferente, insuficiente para validar versão original; não alterado. BISAP, Child-Pugh, Killip, índice de choque, Centor, McIsaac, MEWS e mMRC inspecionados sem confronto bibliográfico conclusivo; PSI pendente.
- Sintaxe JS e fixtures conferidas estaticamente; execução CI e deploy não confirmados. Sem validação clínica independente.

## Nona rodada
- BISAP: cinco pesos e critérios conferidos com Wu 2008 https://gut.bmj.com/content/57/12/1698.short e https://impact.chp.gov.hk/calculator_8_1.php ; conversão BUN/ureia e janela de 24h explicitadas.
- Centor/McIsaac: IDSA 2025 DOI 10.1093/cid/ciaf668 tabela 3 usa ≥38°C e edema ou exsudato; página IDSA usa >38°C. Mantidos descritores históricos, divergência documentada e indicação de testagem esclarecida.
- Westley: pesos concordantes com anexo 11 MOHAP; faixas variam entre protocolos, mantidas provisoriamente. https://www.ncbi.nlm.nih.gov/books/NBK431070/table/article-20142.table2/ apresenta >12, deixando 12 sem classificação; não adotar sem revisão.
- MEWS: tabela adaptada https://pmc.ncbi.nlm.nih.gov/articles/PMC4795640/ contém lacunas de fronteira; conferir original antes de alterar. Child-Pugh, Killip, choque, PSI e mMRC continuam pendentes.
- Sintaxe JS conferida; validação independente pendente.

## Décima rodada
- 4Ts: critérios confrontados com Queensland Health tabela 2 https://www.health.qld.gov.au/__data/assets/pdf_file/0035/1178486/hit-guideline.pdf e diretriz https://doi.org/10.1111/bjh.12059 ; janela 5–10 preservada; guia ASH de bolso usa 5–14. Clarificados nadir e exposição prévia. Revisão clínica pendente.
- MUST: efeito de doença aguda e perda involuntária conferidos com https://www.bapen.org.uk/must-and-self-screening/must-calculator/ ; notas refinadas, limites de IMC e perda de peso ainda requerem tabela integral.
- GAD-7: estrutura e faixas superiores conferidas parcialmente com https://site.thoracic.org/assemblies/pr/outcome-measures/anxiety-and-depression-outcome-measures ; fonte contém erro textual na faixa mínima. Tradução validada e direitos de reprodução ainda pendentes.
- PHQ-9, Katz, Lawton, STOP-Bang, FINDRISC e ISTH: código inspecionado, sem confronto bibliográfico conclusivo nesta rodada. ISTH requer revisão de versão recente; PHQ-9 requer alerta específico para item 9 e revisão de tradução.
- Sintaxe conferida; CI e deploy não confirmados. Contagem acumulada de revisões deve ser reconciliada por instrumento; não representa validação clínica.

## 11ª rodada
- ISTH CIVD manifesta: substituída versão clássica pela revisão 2025, tabela 1 DOI 10.1016/j.jtha.2025.03.038; limites de plaquetas, TP e D-dímero atualizados. Mantido título para compatibilidade de favoritos; fonte e descrição explicitam versão. Revisão independente e testes de fronteira pendentes.
- PHQ-9: alerta textual dinâmico para item 9 positivo mesmo antes de confirmação, conforme https://health.mil/-/media/Files/MHS/Policy-Files/SignedandDatedDHAAI602504DepressionSuicideRiskScreening.ashx#page=9 ; teste de regressão acrescentado. Tradução validada pendente.
- STOP-Bang: fonte adaptada https://members.cpac-apcc.org/apps/REPIT/outils987/osascreen/indexen.html confirma combinações mas usa limites inclusivos diferentes; implementação não alterada até conferir original.
- Sintaxe verificada, execução CI e deploy não confirmados. FINDRISC, Katz, Lawton e matriz individual pendentes.

## 12ª rodada
- STOP-Bang: classificação combinada conforme apêndice 1 CHEST https://www.stopbang.ca/publication/pdf/pubchest1.pdf#page=26 ; >40 cm preservado nesta versão. Página atual usa ≥40 cm; não misturar. Destaque da faixa por classificação, nove fixtures. Licenciamento e tradução pendentes.
- Inventário AUDIT-MATRIX.md criado com 73 títulos e referências indicadas, sem atribuir validação a menções históricas.
- CI da rodada 11 (47732246727) em andamento na consulta. Sintaxe conferida; testes novos não executados. FINDRISC, Katz, Lawton e demais pendências permanecem.

## 13ª rodada
- FINDRISC: faixas conferidas com PCDT DM2 2026, p. 4 https://www.gov.br/saude/pt-br/assuntos/pcdt/d/diabete-melito-tipo-2.pdf/@@download/file ; implementadas 0–6, 7–11, 12–14, 15–20, 21–26. Dez fixtures. Estudo brasileiro https://pmc.ncbi.nlm.nih.gov/articles/PMC9671235/ apresenta sobreposição em 7 no texto; adotado PCDT. Pesos e tradução integral pendentes.
- ABCD2: NICE NG128 1.1.5–1.1.6 https://www.nice.org.uk/guidance/ng128/chapter/recommendations ; reforçada restrição de uso e encaminhamento imediato. Pesos não confrontados nesta rodada.
- Fisher modificada: expandida sigla HIV para hemorragia intraventricular, sem alteração de pesos; fonte original pendente.
- Katz, Lawton, ICH, Rankin, Hunt-Hess, Bishop e Robson inspecionados; confronto bibliográfico pendente. Sintaxe verificada, CI e publicação não confirmados.

## Exclusão por decisão do responsável
- STOP-Bang removido do catálogo, lógica, fixtures e matriz ativa. Histórico preservado. Total atual: 72 ferramentas. CI e publicação pendentes.

## 14ª rodada
- ICH Score: cinco critérios e pesos 0–6 concordantes com estudo original https://pubmed.ncbi.nlm.nih.gov/11283388/ e protocolo ENLS 6.0 https://www.neurocriticalcare.org/Portals/0/ENLS%205.0/ENLS%206.0/Protocol%20V6_0_Intracerebral%20Hemorrhage.pdf#page=11 ; reforçada limitação prognóstica.
- Robson: lógica de dez grupos e subdivisões confrontada com OMS 2017 tabela 3 e figura 2 https://azerbaijan.un.org/sites/default/files/2020-06/Robson-Classification_Implementation-manual.pdf ; concordante para entradas válidas. Notas refinadas. Testes existentes não executados nesta rodada.
- Matriz atualizada para ambos; catálogo 72. Sintaxe verificada. CI 47732780247 em andamento na consulta. Demais instrumentos do lote pendentes.

## 15ª rodada
- Ottawa joelho: cinco critérios concordantes com RACGP tabela 1 https://www.racgp.org.au/afp/2012/april/the-ottawa-knee-rules/ ; esclarecidos dor patelar isolada e quatro passos.
- Ottawa tornozelo e mediopé: critérios concordantes com revisão https://pmc.ncbi.nlm.nih.gov/articles/PMC11879485/ e https://portal.acha.org/documents/resources/survey_data/benchmarking/Ottawa_Ankle_Rules_background_instructions_worksheet.pdf ; esclarecida confiabilidade do exame. Fontes primárias e elegibilidade integral pendentes.
- Rankin: descritores 0–6 confrontados com NINDS https://cde-fe.ninds.nih.gov/ninds/noc-report/F2464/Modified%20Rankin%20Scale%20%28mRS%29 ; graus 1–5 refinados, sem mudar valores. Tradução validada pendente.
- Fisher, Hunt-Hess e Bishop inspecionados, sem confronto conclusivo. Sintaxe conferida; CI e publicação não confirmados.

## 16ª rodada
- Bishop: interpretação contextual confrontada com NICE NG207 recomendações 1.3.7–1.3.9 e definição do escore https://www.nice.org.uk/guidance/ng207/chapter/recommendations ; esclarecidos limites ≤6, >6 e ≥8 sem alterar pesos. Tabela original pendente.
- Katz: estrutura binária de seis itens confrontada com https://caarn.wisc.edu/measurement-tools/ ; esclarecida necessidade de definições operacionais por atividade. Lawton permanece somador de domínios pré-classificados; revisão integral pendente.
- Sintaxe verificada, testes e publicação não confirmados. 72 ferramentas. Demais instrumentos previstos permanecem pendentes.

## 17ª rodada — reconferência documental 06/12/2026
- ISTH 2025: tabela 1 https://www.jthjournal.org/article/S1538-7836%2825%2900220-X/fulltext consultada; pesos, limites e corte 5 concordantes.
- Phoenix: tabela 2 https://doi.org/10.1001/jama.2024.0196 e consenso https://pmc.ncbi.nlm.nih.gov/articles/PMC10900966/ consultados; soma e cortes concordantes; seleção manual e divergência de implementação R pendentes.
- SOFA-2: https://doi.org/10.1001/jama.2025.20516 consultado; seis domínios 0–4, total 0–24 concordantes como somador, não calculadora integral.
- Bedside PEWS: https://pmc.ncbi.nlm.nih.gov/articles/PMC3077313/ consultado; quatro domínios diretos concordantes; três subscores manuais. Declaração de patente no artigo exige avaliação de situação e licença antes do lançamento.
- Sem alteração de pesos; sintaxe verificada, testes e deploy pendentes. 72 ferramentas. Revisão independente pendente.

## 18ª rodada
- RCRI: SBC 2024 tabelas 4–5 https://www.scielo.br/j/abc/a/NPrb8bhPV5J7bMDcqKT3SQr/ ; AHA/ACC 2024 tabela 4 https://doi.org/10.1161/CIR.0000000000001285 usa creatinina ≥2, SBC >2. Mantida SBC; descritor coronário refinado.
- Killip: JCS 2018 tabela 3 https://doi.org/10.1253/circj.CJ-19-0133 e ESC 2005 https://doi.org/10.1093/eurheartj/ehi044 ; descritores refinados sem mudar classes.
- Índice de choque: revisão Koch 2019 https://pmc.ncbi.nlm.nih.gov/articles/PMC6698590/ confirma FC/PAS e faixa habitual 0,5–0,7; DOI e periódico corrigidos.
- ASA inspecionada; fonte oficial não recuperada nesta rodada. Sem alteração. Sintaxe e total 72 verificados; CI, publicação e validação independente pendentes.

## Suspensão preventiva autorizada pelo usuário
67 ferramentas ativas; cinco definições preservadas, removidas do catálogo público: Bedside PEWS — por subscores; Phoenix — critérios por parâmetro; ISTH — CIVD manifesta; NIHSS — itens pontuáveis; Pitt Bacteremia Score. Reativação condicionada à resolução documentada das pendências científicas/licenciamento e revisão independente. Fixtures preservadas, testes de catálogo ajustados; teste Phoenix suspenso explicitamente. CI e deploy pendentes.

## 19ª rodada — retomada após suspensão
- Fisher modificada: reprodução da tabela 1 Frontera 2006 em https://ineuro.com.br/wp-content/uploads/Fisher-modificado.pdf inclui HIV isolada no grau 2; corrigido descritor. NINDS https://cde.nlm.nih.gov/deView?tinyId=gW7qob7oFeA não resolve exatamente 1 mm; pendência mantida.
- Hunt-Hess: descritores concordantes com https://www.aafp.org/afp/2023/1000/nontraumatic-sah-ruptured-intracranial-aneurysm ; original integral não consultado.
- ASA: publicação oficial 2026 https://doi.org/10.1097/ao9.0000000000000002 e adaptação da revisão 2025 https://mss.apps.dental.upenn.edu/medical-history/asa-classification/ ; referência e nota E atualizadas.
- 67 ativas, 5 suspensas. Sintaxe conferida; CI e deploy pendentes. Validação independente pendente.

## 20ª rodada — resolução parcial
- PSI: tabela Merck adaptada de Fine 1997 confirma FC ≥125 = 10 e demais pesos da etapa II; classe I depende de algoritmo inicial. Original integral não consultado. https://www.merckmanuals.com/professional/multimedia/table/risk-stratification-for-community-acquired-pneumonia-the-pneumonia-severity-index
- Child-Pugh: tabela MSD e NHS SPS confirmam limites e classes; ascite refinada. https://www.msdmanuals.com/professional/multimedia/table/child-turcotte-pugh-scoring-system ; https://sps.nhs.uk/articles/calculating-and-using-the-child-pugh-score/
- mMRC: PCRS confirma descritores; CDISC declara domínio público https://www.cdisc.org/standards/foundational/qrs/modified-medical-research-council-dyspnea-scale ; UKRI exclui versões modificadas de sua autorização https://www.ukri.org/councils/mrc/facilities-and-resources/find-an-mrc-facility-or-resource/mrc-dyspnoea-scale/ . Tradução/licenciamento final pendentes.
- FLACC: fontes específicas não recuperadas nesta consulta; sem alteração. 67 ativas; sintaxe verificada, CI/deploy e validação independente pendentes.

## Suspensão preventiva FLACC
Por autorização do usuário, FLACC removida do catálogo ativo até esclarecimento e obtenção de licença aplicável. Definição e fixtures preservadas. 66 ativas, 6 suspensas. Sintaxe e contagem verificadas; CI e deploy pendentes.

## 21ª rodada — PESI
Confronto documental: Aujesky 2005 tabela 2 https://pmc.ncbi.nlm.nih.gov/articles/PMC2718410/ ; Jiménez 2010 tabela 1 https://doi.org/10.1001/archinternmed.2010.199 ; Michigan Medicine 2024 tabela 9 https://www.ncbi.nlm.nih.gov/books/NBK611959/table/fm.s1.t10/ ; ESC 2019 tabela 7 https://doi.org/10.1093/eurheartj/ehz405 . Mantida FR ≥30/min +20 da versão original; referência e nota atualizadas. 66 ativas; sintaxe conferida; CI/deploy e revisão médica independente pendentes. KDIGO, MEWS e Westley ainda requerem confronto documental.

## 22ª rodada — fontes recuperadas
KDIGO 2024 PDF páginas 11 e 82 https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf ; consenso https://pmc.ncbi.nlm.nih.gov/articles/PMC7446301/ . Mantida nomenclatura S126. MEWS: FC ≤40 = 2 e 41–50 = 1 conforme https://pmc.ncbi.nlm.nih.gov/articles/PMC6786673/ tabela 1; hipotermia mantida conforme Subbe 2003 https://doi.org/10.1046/j.1365-2044.2003.03258.x ; adaptação explícita, título legado preservado para favoritos/testes. Westley: faixas mantidas conforme https://publications.aap.org/hospitalpediatrics/article/13/9/e241/193269/Variation-in-Organizational-Clinical-Practice ; pesos https://www.ambulance.qld.gov.au/__data/assets/pdf_file/0029/219098/CPG_Croup.pdf . 66 ativas; sintaxe verificada, testes CI/deploy e revisão independente pendentes.

## Rodada 24
MUST suspenso por autorização do usuário; 65 ativas e 7 suspensas. NEWS2: RCP permite reprodução condicionada a atribuição, ausência de modificação, gráficos em cores e aviso de tradução; versão parcial não tem conformidade confirmada. Fonte consultada: https://rcpwebstag.rcp.ac.uk/resources/national-early-warning-score-news-2/ . Demais licenças pendentes. Auditoria estrutural de 55 ferramentas genéricas: totais alcançáveis sem faixa inferior ausente: nenhuma lacuna detectada. Não comprova pesos clínicos. CI/deploy pendentes.

## Rodada 25
YEARS: resumo original de 2017 e validação externa consultados; limiares estritos confirmados. Proposta e testes em memória em YEARS-REVIEW.md. Não integrada ao catálogo. PSI e licenciamento pendentes de consulta específica. 65 ativas, sem mudança clínica.
