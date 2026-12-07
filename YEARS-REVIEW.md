# YEARS — proposta de automatização (não publicada)

Fonte primária consultada: https://pubmed.ncbi.nlm.nih.gov/28549662/ (Van der Hulle et al., 2017). Validação externa: https://www.jthjournal.org/article/S1538-7836%2822%2903769-2/fulltext . A unidade FEU deve ser confirmada no método laboratorial e fonte integral antes de publicação. Não aplicar automaticamente a gestantes, instáveis ou populações não elegíveis.

```js
(n,dd)=>Number.isInteger(n)&&n>=0&&n<=3&&typeof dd==="number"&&Number.isFinite(dd)&&dd>=0?dd<(n===0?1000:500):null
```

Casos executados em memória: [[0,999,true],[0,1000,false],[1,499,true],[1,500,false],[2,500,false],[3,0,true]]; entradas inválidas null, vazio, NaN, negativo e infinito rejeitadas. Resultado booleano representa apenas atingir limiar do algoritmo, não diagnóstico. Integração UI, elegibilidade, confirmação de unidades e revisão médica pendentes.
