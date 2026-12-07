# Rodada 68 — CKD-EPI 2021
As duas expressões em index.html conferem com as tabelas do NIDDK, inclusive limiares, expoentes, fatores por sexo e idade, sem raça. A opção cys é combinada.
https://www.niddk.nih.gov/research-funding/research-programs/kidney-clinical-research-epidemiology/laboratory/glomerular-filtration-rate-equations/adults

Em review, executar node review/ckd-test.cjs. Comparação aritmética (tolerância absoluta 1e-10), sem teste da interface. Limites de entrada herdados do site são técnicos. Exigir estabilidade e ensaios padronizados. A superfície em m² exige conferência humana, sem filtro de plausibilidade clínica. TFG absoluta = TFG indexada × SC/1,73, antes do arredondamento. Manter valor indexado para classificação. A conversão não estima clearance de creatinina. Conferir método e unidade da bula, especialmente em extremos corporais. Perto de um limiar de dose considerar a combinada e confirmação conforme o caso.
https://www.niddk.nih.gov/research-funding/research-programs/kidney-clinical-research-epidemiology/laboratory/ckd-drug-dosing-providers

Sem alteração pública ou aprovação clínica/comercial. Revisão médica, direitos e CI pendentes.
