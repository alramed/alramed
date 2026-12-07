# Rodada 71 — sódio corrigido na hiperglicemia

**Decisão:** manter em pesquisa. Implementação aritmética viável, escolha clínica e publicação pendentes. Nenhum método pré-selecionado.

## Evidência
- [Ing et al., 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7479837/) explicam a derivação de Katz e a formulação de Al-Kudsi. O modelo pressupõe equilíbrio sem outras mudanças de água e solutos. Diurese osmótica e reposição modificam a evolução real.
- [Hillier et al., 1999](https://pubmed.ncbi.nlm.nih.gov/10225241/) observaram, em seis voluntários saudáveis, uma inclinação média de 2,4. Até 400 mg/dL, 1,6 teve bom desempenho. Acima desse ponto a relação foi não linear. Não implementar 4,0 automaticamente nem aplicar essa inclinação a todo o intervalo.
- [Consenso internacional de 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11343900/) descreve aumento esperado de 1,6 mmol/L de sódio para queda de 100 mg/dL de glicose durante reposição inicial. Esse contexto dinâmico não determina um fator universal para uma amostra isolada.
- [JBDS, 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10107355/) usa 2,4 em exemplo de estado hiperglicêmico hiperosmolar. O exemplo ultrapassa o escopo do protótipo.

## Especificação experimental
Na estimado em mmol/L = Na medido + fator × (glicose em mg/dL − 100)/100. Para Na monovalente, mEq/L e mmol/L coincidem numericamente. Glicose em mmol/L é multiplicada por 18, aproximação convencional. Sem arredondamento antes das comparações. Por isso 22,2 mmol/L equivale a 399,6 mg/dL e 22,3 a 401,4. A referência de 100 não define diagnóstico.

Exigir adulto, coleta pareada, unidades conferidas e método explícito. O intervalo fechado de 100 a 400 mg/dL é uma restrição de engenharia, sem pretensão de limite clínico validado. Acima dele o protótipo não gera estimativa, inclusive em muitos casos de crise hiperosmolar. Não inferir tonicidade, diagnóstico, fluido ou dose. A estimativa não substitui sódio medido, osmolalidade e reavaliação seriada.

## Verificação
Executar node review/sodium-test.cjs. Cinco glicemias × dois métodos × duas unidades de cada analito, mais 18 recusas. Casos sintéticos. Ainda faltam limites de plausibilidade do sódio, avaliação de interferências laboratoriais, detecção de erros de unidade declarada, validação externa e revisão clínica e jurídica. Sem integração à interface.
