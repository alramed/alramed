# Rodada 73 — equilíbrio ácido-base em adultos

**Decisão** — módulo experimental sem integração à interface. Avaliar as duas funções separadamente. O cálculo do gap usa eletrólitos da mesma amostra. Para Winter, usar dados contemporâneos da gasometria arterial se houver comparação.

## Ânion gap e albumina

Escolha explícita entre Na − (Cl + HCO₃) e Na + K − (Cl + HCO₃), em mmol/L. Com Na 140, Cl 104, HCO₃ 20 e K 4, os resultados são 16 e 20. Conservar o sinal mesmo em valores negativos. O método analítico e a inclusão de K afetam a referência. Sem intervalo local, exibir somente números. A comparação opcional exige limites ordenados, mesma unidade e mesma convenção de K. Aplica-se apenas ao resultado bruto. Os limites dos testes são fictícios.

A correção de Figge acrescenta 0,25 por g/L de déficit de albumina. A referência de 40 g/L segue o painel francês. Com 20 g/L ou 2 g/dL, somam-se 5 mmol/L. Ausência de albumina preserva o gap bruto. O bloqueio acima de 40 g/L limita o protótipo à correção por déficit e não constitui contraindicação clínica. O cálculo não identifica a causa da alteração.

## Winter

Exigir confirmação prévia de acidose metabólica. Para bicarbonato 12 mmol/L, PaCO₂ esperada de 26 mmHg pela expressão 1,5 × HCO₃ + 8, com faixa inclusiva de 24 a 28. PaCO₂ arterial acima ou abaixo pode sugerir, respectivamente, acidose ou alcalose respiratória associada. A comparação isolada não confirma o diagnóstico. Estar na faixa não exclui distúrbios metabólicos simultâneos. Sem PaCO₂, retornar só a previsão. Recusar comparação com pressão venosa ou em kPa.

## Verificação e limites

Executar node review/acid-base-test.cjs. Foram avaliados 21 cenários numéricos e 31 recusas, incluindo limites decimais, unidade de albumina e referência incompatível. Tolerância absoluta de 1e-12 para ruído binário nas comparações. Dados sintéticos. Pendentes plausibilidade fisiológica, identificação de erro de unidade declarada, validação laboratorial externa, revisão médica e análise jurídica e regulatória. Sem autorização comercial.

## Referências
- [Figge et al., 1998](https://pubmed.ncbi.nlm.nih.gov/9824071/) — estudo original da hipoalbuminemia.
- [Painel francês, 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6695455/) — correção com referência de 40 g/L e compensação respiratória.
- [Harmonização de intervalos laboratoriais](https://pmc.ncbi.nlm.nih.gov/articles/PMC5111242/) — variação entre métodos com e sem potássio.
