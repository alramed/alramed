# Rodada 80 — decisão regulatória para o Brasil

**08/12/2026 · versão examinada 11d4892 · análise preliminar, sem manifestação da Anvisa**

**Recomendação imediata** — adiar a exploração comercial e não promover nem utilizar a versão pública para atendimento individual. Priorizar a consulta sanitária também sobre o acesso gratuito já existente. Até esclarecer esse uso, recomendo restringir os fluxos que orientam conduta a cenários fictícios ou retirá-los temporariamente da distribuição aberta. Isto é uma medida de prudência proposta. Não houve alteração da interface, interrupção do acesso, protocolo de consulta ou declaração de irregularidade pela autoridade.

## O que a versão examinada faz

A aplicação web funciona também offline. A interface combina aviso de beta educacional com chamada para avaliação clínica e estratificação de risco. Admite entradas livres, não exige que sejam fictícias e produz resultados individuais. No caminho PERC há mensagem que considera a possibilidade de dispensar investigação adicional. Ottawa retorna critério para radiografia. PRAM gradua gravidade respiratória, HEART apresenta risco e PHQ-9 gera alerta específico. O aviso de supervisão profissional e a introdução manual de dados, isoladamente, não resolvem o enquadramento.

A [matriz das 52 funções](REGULATORY-MATRIX.md) identifica 39 prioridades A, 12 B e uma C. Essa divisão serve para organizar a consulta. Não equivale a 39 dispositivos regulados nem a 52 petições. As 20 ferramentas suspensas e os protótipos fora do pacote público não integram esta avaliação. Se voltarem, reavaliar o escopo.

## Base e limites

