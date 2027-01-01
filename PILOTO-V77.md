# ALRAMED · Preparação do piloto de semiologia

Estado de 01/01/2027. Beta gratuito para exercícios fictícios. As etapas abaixo separam a publicação do software da decisão de lançar uma assinatura.

## Sessão com estudantes

Proposta inicial de cinco voluntários, incluindo alunos antes e durante o internato. Explicar a finalidade, obter concordância e permitir encerrar a sessão. Não registrar nomes, imagens, prontuários, relatos clínicos reais ou credenciais. Observar sem instruir o caminho dos botões.

1. Na tela inicial, encontre o treino de semiologia e abra o caso de Lia. Faça uma pergunta e conclua. Explique o significado de 1 de 4.
2. Revise o que faltou. Revele a resposta, marque um cartão para repetir e reencontre-o.
3. Mude a área para Cardiologia. Responda à primeira questão, localize a justificativa e explique como um erro muda sua fila.
4. Defina sua meta. Em navegador de teste com permissão de estudos, recarregue a página, confira o histórico e apague os dados. Repita sem permissão.
5. Na ficha separada, abra pré-natal em MFC. Use dados fictícios, alterne roteiros, confira o SOAP e abra a impressão em PDF. Verifique se os campos estão legíveis e completos.
6. Pergunte o que o estudante voltaria a usar, o que o confundiu e qual recurso justificaria uma assinatura. Não pedir pagamento.

| Sessão | Dispositivo e navegador | Tarefa | Concluiu sem ajuda | Tempo | Dificuldade | Correção e reteste |
|---|---|---|---|---|---|---|
| A preencher | | | | | | |

Critério proposto para ampliar o piloto: pelo menos quatro de cinco completam cada tarefa sem ajuda. Qualquer perda de texto, persistência sem permissão ou confusão com recomendação assistencial exige correção e novo teste. Incluir iPhone com Safari e Android com Chrome físicos. Verificar teclado, leitor de tela, zoom e retomada sem rede após preparo.

## Revisão antes de ampliar o escopo

- Submeter entrevista, exame, devolutivas e questões ao revisor independente. Conferir se cada resposta decorre do enunciado e se há uma única alternativa correta. Registrar versão, parecer, limites, ajustes e data conforme [protocolo](CLINICAL-VALIDATION-PROTOCOL.md).
- Rodar `node review/neurologia/piloto.mjs` localmente. Revisar a lateralidade, a distinção entre sintomas e exame e as lacunas intencionais. O caso não integra a publicação. Não ampliar especialidades antes da revisão da etapa 6.
- Revisar [matriz de finalidade](REGULATORY-MATRIX.md), [resposta](ANVISA-V67.md), direitos de cada instrumento, termos e privacidade. A [minuta](CONSULTA-COMPLEMENTAR.md) continua sem envio. Não apresentar o beta como autorizado para assistência.
- Conferir exclusão local, isolamento da conta, ausência de segredos, atualização offline e testes do GitHub. Reverter o commit caso ocorra regressão grave, avançar a versão do cache e repetir os testes.

## Ensaio de assinatura

Hipótese de oferta: preservar o beta gratuito e avaliar trilhas adicionais, simulados e relatórios por período em um plano futuro. Sem preço definido ou recursos bloqueados. Validar a proposta com os estudantes.

- Node 24. Execute `node billing/sandbox.mjs planos` e `node --test billing/sandbox.test.mjs`. Os testes usam respostas sintéticas, sem rede.
- Para o [ambiente de testes](https://docs.stripe.com/testing), configurar STRIPE_TEST_KEY e STRIPE_TEST_PRICE somente no ambiente local com chave de teste e preço recorrente de teste. Nunca colar chaves em código, navegador ou Git. Usar apenas dados fictícios.
- Executar `node billing/sandbox.mjs criar`, abrir a URL de teste e conferir com `node billing/sandbox.mjs consultar ID_DA_SESSAO ID_DA_TENTATIVA`. A volta ao site não concede acesso. Repetir com cancelamento. [Criação](https://docs.stripe.com/api/checkout/sessions/create) e [consulta](https://docs.stripe.com/api/checkout/sessions/retrieve).
- Antes de qualquer venda, validar custos, licenças, obrigações, atendimento, cancelamento e estorno. Implementar backend autenticado com controle de acesso, notificações verificadas, reconciliação e tratamento de renovação e inadimplência. Não trocar a chave do piloto por uma chave de produção.

## Convite em rascunho

Você lembra de perguntar quando o sintoma começou? Na ALRAMED, pratique uma entrevista fictícia, confira o que deixou de explorar e transforme essas lacunas em revisão. Experimente o beta gratuito em Meus estudos e conte onde teve dificuldade. Não compartilhe informações de pacientes. @alramed_
