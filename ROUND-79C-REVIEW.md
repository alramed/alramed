# Rodada 79-C — conservação de cinco ferramentas prioritárias

**08/12/2026 · Base 68abdcc · Brasil**

Manter em avaliação as cinco implementações. Esta rodada não mudou a oferta pública provisória, não retirou funcionalidades e não criou uma edição comercial. Permanecem pendentes a procedência dos textos brasileiros, a revisão clínica independente e a decisão comercial. O cadastro de 52 ativas e 20 suspensas continua válido. As restrições da [rodada anterior](ROUND-79B-REVIEW.md) permanecem para a primeira oferta paga enquanto não forem satisfeitas as condições abaixo.

## Decisões e alternativas sem aquisição de licença

### Wells para TEP

A soma dos sete componentes e o corte acima de quatro podem ser testados com código próprio. A [tabela 12.4 de Bashal](https://www.ncbi.nlm.nih.gov/books/NBK585742/table/ch12.Tab4/) é uma fonte candidata em capítulo CC BY 4.0. O material recuperado não permite fechar a cadeia de direitos de cada item. O [painel LOINC](https://loinc.org/89546-6/panel) registra uso com permissão de terceiro. Tal registro não prova que toda implementação aritmética precise dessa licença. Conferir os créditos da tabela, a descrição clínica e o corte binário com a [validação clínica](https://pubmed.ncbi.nlm.nih.gov/16403929/) e a [NG158, tabela 2](https://www.nice.org.uk/guidance/ng158/chapter/recommendations). Manter o limite de imobilização superior a três dias na versão atual. Próximo passo: documentar a criação dos enunciados em português ou pedir autorização específica para reprodução. Alternativa externa: link simples para a publicação clínica.

### Wells para TVP

O [capítulo de Bashal, tabela 12.3](https://www.ncbi.nlm.nih.gov/books/NBK585742/table/ch12.Tab3/) indica licença CC BY 4.0 com ressalva sobre créditos de terceiros. A tabela menciona repouso por mais de três dias. O ALRAMED segue a [NG158, tabela 1](https://www.nice.org.uk/guidance/ng158/chapter/recommendations), com três dias ou mais. Exemplo de controle: sem cirurgia, no terceiro dia exato e com um ponto pelos demais critérios, a troca dessa condição mudaria o total de dois para um, atravessando o corte binário. Não substituir a versão automaticamente. O [estudo em trauma](https://pmc.ncbi.nlm.nih.gov/articles/PMC4898382/) não resolve a diferença populacional. Manter o módulo aritmético da 79-B em pesquisa e verificar cada definição contra a [publicação de Wells](https://pubmed.ncbi.nlm.nih.gov/14507948/). Alternativa externa: link bibliográfico para Wells. Se houver reutilização de conteúdo NICE, consultar o [regime internacional](https://www.nice.org.uk/reusing-our-content/nice-uk-open-content-licence).

### PRAM

A [ficha institucional do CHU Sainte-Justine](https://www.chusj.org/CORPO/files/32/32ba0b8c-4894-4d8e-87ca-a46e4c0924a5.pdf) traz aviso de autoria de Ducharme de 2000. A [GINA 2026](https://ginasthma.org/2026-gina-strategy-report/) exige aprovação para exploração comercial dos materiais indicados. Remover a referência à GINA não resolve a origem da ficha. Consultar a equipe autora sobre autorização gratuita para versão digital brasileira e sobre quem pode concedê-la. Separar os alertas pediátricos do conteúdo da escala, sem suprimir salvaguardas na revisão. Manter o [protótipo](review/pram-candidate.cjs) separado do site. Alternativas externas: [validação de Ducharme](https://pubmed.ncbi.nlm.nih.gov/18346499/) e [treinamento indicado pelo hospital](https://enseignement.chusj.org/PRAM-EN), sujeito à disponibilidade e aos termos da página. O aviso de autoria não prova cobrança.

### Katz

[Lino et al., 2008](https://doi.org/10.1590/S0102-311X2008000100010) documentam a adaptação transcultural brasileira. O código atual soma atividades independentes de zero a seis. Não se comprovou equivalência integral com a versão brasileira, sobretudo quanto a instruções, auxílio parcial e direção da pontuação. A [ficha Hartford](https://hign.org/sites/default/files/2020-06/Try_This_General_Assessment_2.pdf) autoriza a distribuição integral nas condições educacionais sem fins lucrativos indicadas. Não transferir essa permissão a um aplicativo pago. Solicitar aos autores e à revista a identificação do titular da tradução e o escopo digital. Alternativa externa: o DOI brasileiro. Uma contagem de atividades sem os critérios validados não deve ser promovida como a versão brasileira validada.

### Robson

Priorizar a preservação da lógica em código próprio. [Bolognani et al., 2018](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0192997) publicaram estudo brasileiro com licença de atribuição. Verificar créditos de cada elemento antes de adaptar. O [estudo que descreve inclusive 5.1 e 5.2](https://pmc.ncbi.nlm.nih.gov/articles/PMC7594350/) usa CC BY-NC 4.0 e não oferece autorização comercial pela licença padrão. O algoritmo atual distingue 2a/2b, 4a/4b e 5.1/5.2. Para a primeira versão comercial, considerar exibição de apenas dez grupos principais após validação, preservando internamente a distinção dos subgrupos para pesquisa. Não transcrever tabelas ou fluxogramas do [manual OMS](https://www.who.int/publications/i/item/9789241513197) sem base aplicável. Usar o próprio manual como referência externa ou consultar o [canal oficial de permissões](https://www.who.int/about/policies/publishing/permissions).

## Critérios de liberação e custo

A [Lei 9.610/1998, arts. 7º, 8º, I, 29 e 31](https://www2.camara.leg.br/legin/fed/lei/1998/lei-9610-19-fevereiro-1998-365399-normaatualizada-pl.html) diferencia o método em si da expressão protegida. A [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br) admite uso comercial dentro do objeto licenciado, com autoria, fonte, licença e indicação das alterações. Verificar ressalvas de terceiros. A [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.pt-br) restringe o uso comercial. Não presumir que a gratuidade da interface resolva a finalidade do projeto.

Nenhum preço específico foi confirmado para a versão pretendida das cinco ferramentas. Não houve despesa, solicitação enviada ou licença adquirida. Para cada item, registrar o material exato, versão, titular, licença ou justificativa de autoria independente, condições de distribuição, revisão clínica, data e commit. Manter as minutas abaixo sem envio até autorização. Links externos são propostas de navegação para páginas de origem, sem incorporação, cache, cópia, parâmetros de pacientes ou endosso. Antes de ativá-los verificar disponibilidade, termos de hiperlink e acessibilidade. Não se certificou permissão individual para integração externa.

## Minutas de consulta gratuita

**Wells, PRAM e Robson — individualizar por obra e titular**

> Dear rights team, ALRAMED is a Brazilian medical calculator project. We would like to confirm who controls the rights to [exact version and items]. May we implement those items in Brazilian Portuguese, using our own code and layout, in a free and a future commercial web application with offline caching and a public source repository? Would you grant royalty-free permission for these uses? Please specify required attribution, permitted adaptations, territory, duration, restrictions and any third-party exclusions. If a fee applies, please provide a quotation only. This request does not authorize a purchase.

**Katz — autores e edição brasileira**

> Prezados, solicitamos identificar o titular dos direitos da adaptação brasileira publicada em 2008 e esclarecer se é permitida a apresentação digital dos seis domínios e respectivos critérios em português no ALRAMED, inclusive em versão comercial, com acesso offline e código público. É possível conceder autorização gratuita por escrito? Solicitamos informar a referência obrigatória, limites de adaptação, prazo, território e eventuais direitos de terceiros. Caso exista cobrança, solicitamos apenas orçamento, sem contratação.

## Controle automatizado

O [teste de preservação](review/preservation-test.cjs) exercita a função atual de cálculo com controles simulados. São 128 combinações Wells–TEP, 1.024 Wells–TVP, 192 PRAM, 64 Katz e 288 Robson. Das 288, 120 são recusadas pelas regras atuais e 168 produzem saída, cobrindo 13 rótulos. Há ainda cinco controles sem confirmação. Foram fixadas as duas condições temporais de Wells no teste. Estes resultados verificam compatibilidade funcional, sem validar direitos, adequação de cada cenário clínico ou desempenho diagnóstico.

Executar `node review/preservation-test.cjs` e `npm test -- --project=regressions`. Nenhum objeto clínico foi alterado nesta rodada.