1. A [RDC 657/2022](https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1696&cod_modulo=134&numeroAto=00000657&orgao=RDC%2FDC%2FANVISA%2FMS&seqAto=000&tipo=RDC&valorAno=2022), arts. 1º, 2º, VII, 4º e 5º, abrange software com indicação médica própria, inclusive em serviço por assinatura. Não há exclusão geral por gratuidade. A exceção para desenvolvimento interno exclusivo de serviço de saúde, nas condições do art. 5º, não corresponde à distribuição aberta. Considerar também a entrega ao consumo prevista no art. 12 da [Lei 6.360/1976](https://www.planalto.gov.br/ccivil_03/leis/l6360.htm), em conjunto com o regime específico de notificação, registro ou dispensa.
2. A [lista de produtos não regularizados](https://www.gov.br/anvisa/pt-br/setorregulado/regularizacao/produtos-para-saude/produtos-nao-regulados) inclui simulador de funções fisiológicas para ensino. Não foi identificada dispensa geral para bibliotecas interativas de escores. O art. 1º, § 2º, IV, oferece hipótese a verificar para Robson se restrito à auditoria epidemiológica sem finalidade diagnóstica ou terapêutica. A classificação de um parto individual requer esclarecer esse limite.
3. As [perguntas e respostas da Anvisa](https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/produtos-para-a-saude/manuais/software-como-dispositivo-medico-perguntas-e-respostas), itens 34, 66 e 67, distinguem cálculo simples, dose e prognóstico automatizado. São orientações de 2022, com referências antigas. Para classificação, aplicar a RDC 751/2022 e alterações pertinentes. O projeto não demonstrou cálculo automático de dose. Ainda assim, a finalidade de estimar função fisiológica ou interpretar prognóstico merece análise.
4. A revisão da RDC 657 consta na [agenda 2026–2027, tema 5.11](https://www.gov.br/anvisa/pt-br/acessoainformacao/acoeseprogramas/planejamento-estrategico/planos-de-gestao-anual/PGA2026_versao0.pdf/%40%40display-file/file#page=39). Uma agenda não revoga norma. Não identifiquei substituição publicada nas fontes consultadas. Reconfirmar o texto consolidado e os códigos antes do protocolo.

## Classe e via de regularização

Primeiro determinar se é dispositivo médico. Para software enquadrado, a [RDC 751/2022, Anexo I, regra 11](https://www.gov.br/anvisa/pt-br/assuntos/produtosparasaude/temas-em-destaque/arquivos/2024/rdc-751-2022-en.pdf/%40%40download/file#page=28) e o [manual da Anvisa, p. 184](https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/produtos-para-a-saude/manuais/manual-regularizacao-gquip#page=184) orientam a análise.

| Finalidade e efeito da decisão | Classe em hipótese | Via |
|---|---|---|
| Demais SaMD, sem regra mais específica ou rigorosa | I | Notificação |
| Informação usada para decisão diagnóstica ou terapêutica, sem as consequências agravantes | II | Notificação |
| Decisão capaz de levar a deterioração grave ou intervenção cirúrgica | III | Registro |
| Decisão capaz de causar morte ou deterioração irreversível | IV | Registro |

Monitoramento fisiológico é em regra classe II, chegando à III para parâmetros vitais cujas variações possam representar perigo imediato. Inserção pontual de um sinal vital não comprova monitoramento. Para cada módulo descrever a decisão de destino, o erro previsível, o papel da informação e a consequência. A gravidade da doença por si só não fixa classe. Em produto único, avaliar a regra aplicável mais rigorosa. Separação em abas não demonstra independência de produtos. Confirmar com a Anvisa o agrupamento e eventual incidência de regras específicas para interpretação de exames.

## Duas rotas viáveis para avaliação

**Ensino** — preservar Wells, PRAM, Katz e Robson com vinhetas fictícias predefinidas, respostas comentadas e exercícios. Retirar dessa edição a entrada irrestrita de casos reais, o direcionamento individual de exames e alegações assistenciais. Separar distribuição, cache, divulgação e testes. Confirmar que URLs antigas e dispositivos reconectados não reabrem o fluxo anterior. Uma mudança apenas de linguagem é insuficiente. O modelo educacional pode ser remunerado em tese, sujeito à finalidade efetiva, licenças e demais obrigações. Não há dispensa confirmada.

**Assistência** — definir fabricante, indicação, público, ambiente, exclusões, módulos, consequências de erro e limites de uso. Verificar licença sanitária local, AFE, responsável legal e técnico, boas práticas e regularização do produto. Para I/II, formulário e dossiê mantido pela empresa. Para III/IV, relatório técnico submetido e requisitos de certificação de boas práticas, conforme [manual, cap. III](https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/produtos-para-a-saude/manuais/manual-regularizacao-gquip#page=76). O protocolo de CBPF pode instruir o pedido nas condições aplicáveis, sem equivaler à concessão. Confirmar autorização publicada antes da exploração do produto regulado. Ver [notificação](https://www.gov.br/anvisa/pt-br/setorregulado/regularizacao/produtos-para-saude/notificacao/notificacao-de-produtos-para-saude/) e RDC 657, arts. 7º a 17 e 24.

Preparar rastreabilidade de requisitos e versões, evidência científica, validação analítica e clínica, usabilidade, segurança cibernética, rotulagem e instruções. Avaliar atualizações antes do deploy e manter processo de incidentes, tecnovigilância e recolhimento de versões offline. Os testes automatizados não substituem a avaliação clínica da [RDC 848/2024](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2024/norma-sobre-requisitos-de-seguranca-para-dispositivos-medicos-entra-em-vigor).

## Orçamento sem presumir a classe

| Componente | Como apurar |
|---|---|
| Taxa federal do produto | Confirmar na [consulta de assuntos](https://www.gov.br/anvisa/pt-br/sistemas/assuntos-de-peticao) o código 80272 (notificação de software I/II) ou 80274 (registro). Conferir situação atual e porte reconhecido. |
| Empresa | Consultar custo de AFE e vigilância sanitária do município ou estado competente, conforme atividade. Orçar responsável técnico e sistema de qualidade. |
| Certificação e evidências | Verificar CBPF conforme classe. Cotar validação independente, testes de usabilidade, documentação, licenças e segurança. |
| Recorrência | Separar suporte, monitoramento, renovações aplicáveis, atualizações e revisão de incidentes. |

O custo inicial é a soma das taxas aplicáveis por petição e estabelecimento, implantação e validação. Não somar 80272 e 80274 para o mesmo enquadramento nem multiplicar automaticamente por 52. Sem porte reconhecido, local de fabricação confirmado, classe, agrupamento e cotações, não foi possível fechar valor em reais. Não houve gasto ou emissão de guia. Fontes: [códigos específicos](https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/produtos-para-a-saude/formularios-1/codigos-de-assuntos-peticionamento.pdf#page=3) e [TFVS](https://www.gov.br/anvisa/pt-br/acessoainformacao/perguntasfrequentes/administrativo/taxas/informacoes-gerais).

## Próxima decisão

Preencher a [minuta para consulta](ANVISA-CONSULTA.md) e o formulário oficial do art. 19 com identificação do responsável, exemplos e telas. Confirmar com o órgão a situação da versão gratuita antes de ampliar a distribuição. O parecer não atesta existência ou ausência de regularização em nome de terceiro. O projeto não forneceu número de processo ou de regularização.
