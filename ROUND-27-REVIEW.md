# Rodada 27 — propostas não publicadas

YEARS: estudo original https://pubmed.ncbi.nlm.nih.gov/28549662/; unidade FEU explicitada em https://www.ekjm.org/upload/kjm-2026-101-5-255.pdf tabela 2; diretriz AHA/ACC 2026 seção 3.1.1 e figura 1 https://doi.org/10.1161/CIR.0000000000001415. Restringir a adultos não gestantes, estáveis, probabilidade pré-teste não alta e sem anticoagulação terapêutica prévia; confirmação de ensaio apropriado. Não combinar ajuste etário com versão original. A elegibilidade booleana é uma entrada pré-avaliada, não uma avaliação automática.

PSI: figura 1 original https://www.nejm.org/doi/pdf/10.1056/NEJM199701233360402?articleTools=true#page=4 confirma idade ≤50 e ausência dos dez fatores. Ordem flags: neoplasia, insuficiência cardíaca, doença cerebrovascular, renal, hepática, alteração mental, FC ≥125, FR ≥30, PAS <90, temperatura <35 ou ≥40. Retorno true indica classe I; false indica necessidade da etapa 2, não classe II automática. Limites 18–120 são restrição do software. Não determina alta. Conferir tabela 2 e direitos de reprodução antes da integração.

```js
const years = (n,dd,eligible,unit)=>eligible===true&&unit==="FEU ng/mL"&&Number.isInteger(n)&&n>=0&&n<=3&&typeof dd==="number"&&Number.isFinite(dd)&&dd>=0?{threshold:n===0?1000:500,below:dd<(n===0?1000:500)}:null;
const psiClassI = (age,flags)=>Number.isInteger(age)&&age>=18&&age<=120&&Array.isArray(flags)&&flags.length===10&&flags.every(x=>typeof x==="boolean")?age<=50&&!flags.some(Boolean):null;
```

23 verificações executadas em memória: 8 YEARS e 15 PSI. Não são testes de interface nem validação clínica. Nenhuma alteração ao index público. Revisão independente pendente.
