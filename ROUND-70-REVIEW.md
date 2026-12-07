# Rodada 70 — triagem de sete cálculos para adultos

Somente exemplos sintéticos em review/electrolytes-test.cjs. Executar com node. Sem API clínica ou inclusão no catálogo. Os testes verificam aritmética e algumas entradas incompatíveis. Não detectam unidades digitadas no campo errado, valores extremos ou todas as situações clínicas.

| Cálculo | Convenção testada e decisão pendente |
|---|---|
| Sódio corrigido | Comparar 1,6 e 2,4 mmol/L por 100 mg/dL acima de 100. Estudo pequeno, relação não linear acima de 400 mg/dL. Sem seleção automática ou extrapolação clínica. |
| Osmolalidade estimada | Variante de Iowa em mOsm/kg com coeficiente 1,15 para glicose e BUN em mg/dL. Diferenciar de tonicidade e de osmolaridade por litro. Validar com laboratório local. |
| Gap osmolal | Medida menos estimativa da mesma amostra. Preservar sinal. Testes restritos à ausência de etanol. Sem corte universal ou exclusão de intoxicação. |
| Ânion gap | Sódio menos cloreto e bicarbonato, sem potássio, em mmol/L. Referência depende do laboratório. |
| Gap corrigido | Acréscimo de 2,5 por g/dL de albumina abaixo de 4. Confirmar referência local e unidade. |
| Déficit hídrico | Água corporal total em litros estimada separadamente. Referência matemática de 140 mmol/L. Não inclui perdas contínuas ou insensíveis. Sem meta temporal, volume prescrito ou velocidade de infusão. |
| Winter | Intervalo esperado de PaCO₂ em mmHg na acidose metabólica já identificada. Exige comparação com gasometria arterial e avaliação de distúrbios mistos. |

## Evidência consultada
- [Hillier et al.](https://pubmed.ncbi.nlm.nih.gov/10225241/) — fatores de correção.
- [University of Iowa](https://www.healthcare.uiowa.edu/path_handbook/Appendix/Chem/OSMO_GAP.html) — estimativa e gap.
- [APSA, p. 20](https://apsapedsurg.org/wp-content/uploads/2020/09/Critical-Care-Syllabus_Jul2018_FNL.pdf#page=20) — conferência matemática de gaps e Winter. Material pediátrico, requer validação adicional em adultos.
- [Revisão em adultos](https://pmc.ncbi.nlm.nih.gov/articles/PMC10175862/) — déficit hídrico, equação 5.

## Direitos e publicação
Para os sete métodos, a triagem brasileira considera o art. 8º, I, da [Lei 9.610/98](https://www2.camara.leg.br/legin/fed/lei/1998/lei-9610-19-fevereiro-1998-365399-normaatualizada-pl.html), que exclui métodos e conceitos matemáticos em si da proteção autoral. Redação e testes próprios. Sem reprodução de tabelas, interfaces ou código de terceiros. A análise não cobre marcas, patentes, termos específicos ou enquadramento regulatório. Revisões jurídica e clínica pendentes para todos. Manter fora da interface.
