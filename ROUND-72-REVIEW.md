# Rodada 72 — osmolalidade e gap osmolal

**Decisão** — manter em pesquisa, fora da interface. A comparação mostra que a escolha da equação altera o gap. O módulo só calcula gaps pelo protocolo de Iowa e não classifica o resultado.

## Métodos e unidades

Osmolaridade expressa partículas por litro de solução. Osmolalidade usa kg de solvente. As fórmulas aproximam a osmolalidade em mOsm/kg a partir das concentrações laboratoriais. A tonicidade representa o efeito dos solutos sobre a distribuição de água entre compartimentos.

Utilizar Na medido, glicose G e ureia U em mmol/L na mesma amostra. G em mg/dL é dividida por 18. Exigir uma única origem de U. Aceitar diretamente mmol/L, multiplicar ureia em mg/dL por 0,1665 ou dividir BUN em mg/dL por 2,8. Os fatores são aproximados. BUN equivalente em mg/dL = U × 2,8.

| Saída | Cálculo | Interpretação |
|---|---|---|
| Efetiva | 2 × Na + G | Aproximação de tonicidade sem ureia |
| Total convencional | Efetiva + U | Estimativa usada pela JBDS no contexto hiperosmolar |
| Iowa | 2 × Na + 1,15 × G + U | Base específica para o gap |
| Gap bruto | Osmolalidade medida − Iowa | Preservar sinal e precisão |
| Residual | Gap bruto − etanol em mg/dL / 3,8 | Só com etanol medido na mesma amostra |

Exemplo sintético com Na 140, glicose 180 mg/dL, BUN 28 mg/dL e medição de 310 mOsm/kg. Efetiva 290, total 300 e Iowa 301,5. O gap de Iowa é 8,5. Com etanol de 38 mg/dL, o residual é −1,5. O divisor segue a equação 3 de Iowa. O exemplo numérico da própria página usa também uma aproximação diferente. Não misturar coeficientes ou importar intervalos de referência de outros métodos.

## Segurança e viabilidade

O gap pode diminuir após metabolização do álcool tóxico. Resultado baixo ou negativo não exclui intoxicação. Elevação também tem outras causas. Não inferir concentração de substância, conduta ou diagnóstico. Sem etanol informado, o residual fica indisponível. Sem osmolalidade medida, apenas estimativas. O projeto restringe a adultos e exige confirmação de unidades e amostra.

Executar node review/osmolality-test.cjs. Foram testados 26 cenários numéricos e 21 recusas. Ainda faltam limites de plausibilidade, conferência de valores declarados com unidade errada, comparação com amostras reais e validação do método e intervalo local pelo laboratório. Não houve teste de interface.

Código e redação próprios, sem reprodução de tabelas externas. A triagem autoral da rodada 70 permanece preliminar. Antes da oferta comercial, documentar finalidade pretendida, revisar direitos e enquadramento sanitário aplicável e obter avaliação clínica independente. Sem conclusão de dispensa regulatória.

## Referências
- [JBDS, 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10107355/) — osmolalidade total e efetiva.
- [University of Iowa](https://www.healthcare.uiowa.edu/path_handbook/Appendix/Chem/OSMO_GAP.html) — equações 1 a 3.
- [Ureia UV](https://grupokovalent.com.br/wp-content/uploads/2021/12/BL0024-REV16-12-2020-UREIA-UV.pdf) — conversão de ureia.
- [Gallagher e Edwards](https://pmc.ncbi.nlm.nih.gov/articles/PMC6683589/) — limitações toxicológicas.
- [Anvisa](https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/produtos-para-a-saude/manuais/software-como-dispositivo-medico-perguntas-e-respostas/%40%40download/file) — orientação sobre software como dispositivo médico.
