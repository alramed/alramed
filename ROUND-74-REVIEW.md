# Rodada 74 — déficit de água livre em adultos

**Decisão** — pesquisa isolada. O módulo não seleciona solução, velocidade, volume a administrar ou prazo de correção.

## Modelo e premissas

Déficit (L) = água corporal total (ACT, L) × (Na medido / 140 − 1). A referência matemática de 140 mmol/L não define uma meta imediata. O protótipo aceita Na acima de 145 mmol/L ou mEq/L. Exige revisão do contexto clínico, incluindo mecanismo da hipernatremia, volemia, glicemia, função renal e confiabilidade das medidas. Uma confirmação manual não verifica esses fatores.

| Perfil escolhido e revisado | Homem | Mulher |
|---|---:|---:|
| Adulto de referência | 0,60 | 0,50 |
| Idoso | 0,55 | 0,45 |

Multiplicar o peso em kg pela fração para estimar ACT em litros. A redução em idosos foi interpretada como cinco pontos percentuais. São aproximações. A seleção é manual, sem limiar etário automático além da exclusão de menores de 18 anos. O sistema não identifica inconsistência entre idade e perfil.

Na obesidade, a fração de água por kg pode ser menor. Um estudo em mulheres não define coeficiente universal. Na depleção acentuada a revisão descreve frações menores sobre peso magro. Como precaução do projeto, bloquear o caminho por peso nessas duas situações. Admitir apenas ACT em litros estimada e revisada separadamente. Não inferir peso magro, ideal ou ajustado.

## Duração e limites

Duração conhecida até 48 horas inclusive é registrada como aguda. Acima disso, crônica. Duração desconhecida permanece explícita e não deve ser presumida aguda. Essa informação não altera o déficit matemático. Perdas urinárias, digestivas e insensíveis e novas entradas modificam o balanço. A estimativa estática não substitui avaliação seriada.

## Verificação

Executar node review/water-deficit-test.cjs. Os 27 cenários incluem a reprodução do exemplo de Yun et al. (60 kg, fração 0,50, Na 166, aproximadamente 5,6 L) e comparações entre perfis, unidades e durações. Outras 30 entradas foram recusadas. Sem validação externa, verificação automática de plausibilidade fisiológica, interface pública ou liberação clínica, jurídica e comercial.

## Referências

- [Yun et al., equação 5](https://pmc.ncbi.nlm.nih.gov/articles/PMC10175862/) — fórmula, coeficientes e limitações.
- [Hipernatremia em idosos hospitalizados](https://pmc.ncbi.nlm.nih.gov/articles/PMC12275548/) — duração, perdas e seguimento.
- [Água corporal e obesidade em mulheres](https://pubmed.ncbi.nlm.nih.gov/994955/) — limites da estimativa proporcional ao peso.
