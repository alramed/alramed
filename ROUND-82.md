# Rodada 82 • Segurança da entrada e da apresentação

O teste reproduziu ReferenceError em referenceRows nas duas versões CKD-EPI. A variável gfr não existia. A exceção interrompia a atualização da tela antes da substituição das referências. A interface agora identifica a unidade da TFG estimada e não classifica estágios automaticamente. Nenhuma fórmula, faixa de entrada ou pontuação foi alterada.

Os cinco formulários numéricos identificam campo, unidade quando aplicável e motivo da rejeição. Os limites do software não definem normalidade clínica. Conferir a unidade original continua indispensável, pois um valor na unidade errada pode estar dentro dos limites aceitos.

## Como reproduzir

Executar npx playwright test tests/safety82.spec.cjs. Abertura sequencial dos 52 formulários com marcador de referência anterior. Nos 15 campos numéricos, testar mínimo, máximo individual, omissão, extremos fora da faixa e meio incremento. Verificar também seleções ausentes, perda da confirmação depois de editar e ausência de pontuação ou faixa ativa em caso de erro.

## Pendências para revisão independente

Para cada fórmula, registrar versão, referência, população, caso sintético, unidade original, resultado esperado calculado independentemente, resultado observado, divergência, responsável e data. Revisar plausibilidade dos limites, combinações incompatíveis dentro da faixa, alertas e arredondamento perto das decisões. Os testes de interface não validam precisão clínica ou adequação para prescrição. Manter o beta educacional e lançamento comercial pendente.

[Referência de unidades e equações para adultos do NIDDK](https://www.niddk.nih.gov/research-funding/research-programs/kidney-clinical-research-epidemiology/laboratory/glomerular-filtration-rate-equations/adults)

### Correção dos testes de regressão

Ajustada a leitura da função de cálculo multilinha e atualizado o formulário simulado usado pelo teste renal. Os dois scripts passaram localmente, incluindo 12 cenários renais de invalidação e os casos existentes de Wells, Katz, PRAM e Robson. Alterações restritas aos testes e a este registro. A revisão clínica independente segue pendente.
