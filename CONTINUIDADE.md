# ALRAMED · Continuidade do projeto

**24 de dezembro de 2026 · Beta educacional v56 · Campos por tipo de consulta em SOAP**

[Repositório](https://github.com/alramed/alramed) · [Site](https://alramed.github.io/alramed/) · [Piloto](https://alramed.github.io/alramed/piloto/) · [Testes e publicação do piloto](https://github.com/alramed/alramed/actions/runs/49576463035)

## Para iniciar um novo chat

Copie o pedido abaixo para continuar o Workspace Clínico.

> Continue o desenvolvimento de alramed/alramed. Leia https://github.com/alramed/alramed/blob/main/CONTINUIDADE.md e confira o estado atual da branch main. Leia workspace/README.md e verifique a revisão pendente da etapa 6 antes de ampliar especialidades. A etapa 7 está implementada nos pilotos. A etapa 8 foi testada com regras locais. Mantenha a anamnese em branco separada do simulador. Priorize a escrita da anamnese e mantenha casos prontos no simulador. Preserve as decisões científicas e de licenciamento, use apenas serviços gratuitos e faça testes direcionados. Atualize o documento ao concluir a rodada e informe o que foi testado e publicado.

A base desta revisão é o [commit 67026dd](https://github.com/alramed/alramed/commit/67026dd7250c5ad3afb887933d5fc7168dd0ae36). Em caso de divergência, confira o código e os registros posteriores antes de repetir trabalho. A v56 identifica a biblioteca e seu cache. O piloto tem publicação separada no mesmo site.

## Prioridade atual · Workspace Clínico

**16/12/2026 · Etapa 1 de 12 concluída internamente.** [Plano, decisões e critérios de entrega](workspace/README.md). O núcleo em workspace/session.mjs trabalha em memória com um roteiro fictício, dois modos, revisão, descarte e seleção de competências para estudo. Sete testes locais com Node passaram. Sem interface pública, armazenamento da consulta, IA, pagamento, integração com a conta ou gravação em Meus Estudos. O [site v35](https://github.com/alramed/alramed/actions/runs/49907064622) permanece publicado sem alterações.

**16/12/2026 · Etapa 2 · v36.** [Workspace Clínico](https://alramed.github.io/alramed/workspace/) acessível pela página inicial e menu lateral, sem cadastro. Clínica Médica, caso fictício, dois modos, cinco etapas com sete campos, revisão e sugestões temporárias. O progresso mede campos definidos. Sem persistência da consulta. Confirmar saída no aplicativo quando o treino tiver registros. A recarga descarta os dados. CSP conferida e cache v36. Sete testes de núcleo e 33 testes locais no Chromium passaram, incluindo recarga offline após preparo, rotação simulada, histórico e descarte. Verificar browser-tests e publish do último commit. Testes físicos pendentes.

**16/12/2026 · Etapa 3 · v37.** [Publicação da v36 confirmada](https://github.com/alramed/alramed/actions/runs/49938395093). Modelo de anamnese geral para caso fictício de adulto, com 41 campos em nove seções, incluindo 12 itens de revisão de sistemas e um campo geral de exame físico. Relato por seção, revisão antecipada, edição direta e devolutiva dos quatro objetivos de entrevista sem pontuação. Distinguir omissão declarada, pendência, desconhecimento e dado ausente no caso. Referências e limites em workspace/README.md. Sem persistência. Passaram oito testes do núcleo e 14 testes locais Playwright no Chromium. Verificação das nove seções em 320 px simulados. Cache v37. Conferir browser-tests e publish da versão mais recente.

**16/12/2026 · Etapa 4 · v38.** [Publicação da v37 confirmada](https://github.com/alramed/alramed/actions/runs/49945021890). Exame físico interativo na oitava seção. São 58 campos no total, incluindo seis medidas e 12 itens de exame. O caso fictício separa achados disponíveis e itens não examinados. Revisão de transcrição, sem presumir normalidade ou interpretar valores. Sessão em memória. Passaram 10 testes do núcleo e 15 testes locais no Chromium (Workspace, privacidade e PWA). CSP verificada. Conferir browser-tests e publish do último commit.

**17/12/2026 · Etapa 5 · v39 · Workspace 1.0 educacional.** [Publicação da v38 confirmada](https://github.com/alramed/alramed/actions/runs/49959705921). Prévia na revisão e na conclusão. Impressão local e opção de salvar PDF conforme o navegador. Completo, resumo com contagem de pendências, SOAP com plano de estudo e checklist sem respostas. Sem envio ou persistência. Passaram 10 testes do núcleo e 16 testes locais no Chromium. Conferidos quatro PDFs de teste em A4, isolamento do checklist e texto longo. Conferir browser-tests e publish do último commit. Pendentes testes em aparelhos físicos e revisão clínica independente.

**17/12/2026 · Etapa 6 em andamento · v40.** [Publicação da v39 confirmada](https://github.com/alramed/alramed/actions/runs/50069686242). Primeiro modelo direcionado de Cardiologia, caso fictício de palpitações, 61 campos e seis objetivos. Clínica Médica preservada com 58 campos. Revisão, sugestões temporárias e quatro modelos de documento por caso. Referências e limites em workspace/README.md. Passaram 11 testes de núcleo e 17 testes locais no Chromium. Conferidos os quatro PDFs de Cardiologia e as nove seções em 320, 390, 768 e 1280 px simulados. Conferir browser-tests e publish da v40.

**17/12/2026 · Etapa 6 em andamento · v41.** [Publicação da v40 confirmada](https://github.com/alramed/alramed/actions/runs/50093346173). Autorrevisão dos seis objetivos de Cardiologia e quatro de Clínica Médica. Ao concluir, abrir o objetivo e escolher Conferir com o caso. Relato e exame separados, explicações fora dos documentos, sem avaliação automática. Passaram 11 testes do núcleo e 18 testes locais no Chromium, incluindo modo livre em 320 px simulados e descarte. Verificar browser-tests e publish da v41.

**17/12/2026 · v42 · Prática dirigida nos dois pilotos.** [Publicação da v41 confirmada](https://github.com/alramed/alramed/actions/runs/50110817003). A partir de omissões explícitas, o estudante pode escolher competências e praticar com oito exercícios autorais, conferir respostas e repetir pendências da rodada. Sem nota, persistência, integração com a conta ou alteração dos documentos. Passaram 12 testes de núcleo e 19 locais no Chromium, incluindo repetição seletiva em 320 px simulados. CSP conferida. Conferir browser-tests e publish da v42.

**17/12/2026 · v43 · Retomada local de estudos.** [Publicação da v42 confirmada](https://github.com/alramed/alramed/actions/runs/50128067936). Integração parcial da etapa 7 nos pilotos atuais. Oito exercícios adicionais para retomada. A autorização de estudos e a seleção explícita permitem salvar apenas identificadores de competências, versão e marcações locais. Sem dados de consulta ou integração com a conta. Exclusão individual, geral e por retirada da permissão. Política e CSP atualizadas. Passaram 13 testes de núcleo e 27 locais no Chromium, incluindo revogação entre abas. Conferir browser-tests e publish da v43.

**17/12/2026 · v44 · Etapa 7 implementada nos dois pilotos.** [Publicação da v43 confirmada](https://github.com/alramed/alramed/actions/runs/50169088219). Perguntas condicionais por situação marcada, atalhos relacionados no modo guiado e seletor de pendências na ficha e na revisão em ambos os modos. Sem interpretação do texto ou preenchimento dos destinos. Integração opcional de estudos preservada. Passaram 14 testes de núcleo e 26 locais no Chromium. Nove seções de Cardiologia verificadas em 320, 390, 768 e 1280 px simulados. CSP conferida. Conferir browser-tests e publish da v44.

**17/12/2026 · v45 · Etapa 8 em protótipo.** [Publicação da v44 confirmada](https://github.com/alramed/alramed/actions/runs/50172938279). Organizador local com rótulos explícitos, original e edição, classificação manual, lacunas por seção, alertas de destino repetido e proteção de respostas. Aplicação individual apenas em campos de texto da história e síntese. Sem IA generativa, inferência clínica, persistência ou envio. Passaram 16 testes de núcleo e 27 testes locais no Chromium, incluindo revisão e descarte. Verificação visual em 320, 390, 768 e 1280 px simulados. CSP conferida. Verificar browser-tests e publish da v45.

**18/12/2026 · v46 · Etapa 8 em protótipo.** [Publicação da v45 confirmada](https://github.com/alramed/alramed/actions/runs/50176913541). Conferência antes da conclusão, alertas de preenchimento, comparação da linha de origem com a aplicação e o registro atual. Desfazer por campo com confirmação e proteção de edição manual. Histórico em memória, descartado ao concluir ou sair. Sem IA generativa. Passaram 18 testes do núcleo e 28 locais no Chromium. Conferidos quatro PDFs e larguras simuladas de 320, 390, 768 e 1280 px. CSP verificada. Conferir browser-tests e publish da v46.

**18/12/2026 · v47 · Etapa 8 em protótipo.** [Publicação da v46 confirmada](https://github.com/alramed/alramed/actions/runs/50412339053). Sugestões opcionais por frase sem rótulo, uma ideia por linha. Regras locais, indicação da origem, recusa e edição manual. Sem IA generativa ou envio. Amostra de desenvolvimento com 40 frases por roteiro, 42 sugestões esperadas e 38 escolhas manuais, sem divergências após ajustes. Segunda amostra de 16 frases por roteiro sem reajuste das regras, com oito sugestões corretas e oito escolhas manuais por roteiro, incluindo duas frases não reconhecidas. Passaram 20 testes do núcleo e 29 locais no Chromium. Sem validação independente. CSP verificada. Conferir browser-tests e publish da v47.

**19/12/2026 · v48 · Etapa 8 em protótipo.** [Publicação da v47 confirmada](https://github.com/alramed/alramed/actions/runs/50419161563). Separação manual na prévia do organizador com Enter entre ideias. Conteúdo conferido antes de criar trechos, origem preservada em memória e confirmação, edição ou descarte individual. Sem IA generativa nem transmissão. Passaram 21 testes de núcleo e 30 testes locais no Chromium, incluindo uso offline após preparo. Conferidos os quatro PDFs de Cardiologia e larguras simuladas de 320, 390, 768 e 1280 px. CSP conferida. A primeira execução não publicou por excesso de largura no WebKit móvel. Ajustado o organizador em telas estreitas e repetidos três testes direcionados no Chromium. Conferir browser-tests e publish do último commit da v48.

**19/12/2026 · v49 · Etapa 8 em protótipo.** [Publicação da v48 confirmada](https://github.com/alramed/alramed/actions/runs/50555242932). Quinto modelo de documento com parágrafos por seção, conferência da origem e retorno ao campo na revisão. Só usa registros da ficha. Mantém as incertezas e conta pendências sem inferir negativas. Organização local por regras, sem IA generativa ou transmissão. Passaram 22 testes do núcleo e 31 no Chromium, incluindo uso offline. PDFs fictícios de uma e duas páginas conferidos no Chromium, com larguras de tela simuladas de 320 a 1280 px. Cache v49. Conferir browser-tests e publish.

**20/12/2026 · v50 · Etapa 9 em protótipo.** [Publicação da v49 confirmada](https://github.com/alramed/alramed/actions/runs/50561709925). Etapa 8 conferida nos dois pilotos, com regras locais e revisão humana, sem IA generativa. Opção Entrevistar paciente virtual nos modos Guiado e Livre, com perguntas roteirizadas, conversa temporária e revisão por seção, sem nota ou preenchimento automático. Passaram 22 testes do núcleo e 33 testes locais no Chromium, incluindo offline. Conferidas as 33 perguntas em 320 px simulados e 20 prévias e respectivos PDFs dos cinco modelos antes e depois da conclusão. Nenhuma fala foi copiada automaticamente e ficaram de fora os trechos recusados, desfeitos ou substituídos. Descarte conferido. Cache v50. Conferir browser-tests e publish.

**20/12/2026 · v51 · Usabilidade.** [Publicação da v50 confirmada](https://github.com/alramed/alramed/actions/runs/50638412802). O usuário relatou excesso de informação, dificuldade de entender o fluxo e insatisfação visual. A entrada separa Escrever uma anamnese e Entrevistar um paciente. A ficha começa com uma pergunta e um campo aberto. Seções, pendências, dicas, organização de notas e documentos ficam em menus. A revisão lista só as seções com registro. Sem expansão clínica. Passaram 22 testes do núcleo e 34 locais no Chromium, incluindo offline, navegação e descarte. Conferência visual em larguras simuladas de 320, 390 e 820 px. Cache v51. Conferir browser-tests e publish.

**21/12/2026 · v52 · Usabilidade.** [Publicação da v51 confirmada](https://github.com/alramed/alramed/actions/runs/50645077881). As 33 perguntas dos dois roteiros oferecem acesso direto ao campo sugerido quando as dicas estão ativas. A fala acompanha a escrita, sem preenchimento automático. Voltar às perguntas recupera o foco. Botões identificam a próxima seção e a revisão com PDF. Voltar à ficha recupera a seção e os campos abertos. Conferidos 33 atalhos a 320 px simulados e 10 PDFs no Chromium. Nenhuma fala copiada automaticamente. Passaram 22 testes do núcleo e 35 locais no Chromium. Cache v52. Conferir browser-tests e publish.

**21/12/2026 · v53 · Anamnese em branco.** [Publicação da v52 confirmada](https://github.com/alramed/alramed/actions/runs/50829674697). A [ficha](https://alramed.github.io/alramed/workspace/) é a tela inicial, com nove seções de Semiologia, texto livre, ajuda opcional, interrogatório por sistemas, organização local, prévia e impressão. Sem caso obrigatório, modos, situação por campo, contadores ou avaliação. Clínica Médica e Cardiologia compartilham a ficha com orientações próprias. Uso acadêmico desidentificado, sem envio ou persistência pelo aplicativo. [Simulador](https://alramed.github.io/alramed/workspace/simulador.html) preservado em página separada. Cache v53 e pacote de publicação atualizados. Corrigida a recarga offline com fragmento. Passaram 22 testes do núcleo e 57 no Chromium. Conferidos PDFs com HDA longa e larguras simuladas de 320, 390, 820 e 1280 px. Conferir browser-tests e publish.

**24/12/2026 · v54 · Acesso à ficha.** [Publicação da v53 confirmada](https://github.com/alramed/alramed/actions/runs/50944373430). O usuário confirmou a melhora e reforçou que a ficha deve orientar a consulta sem exigir um caso fictício predefinido. A página inicial agora oferece Montar minha anamnese. O roteiro abre em branco e a orientação sobre casos fictícios identifica os exercícios de scores e o simulador. Revisados os textos de finalidade e privacidade. Sem alteração dos limites de uso acadêmico. Cache v54. Passaram 33 testes locais no Chromium, incluindo acesso direto offline. Conferir browser-tests e publish.

**24/12/2026 · v55 · Atenção Primária.** [Publicação da v54 confirmada](https://github.com/alramed/alramed/actions/runs/51705443102). A pedido do usuário, a ficha em branco ganhou Medicina de Família e Comunidade com dez roteiros para UBS e USF. Mantidas as nove seções e as três ações da v54. A revisão, a prévia e o PDF agrupam os registros em SOAP. Preservação do texto ao alternar especialidade e tipo. Sem códigos automáticos, dados de pacientes, integração com PEC ou ampliação do simulador. Referências e limites em workspace/README.md. Passaram 22 testes do núcleo e 35 locais no Chromium, incluindo offline. Dez PDFs fictícios conferidos, um deles com três páginas. Larguras simuladas de 320, 390, 820 e 1280 px. Cache v55. Conferir browser-tests e publish.

**24/12/2026 · v56 · Individualização dos roteiros.** [Publicação da v55 confirmada](https://github.com/alramed/alramed/actions/runs/51708036851). Os dez tipos de consulta de MFC têm campos opcionais específicos nos quatro blocos SOAP, antes das nove seções gerais. Os registros gerais acompanham a troca de tipo. Os específicos só entram no documento ativo e podem ser recuperados voltando ao tipo na mesma sessão. Limpar ficha descarta tudo. Sem automação clínica. Fontes e limites em workspace/README.md. Passaram 22 testes do núcleo e 37 no Chromium. Conferidos 113 campos nos dez PDFs com dados fictícios, incluindo pré-natal em duas páginas, e larguras simuladas de 320 a 1280 px. Cache v56. Conferir browser-tests e publish.

**Prioridade de interface.** Conferir com estudantes a experiência de preencher o pré-natal, alternar roteiros e revisar o PDF. Submeter os campos à revisão clínica independente. Preservar a ficha livre de exercícios, perguntas obrigatórias e controles de desempenho. Testes em aparelhos físicos e com estudantes continuam pendentes.

**Depois da revisão de usabilidade · Etapa 9.** Relacionar perguntas aos objetivos de entrevista dos dois casos e permitir repetir os temas escolhidos. Distinguir pergunta feita, resposta registrada e item pendente, sem julgar a correção do texto ou deduzir omissão clínica da contagem. Preservar o modo tradicional, o funcionamento offline e o descarte. Manter OSCE para a etapa 10.

**Continuação da etapa 6.** Roteiro de revisão de cardio-01 em workspace/README.md. Pendentes parecer clínico independente e testes em aparelhos físicos. Incorporar achados do revisor e retestar antes de ampliar o simulador para Neurologia e Medicina de Família e Comunidade. A extensão da ficha acadêmica de MFC foi solicitada separadamente e ainda requer revisão clínica independente. Preservar os casos anteriores e o caráter educacional.

## Produto e decisões vigentes

- Responsável pelo produto e controlador informado pelo projeto — Caique Neves. Atendimento em **alramed.workspace@gmail.com**.
- Público inicial — estudantes de medicina e outras áreas da saúde. O beta gratuito permite acesso como visitante. Os exercícios usam casos fictícios. A ficha acadêmica em branco serve como roteiro de escrita sem dados identificáveis. O responsável deseja oferecer consulta em atendimentos reais no futuro. A liberação assistencial e a comercial seguem pendentes.
- Catálogo — 52 calculadoras disponíveis, 18 especialidades e 20 ferramentas suspensas. Prioridades indicadas pelo responsável incluem Wells, PRAM, Katz e Robson. Preserve as suspensões e a exclusão do STOP-BANG. Consulte a [matriz de aprovação](APPROVAL-MATRIX.md) e a [triagem de licenças](ROUND-79-REVIEW.md) apenas para os itens envolvidos.
- Preserve fórmulas, referências, unidades, critérios clínicos, valores de corte e decisões de licenciamento previamente validados. Encaminhe alterações científicas ou matemáticas complexas para revisão especializada. Testes de software verificam comportamento técnico. A validação clínica independente tem registro próprio no [protocolo](CLINICAL-VALIDATION-PROTOCOL.md).

## O que já funciona

| Área | Comportamento |
|---|---|
| Início e calculadoras | Pesquisa, filtros por especialidade, atalhos, tema, favoritos, navegação móvel e acesso a critérios, resultados e referências. Editar a avaliação exige nova confirmação. Fechar descarta as respostas. |
| Meus estudos | Listas por disciplina, marcação manual e acesso à próxima revisão pendente. |
| Meu perfil | Perfil acadêmico local opcional. O login Google abre dentro do perfil. “Manter-me conectado nesta aba” é opcional e permite recarregar. “Sair” encerra a sessão da ALRAMED. |
| Privacidade | Aceitar, recusar ou personalizar salvamento de tema, favoritos, estudos e perfil. [Política](PRIVACIDADE.md) e [termos](TERMOS-DE-USO.md). |
| Instalação | O painel verifica os arquivos públicos da cópia offline, oferece nova tentativa e avisa sobre atualizações sem recarregar uma avaliação aberta. A conta, as fontes externas e o roteiro do piloto dependem de conexão. |

## Conta e infraestrutura

O GitHub Pages publica a branch main pelo [workflow de qualidade](.github/workflows/quality.yml). A aplicação principal está em index.html. Os arquivos de instalação são sw.js, manifest.webmanifest e os ícones. O piloto fica em piloto/. Ao incluir novos arquivos públicos, confira a etapa de cópia do workflow.

Firebase **alramed-beff0**, domínio autorizado **alramed.github.io**, Firestore em **southamerica-east1**. A configuração pública está em conta/browser.mjs. Consulte o [guia da conta](conta/README.md) e as [regras](conta/firestore.rules). Use apenas identificadores públicos no cliente. Credenciais e tokens ficam fora do Git e das conversas.

- O Firebase Authentication usa memória por padrão e armazenamento de sessão da aba por escolha do usuário. O Google pode manter sua própria sessão.
- A transferência manual exige permissão local e confirmação para cada cópia. O documento profiles/{uid} contém os quatro campos acadêmicos e listas codificadas de calculadoras favoritas e estudos. Busca, respostas, resultados e dados de pacientes ficam fora dessas transferências.
- Os códigos de conta/catalog.mjs são permanentes. Preserve a ordem e a compatibilidade com cópias antigas. Para ampliar a sincronização, teste o formato e as regras no emulador. A publicação de regras no Firebase é independente do GitHub Pages.
- O login e a retomada após recarregar foram testados no site com a conta da ALRAMED. O teste anterior de transferência de perfil fictício usou duas abas do mesmo navegador. Restam os testes em dois aparelhos físicos e a verificação da exclusão com conta descartável autorizada.

## Piloto e pendências

O [roteiro do piloto](PILOTO.md) inclui convite e tabela para consolidar respostas. As tarefas são localizar a referência de Wells, encontrar Katz nos favoritos e abrir PRAM nos estudos. A página cria um resumo local com três escolhas. O participante pode copiá-lo ou enviar um e-mail, que revela seu remetente. Até esta revisão, o assistente não enviou convites e não há respostas de estudantes confirmadas no histórico. Compartilhar com destinatários definidos depende de autorização. Registre somente contagens agregadas no projeto.

1. Testar instalação, teclado, rotação, modo avião após preparo e sincronização em iPhone ou iPad e Android físicos. Priorizar dificuldades reproduzíveis relatadas pelos estudantes. Ver [revisão técnica](BETA-TECNICO.md).
2. Documentar retenção, localização e condições de tratamento do provedor de hospedagem. Confirmar o acompanhamento do canal de atendimento.
3. Para uso com pacientes ou comercialização, conferir o andamento da consulta de enquadramento e eventuais respostas já recebidas antes de novo envio. Verificar direitos por ferramenta, edição, idioma e distribuição offline. Registrar conclusões clínicas específicas. Ver [decisão comercial](DECISAO-COMERCIAL.md) e [consulta](ANVISA-CONSULTA.md).

## Laboratório · Rodada 5 concluída

**15/12/2026 · v33.** A [v32 passou nos testes e foi publicada](https://github.com/alramed/alramed/actions/runs/49695308965). Mantidas 30 fichas de adultos, seis categorias e 19 atalhos. Novo filtro para seis conversores bidirecionais nas fichas. Os valores ficam na tela e são apagados ao sair, limpar ou mudar o sentido. Sem envio a calculadoras ou à conta.

| Ficha | Origem | Destino | Multiplicador |
|---|---|---|---|
| Glicose casual | mg/dL | mmol/L | 0,05551 |
| Creatinina | mg/dL | µmol/L | 88,4 |
| Colesterol total | mg/dL | mmol/L | 0,02586 |
| Hemoglobina | g/dL | g/L | 10 |
| Bilirrubina total | mg/dL | µmol/L | 17,1 |
| Cálcio total | mg/dL | mmol/L | 0,2495 |

Glicose conforme [KDIGO, Conversion Factors of Metric Units to SI Units](https://kdigo.org/wp-content/uploads/2022/09/KDIGO-2009-Transplant-Recipient-Guideline-English.pdf#page=13). Para os demais, [Diabetes Care 36, p. 1526](https://diabetesjournals.org/care/article-pdf/36/6/1522/616252/1522.pdf#page=5). Dividir pelo mesmo fator na volta. Exibição em até seis algarismos significativos. Entrada decimal sem agrupamento, até 24 caracteres, entre 0 e 999999999. Limites técnicos sem interpretação clínica. Não reutilizar o fator de colesterol para triglicerídeos ou confundir BUN com ureia. Fontes externas exigem internet. Permanecem pendentes a revisão independente e os direitos para divulgação de intervalos. Sem novas permissões de uso assistencial ou comercial.

**Identificadores locais.** Usar `lab/<id>` usando o id estável de cada ficha, independentemente do título e da ordenação. Não renumerar conta/catalog.mjs nem misturar esses identificadores com os índices atuais. Em futura integração, usar listas separadas e versionadas, migrar cópias antigas como listas laboratoriais vazias, validar ids permitidos, consentimento, limites, regras e emulador antes de sincronizar. Nunca incluir entradas ou resultados.

**16/12/2026 · v34.** A [v33 passou nos testes e foi publicada](https://github.com/alramed/alramed/actions/runs/49697655256). As fichas têm retorno à lista no topo e no fim. Após rotação ou recarga, o retorno localiza o botão atual do exame, mesmo quando o navegador recria os resultados. Os filtros permanecem na navegação interna e são limpos ao descarregar a página. A área de toque do filtro de conversores foi ampliada. CSP atualizada e conferida, cache v34.

Sete testes locais do Laboratório passaram no Chromium. Rotação de 320 × 568 para 568 × 320 e recarga offline da ficha de creatinina após preparo do cache. Com cookies opcionais recusados, o valor sintético não apareceu em URL, history.state, armazenamento local ou de sessão e requisições observadas. A recarga descartou o valor e permitiu nova conversão sem rede. Simulações de navegador, sem teste em aparelho físico. O teste de cache da suíte é específico do Chromium. Conferir browser-tests e publish da v34 no GitHub Actions.

**16/12/2026 · v35 · Exames favoritos.** A [v34 passou nos testes e foi publicada](https://github.com/alramed/alramed/actions/runs/49884537259). As 30 fichas têm estrela. Há filtro Só favoritos no Laboratório, área de exames em Meus favoritos e contagem conjunta no perfil e catálogo. Exames temporários por padrão. A permissão labFav é separada de fav. Escolhas antigas não concedem a nova permissão. A chave alramed-lab-favorites-v1 contém apenas identificadores conhecidos. Sem alterações na conta ou nos códigos das calculadoras. Atualizadas política de privacidade e versão do cache.

CSP conferida. Passaram 22 testes locais de Laboratório, privacidade, perfil e beta no Chromium, incluindo retorno em 320 px simulados, retirada de permissão em duas abas, remoção de favoritos e compatibilidade com preferências antigas. A primeira execução da v35 falhou na recarga do WebKit móvel. A revisão evita reconstruir o catálogo ao descarregar a página e renderiza apenas os favoritos ao entrar na seção. Repetidos os 22 testes locais. O ajuste final separou o atalho de retorno do histórico nativo. A v35 foi publicada após 578 testes aprovados.

**Proposta adiada enquanto o Workspace Clínico é prioritário.** Integrar fichas de exames a Meus estudos, com identificadores próprios, marcação de revisão, consentimento e exclusão. Preservar a experiência das calculadoras e manter os exames fora das cópias da conta até revisão e testes das regras. Priorizar problemas reproduzíveis do piloto, se houver. Continuam pendentes testes físicos, revisão clínica e direitos.

| Rodada | Entrega proposta |
|---|---|
| 1 | Aba navegável em computador, celular e tablet. Busca, categorias, estado sem resultados, ficha de demonstração e retorno à lista. Testar navegação como visitante e histórico do navegador. |
| 2 | Primeiras dez fichas com fonte, população, amostra, método, unidades, interferentes, limitações e links pertinentes às calculadoras existentes. Avaliar o modelo antes de ampliar. |
| 3 | Ampliar para 30 exames no total. Contextualizar os intervalos por método e população quando aplicável. |
| 4 | Conversores com fatores verificados por analito, testes de ida e volta, precisão e entradas inválidas. Planejar favoritos e estudos com identificadores compatíveis. |
| 5 | Testes direcionados de integração, privacidade, acesso offline, telas pequenas e publicação. |

Candidatos discutidos para conversores incluem glicose, creatinina, colesterol, hemoglobina, bilirrubina e cálcio. A ficha de creatinina foi sugerida para demonstrar links com CKD-EPI 2021, Cockcroft-Gault e MELD 3.0. Flashcards, painéis laboratoriais e casos fictícios são ideias futuras.

## Protocolo de economia e encerramento

1. Confira a branch, o último commit e as mudanças locais. Leia somente os arquivos ligados à entrega. Reaproveite evidências recentes e evite auditorias integrais repetitivas. Priorize correções pontuais, interface e organização.
2. Use recursos gratuitos. Evite APIs pagas, créditos adicionais e alterações de plano. Use dados fictícios nos testes.
3. Siga o [README](README.md) para preparar o ambiente. Use os testes Playwright pertinentes à mudança. Para conta, execute também npm test --prefix conta e npm run build --prefix conta. O arquivo account.js é gerado.
4. Ao editar CSS ou JavaScript embutido no HTML principal, execute node scripts/update-csp.cjs e confira com node scripts/update-csp.cjs --check. Para nova versão da biblioteca, incremente juntos alramed-version em index.html e VERSION em sw.js. Confira o cache e a publicação dos arquivos novos.
5. Verifique o resultado de browser-tests e publish quando houver implantação. Diferencie teste local, simulação, verificação real e publicação. Registre as alterações e pendências em [manutenção](MAINTENANCE.md) quando pertinente.
6. Ao fim de cada rodada importante, atualize este arquivo na mesma entrega. Registre a data, a versão, a alteração, os testes, as pendências e a próxima tarefa. Mantenha a seção inicial pronta para colar em outro chat.
