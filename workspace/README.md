# Workspace Clínico

**Ficha de anamnese e Consultório Virtual · 2 de janeiro de 2027 · Beta educacional v88**

A ficha, o PDF, a cópia do texto e o simulador são exclusivos para exercícios com casos fictícios. Consulte os [limites da versão educacional](../ANVISA-V67.md).

## Consultório Virtual · v88

A entrada principal de simulador.html abre a escolha entre Clínica Médica e Cardiologia, com dois pacientes fictícios por área. Iniciar consulta abre uma entrevista sem cronômetro. A ficha guiada anterior continua em “Praticar o preenchimento da ficha” e as estações cronometradas continuam disponíveis em Meus estudos.

1. Digite uma pergunta sobre um tema por vez ou toque em uma sugestão. Um classificador local estima o tema da pergunta a partir de exemplos em português. As falas são autorais e limitadas aos fatos de cada caso. Quando há ambiguidade ou falta de correspondência, reformule. Pode haver correspondência incorreta.
2. Toque em um dos seis itens do exame. Os achados adicionais são fictícios e exclusivos do Consultório. O objetivo de exame nesta versão é temperatura em Clínica e ausculta cardíaca em Cardiologia.
3. Registre, se desejar, hipótese, diferenciais, exames e conduta para discussão com o docente. Voltar permite editar. Finalizar mostra a cobertura do roteiro e permite revisar lacunas com cartões ou questões. Não há correção do raciocínio ou atribuição de nota clínica.

A conversa e as notas ficam em memória até sair, recarregar ou abrir uma revisão. A conclusão usa os mesmos contadores e preferências de estudos da v77. Ver tests/consultorio.spec.cjs. Avaliar com estudantes se entendem o primeiro passo sem instrução e se distinguem cobertura de acurácia clínica.

### IA generativa opcional · v88

Abra “IA generativa opcional” antes de iniciar a consulta. Toque em “Ativar IA leve” para usar o processador. As alternativas WebGPU e Ollama ficam em “Outras opções”. Nada é baixado ou conectado automaticamente. O modo padrão continua funcionando. A opção é temporária. A ativação testa uma geração fictícia e valida o formato antes de habilitar o indicador de conexão.

- **Verificar WebGPU sem baixar** consulta o adaptador WebGPU local. Não transfere o modelo nem confirma se há memória suficiente para inferência. A verificação se repete ao carregar. O botão de cancelar continua disponível enquanto a seção está recolhida. Iniciar sem esperar interrompe o carregamento e abre o mesmo paciente pelo modo padrão.
- **Geração no navegador** usa Qwen2.5-1.5B-Instruct-q4f32_1-MLC via WebLLM 0.2.89 com WebGPU ou Qwen2.5-0.5B-Instruct quantizado via Transformers.js 3.8.1 e WebAssembly, sem exigir GPU. Ambos usam um worker dedicado e precisam de espaço para download e memória. O código vem do jsDelivr e os arquivos do modelo usam a configuração do WebLLM. O encerramento libera o worker. O modelo leve tem 60 segundos para o teste de geração após carregar e 30 segundos por chamada durante a entrevista. A pergunta é reaproveitada no roteiro se a geração falhar. O cache do navegador pode persistir.
- **Conectar ao Ollama** usa exclusivamente http://127.0.0.1:11434/api/chat com qwen2.5:1.5b. Instale o modelo com `ollama pull qwen2.5:1.5b` e configure OLLAMA_ORIGINS para a origem exata mostrada na tela. Não exponha a porta na rede. O navegador pode exigir permissão para acesso local. A conexão precisa ser com o mesmo aparelho.
- **Entrevista** usa geração estruturada para as perguntas digitadas. O modelo pode identificar um tema desconhecido e gerar a fala com as expressões do caso. A verificação local rejeita campos extras e qualquer trecho fora do conjunto permitido. Em WebGPU, o modelo devolve um índice por grupo de expressões para reduzir a saída. A validação é a mesma do Ollama. As sugestões, retomadas, resumos e avisos ainda usam o roteiro. A conversa completa, as anotações e a conta não entram no pedido. A geração não corrige diagnósticos ou condutas.
- **Verificação** em tests/generative.spec.cjs com provedores simulados. Para testar a inferência real no Ollama, execute `node review/ia/inferencia.mjs` com Node 24 e o serviço disponível. O ensaio review/ia/wasm.mjs usa o modelo leve no processador em Chrome e WebKit com perfil móvel. Esse perfil não reproduz a memória ou o desempenho de um iPhone físico. O ensaio manual review/ia/webgpu.mjs usa WebGPU por software com o modelo maior em um Chrome de teste. Não use os parâmetros de teste no navegador pessoal. Avaliar separadamente o desempenho em aparelhos físicos.

Referências técnicas de [WebLLM](https://webllm.mlc.ai/docs/user/basic_usage.html), [saída estruturada](https://docs.ollama.com/capabilities/structured-outputs) e [origens do Ollama](https://docs.ollama.com/faq).

### Reformulação e resumo · v81

Após uma pergunta reconhecida, use “Pode dizer de outro jeito?”. A partir do segundo assunto, “Pode resumir até aqui?” reúne os temas explorados. Ambos os pedidos também podem ser digitados. O pedido de reformulação retoma o último tema da entrevista. Repetir uma pergunta reconhecida varia a resposta. Revisitar um assunto não acrescenta um objetivo ao resumo.

O modelo de bigramas em session.mjs estima transições entre palavras a partir de frases autorais de cada paciente. A geração é restrita às combinações de trechos do respectivo fato. A função recebe os códigos dos temas já explorados e a fala anterior do paciente, sem usar o texto do estudante como fonte de fatos. Ao alterar o vocabulário, confira cada combinação quanto a duração, ordem temporal, negações e incerteza. O recurso não oferece conversa livre com um modelo de grande porte. Os testes sintéticos não substituem a revisão independente.

### IA de entrevista e preceptor

- A função interviewTurn de session.mjs usa vizinhos próximos, termos e trigramas com peso por frequência inversa nos exemplos. A decisão considera a área, a similaridade mínima, a margem e exemplos de rejeição. Não é uma probabilidade de acerto. As perguntas do estudante não entram no treino do modelo.
- O último tema sustenta esclarecimentos como “Pode explicar melhor?”. Após dois temas, use “Retomar um assunto” ou mencione o tema anterior na pergunta. Quando a entrevista reconhece dois assuntos na mesma pergunta, o estudante pode escolher por qual começar. Somente o assunto selecionado conta no resumo. Cumprimentos e identificação não contam para a cobertura. Perguntas ambíguas podem ser reformuladas. As sugestões continuam disponíveis sem reconhecimento automático. Cada paciente tem suas próprias falas. Os achados do exame não mudam com a entrevista.
- O preceptor usa regras sobre a primeira pergunta reconhecida, tentativas de abordar vários temas, repetições e objetivos omitidos. A interpretação da comunicação é aproximada. Não avalia hipóteses ou condutas. Cartões e questões reaproveitam as lacunas do resumo.
- O [piloto de modelo de linguagem](../review/ia/README.md) é separado. Testar reconhecimento e clareza com estudantes antes de expandir.

## Ficha acadêmica em branco

Para treinar com paciente virtual, escolha **Simular consulta** na tela inicial. Para começar com uma ficha em branco, toque em [Montar minha anamnese](https://alramed.github.io/alramed/workspace/) e escolha Clínica Médica, Cardiologia ou Medicina de Família e Comunidade. Escreva a identificação sem dados que permitam reconhecer a pessoa, a queixa principal e a HDA. Abra os demais títulos conforme a necessidade. A ficha tem nove seções, com o interrogatório dividido por sistemas, antecedentes pessoais e familiares, hábitos e contexto social, exame físico e espaço para suas hipóteses e conduta. O botão de ajuda em cada seção é opcional. Trocar a especialidade mantém o texto, altera as orientações e ajusta a ordem dos sistemas.

- **Organizar anamnese** reúne localmente as seções preenchidas. Cada seção pode ser reaberta para correção. A ferramenta preserva o texto, sem completar lacunas ou sugerir diagnóstico e conduta.
- **Visualizar documento** mostra como o texto será impresso.
- **Baixar PDF** gera um arquivo A4 local, inclusive offline. A prévia também permite imprimir e, em navegadores compatíveis, compartilhar o arquivo. Confira o PDF antes de sair. Linhas com caracteres fora de WinAnsi são renderizadas como imagens e dependem das fontes disponíveis no dispositivo. Cópias exportadas ficam sob o controle do usuário.

Uso acadêmico com material desidentificado. Esta versão não é prontuário nem foi liberada para assistência. A ficha fica em memória na página, sem envio ao servidor, histórico da conta ou armazenamento persistente pelo aplicativo. Sair, limpar ou recarregar descarta o conteúdo. A confirmação de saída pelo navegador depende do dispositivo. O cache offline inclui somente os arquivos do aplicativo.

## Navegação e cópia · v66

**Ficha completa** é a visualização inicial. **Uma seção por vez** permite avançar, voltar ou escolher uma seção pelo nome. A navegação segue as seções visíveis no modelo. Organizar e exportar incluem todas as anotações da ficha ativa, mesmo nas seções fora da tela.

Na revisão, use **Copiar anamnese** ou **Copiar SOAP**. Se o navegador bloquear a cópia, selecione o texto apresentado. A cópia fica na área de transferência do aparelho e pode permanecer após limpar a ficha. Use apenas dados fictícios. As marcas do checklist e os rascunhos de outros tipos de consulta ficam fora do texto.

## Aparência · v64

O Workspace usa a escolha de tema salva na página inicial enquanto houver consentimento. Sem uma escolha salva, segue o tema do aparelho. A preferência pode ser retirada em outra aba sem interromper a escrita. No celular, a barra destaca a ação principal da etapa e mantém o acesso ao PDF.

## Acesso e revisão · v63

Procure o tipo de consulta na busca da página inicial. Um link pode selecionar um dos dez tipos de MFC em uma ficha vazia. A barra de ações aparece ao preencher um campo. Ao adicionar outro roteiro, confira também os atalhos da busca.

No fim do treino, **Treinar este ponto** abre um exercício sobre a primeira omissão declarada, sem alterar a seleção de temas. Em temas salvos, **Revisar hoje** abre a primeira pendência. O estudante confirma a revisão. Não há agendamento nem avaliação automática de respostas.

## Personalizar roteiro · v62

A ficha começa com nove seções. Em **Personalizar roteiro**, desmarque as seções vazias que deseja ocultar. Pelo menos uma fica visível. A escolha é separada por especialidade e, em MFC, por tipo de consulta. Se um campo compartilhado tiver texto, a seção volta a aparecer.

**Baixar modelo** gera um JSON local com versão, especialidade, tipo de consulta e números das seções visíveis. **Abrir modelo** aceita esse arquivo em uma ficha vazia. Não há sincronização. O modelo não guarda anotações ou marcas do exame. Para conservar o texto, baixe o PDF antes de sair ou recarregar a página.

Na seção 08, abra **Checklist do exame físico**. Toque no nome do item para ir ao campo e marque a caixa para indicar que o revisou. Somente o texto registrado entra no documento. O PDF tem títulos destacados, cabeçalho de continuação e páginas numeradas.

A revisão clínica independente dos roteiros continua pendente. Conferir com estudantes a clareza das etapas e validar em iPad físico o fluxo de arquivos.

## Medicina de Família e Comunidade · v58

Escolha a especialidade e o tipo de consulta. Os dez roteiros abrangem primeira consulta, retorno, demanda espontânea, acompanhamento de hipertensão ou diabetes, pré-natal, puericultura, saúde da mulher, saúde do idoso e visita domiciliar. O tipo escolhido adapta as nove seções. As três primeiras ficam abertas. A história, os sintomas, os antecedentes e o contexto recebem campos próprios conforme o roteiro. O exame fica na seção 08 e a avaliação e o plano na 09. Use o botão de ajuda para consultar as orientações. Os campos são opcionais. A escolha do tipo não calcula datas, risco, IMC ou doses, nem indica quais exames devem ser realizados.

| Tipo | Exemplos de campos próprios |
| --- | --- |
| Primeira consulta | Prioridades da pessoa, medidas de referência, problemas ativos, vínculo |
| Consulta de retorno | Resposta ao plano, resultados comparados, pendências |
| Demanda espontânea | Início, acolhimento, risco avaliado, destino |
| Hipertensão | PA inicial e repetida, medidas de casa, risco cardiovascular, metas |
| Diabetes | Glicemia, HbA1c, função renal, exame dos pés, autocuidado |
| Pré-natal | DUM, história obstétrica, idade gestacional e datação, DPP, altura uterina, batimentos fetais, risco e seguimento |
| Puericultura | Alimentação, crescimento, desenvolvimento e vacinação |
| Saúde da mulher | Histórico menstrual, contracepção e rastreamentos |
| Saúde do idoso | Autonomia, quedas, cognição e polifarmácia |
| Visita domiciliar | Cuidadores, ambiente, dependência, responsáveis e próximas ações |

As orientações de história, exame, avaliação e seguimento mudam com a escolha. Os roteiros são apoios de escrita. Não têm a abrangência de protocolos clínicos.

**Organizar em SOAP** permite revisar os campos preenchidos e voltar à origem pelo título de cada anotação. A identificação fica antes da evolução. A prévia e a impressão seguem a mesma ordem.

| Bloco | Conteúdo anotado |
| --- | --- |
| S — Subjetivo | Motivo, história, revisão dos sistemas, antecedentes, medicamentos, adesão e contexto familiar e social |
| O — Objetivo | Sinais vitais, antropometria, exame físico e resultados de exames complementares |
| A — Avaliação | Problemas e hipóteses. CIAP-2 ou CID-10 se informado manualmente |
| P — Plano | Conduta, prevenção, orientações, encaminhamentos e seguimento |

Os campos comuns são compartilhados entre roteiros na mesma sessão. Campos específicos só entram no SOAP do tipo ativo. Ao mudar o tipo ou sair de MFC, um aviso identifica os roteiros com anotações fora do documento. Volte ao tipo anterior para recuperá-las. Os campos comuns de MFC já preenchidos continuam visíveis no formato clássico. Antes de outro caso, use **Limpar ficha** para apagar todos os rascunhos. Sair ou recarregar também os descarta. Teste a troca, recuperação e limpeza com dados sintéticos em `tests/anamnese.spec.cjs`.

Referências para os temas dos campos, Ministério da Saúde, consulta em 24 e 25/12/2026. Documentos históricos servem para organização do registro, sem incorporar esquemas de tratamento, cortes ou periodicidades.

[Registro de atendimentos](https://sisaps.saude.gov.br/sistemas/esusaps/docs/manual/PEC/PEC_05_atendimentos/) · [Acolhimento à demanda espontânea](https://bvsms.saude.gov.br/bvs/publicacoes/acolhimento_demanda_espontanea_cab28v1.pdf) · [Hipertensão](https://linhasdecuidado.saude.gov.br/resources/linhas-completas/LC_HAS_no_adulto.pdf) · [Diabetes](https://linhasdecuidado.saude.gov.br/portal/diabetes-mellitus-tipo-2-%28DM2%29-no-adulto/unidade-de-atencao-primaria/dm2-cronica/) · [Pré-natal](https://bvsms.saude.gov.br/bvs/publicacoes/cadernos_atencao_basica_32_prenatal.pdf) · [Puericultura](https://linhasdecuidado.saude.gov.br/portal/puericultura/unidade-de-atencao-primaria/crianca/) · [Saúde da criança](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-da-crianca/primeira-infancia/acompanhamento-da-saude) · [Saúde das mulheres](https://bvsms.saude.gov.br/bvs/publicacoes/protocolos_atencao_basica_saude_mulheres.pdf) · [Pessoa idosa](https://www.gov.br/saude/pt-br/composicao/saps/publicacoes/cadernetas-e-cartoes/caderneta-brasileira-da-pessoa-idosa) · [Atenção domiciliar](https://www.gov.br/saude/pt-br/composicao/saes/dahu/atencao-domiciliar)

Referências de estrutura do Ministério da Saúde — [Base conceitual](https://sisaps.saude.gov.br/sistemas/esusaps/docs/manual/PEC/PEC_00_base_conceitual/) e [Atendimentos no PEC](https://sisaps.saude.gov.br/sistemas/esusaps/docs/manual/PEC/PEC_05_atendimentos/). Sem integração com o e-SUS APS, sugestão de códigos ou validação assistencial. A revisão clínica independente das orientações e os testes em aparelhos físicos permanecem pendentes.

## Simulador de consultas

O [simulador](https://alramed.github.io/alramed/workspace/simulador.html) mantém os roteiros fictícios e as revisões de estudo em uma página separada. As seções a seguir descrevem esse treino.

1. Escolha **Estudar um caso escrito** para ler o caso ou **Entrevistar um paciente** para escolher perguntas e receber respostas roteirizadas. Selecione o caso fictício e comece.
2. Escreva com suas palavras. Ao digitar, o campo fica registrado. Se a informação faltar, pule o campo ou abra **Sem resposta? Indique o motivo**. A ficha abre um campo por vez inicialmente.
3. Use o botão com o nome da próxima seção para avançar ou **Ver seções** para ir direto ao ponto desejado. Em **Mais opções**, você pode ocultar dicas ou organizar anotações.
4. Toque em **Revisão e PDF** para conferir apenas as seções com registro. Use **Ver seções** para acrescentar algo. **Imprimir ou salvar em PDF** permite escolher o documento. **Concluir treino** abre a comparação com o caso.

Na entrevista com dicas, toque em uma pergunta e depois em **Anotar em…**. A fala aparece junto ao campo sugerido. Escreva com suas palavras e toque em **Voltar às perguntas**. Quando a fala aborda vários temas, o atalho oferece um ponto de partida. Outros campos permanecem disponíveis. A sugestão vem do roteiro e não altera o registro. Ocultar dicas também esconde o atalho.

Na revisão, **Voltar à ficha** reabre a seção com os campos que estavam abertos. Para imprimir, escolha o modelo e toque em **Ver prévia do PDF** e depois em **Imprimir ou salvar PDF**.

Esta versão prioriza a clareza do primeiro uso. Validar com estudantes se conseguem começar, registrar, revisar e encontrar o PDF sem orientação externa. A verificação em telas simuladas não substitui essa avaliação.

## Uma consulta de exemplo

Em um exercício de entrevista, o estudante registra o motivo da consulta. Na revisão, informa que deixou de perguntar quando a queixa começou e como evoluiu. O paciente fictício não soube informar as alergias.

| Registro | O que aparece na revisão |
|---|---|
| Motivo da consulta registrado | Item documentado, sem julgamento de acerto |
| Início e evolução não investigados | Duas omissões e uma sugestão para praticar a cronologia |
| Alergias não informadas pelo paciente | Informação indisponível, sem penalização |
| Exame físico em branco | Pendente, sem presumir normalidade |

O estudante pode corrigir o registro antes de concluir. Ao concluir, pode escolher a sugestão “Organizar a evolução temporal”. O núcleo pode devolver somente o identificador da competência, a versão do formato e o estado inicial de revisão. A retomada opcional fica em Meus estudos neste navegador. Nenhuma questão de prova é necessária para este fluxo.

## Decisões de arquitetura

- **Sessão.** Uma consulta por vez em memória. O caso piloto é demo-01, sintético e limitado a quatro objetivos de entrevista. O estudante inicia o rascunho, revisa, pode voltar a editar, conclui e descarta. A conclusão bloqueia edições. O descarte encerra o acesso pelo módulo. A futura tela deve remover também sua prévia e os campos do DOM.
- **Modos.** Guiado mostra as perguntas e a explicação de cada etapa. Livre reduz as instruções. Os dois utilizam os mesmos registros e identificadores. Alternar o modo não apaga o trabalho.
- **Modelo comum.** Contexto fictício, queixa, história, revisão de sistemas, antecedentes, medicamentos e alergias, hábitos e contexto social, exame e síntese. A ficha de Clínica Médica apresenta 58 campos, incluindo seis medidas e 12 itens de exame físico. Nenhum dado pessoal real ou identificador de paciente é solicitado.
- **Especialidades.** Começar por Clínica Médica. Cada extensão poderá acrescentar campos, objetivos e orientações com fonte, versão e revisão própria. Manter identificadores estáveis independentemente do texto, idioma ou posição. A expansão prevista inclui Cardiologia, Neurologia, Pediatria, Ginecologia e Obstetrícia, Medicina de Família e Comunidade, Psiquiatria, Gastroenterologia, Pneumologia e Urgência e Emergência.
- **Qualidade do registro.** A revisão mostra documentados, pendentes, omitidos, não informados e não aplicáveis em grupos distintos. O total se refere aos objetivos do caso. Preenchimento não mede qualidade clínica. Sem nota, diagnóstico ou inferência automática sobre a competência do estudante.
- **Estudos.** Cada campo pode apontar para uma competência. Só os objetivos omitidos explicitamente geram sugestões. Eliminar duplicatas. A seleção é voluntária. O formato proposto é `{version:1,id:"workspace/entrevista.cronologia",reviewed:false}`. Manter separado de `alramed-study-v1`, dos identificadores `lab/` e dos índices da conta. A integração local exige permissão e ação de salvar, com exclusão e exercício de retorno. Não copiar o relato ou o exame para o histórico.
- **Documentos.** A prévia e o PDF devem usar apenas o registro confirmado, identificar o exercício fictício e preservar ausências de informação. O PDF gerado pelo usuário é uma cópia externa à sessão. Modelos em branco não devem carregar respostas anteriores.
- **Privacidade.** Nada de texto da consulta em URL, logs, análises, armazenamento, cache offline ou conta. Inicialmente sem recuperação ao recarregar. Avisar antes de iniciar. Dentro da aplicação, pedir confirmação antes de abandonar um rascunho preenchido. Limpar campos ao descarregar e verificar a restauração do navegador.
- **IA futura.** O núcleo permanece independente de provedor. Uma futura chamada opcional deverá usar um servidor, sem credenciais no cliente. Limitar o envio a dados fictícios selecionados, explicitar o custo e permitir recusa. Mostrar sugestões lado a lado com o original e exigir confirmação de cada mudança. Uma falha do serviço deve preservar a edição manual. O modo padrão não depende de serviço externo. A v82 tem duas integrações locais opcionais descritas acima.

## Plano de entrega

| Etapa | Resultado e critério para avançar |
|---|---|
| 1 · Arquitetura | Exercitar sessão, revisão, descarte e sugestão de estudo com dados fictícios. Concluída no protótipo. |
| 2 · Interface | Acesso como visitante, seleção de Clínica Médica, modos guiado e livre, progresso e retorno seguro em celular, tablet e computador. |
| 3 · Anamnese | Preencher e editar as seções comuns, rever pendências e preservar a ordem do relato. |
| 4 · Exame físico | Registrar estados explícitos por item, distinguir ausência de exame e achados, revisar o roteiro de semiologia. |
| 5 · Documentos | Conferir prévia, impressão, PDF completo e resumido, SOAP e checklist em branco com casos fictícios. Marco 1.0. |
| 6 · Especialidades | Validar um modelo direcionado por vez, começando por Cardiologia, antes de repetir nas demais áreas. |
| 7 · Formulários inteligentes | Perguntas condicionais e atalhos pertinentes. Integrar revisões selecionadas sem copiar a consulta. Marco 2.0. |
| 8 · Assistente de IA | Testar organização do texto, lacunas e divergências, com revisão humana, privacidade e limite de custos. |
| 9 · Simulador | Casos autorais com roteiro controlado, respostas consistentes e retorno por competência. |
| 10 · OSCE | Estações cronometradas, critérios revisados, devolutiva e nova tentativa. Marco 3.0. |
| 11 · Validação | Consolidar revisão científica, testes com estudantes e aparelhos físicos, segurança, privacidade, licenças e avaliação regulatória. |
| 12 · Comercialização | Validar disposição a pagar e custos, definir acesso gratuito e planos. Pagamentos e lançamento dependem de autorização e das verificações aplicáveis. |

A revisão de conteúdo acompanha cada entrega. O piloto educacional não libera uso com pacientes reais. Serviços pagos, chaves de IA e cobranças não estão ativados.

## Como verificar

Na raiz do repositório, execute `node --test workspace/session.test.mjs` com Node 24. O módulo não requer instalação. Os testes são de software e não validam conteúdo médico.

Teste as duas páginas com `npm test -- tests/anamnese.spec.cjs tests/workspace.spec.cjs`. A página utiliza o núcleo diretamente. O roteiro de Clínica Médica inclui 58 campos em nove seções e a revisão de quatro objetivos de entrevista. As sugestões são temporárias. O pacote público inclui os arquivos de interface das duas páginas e o núcleo do simulador. A atualização do cache é verificada pelos testes de PWA.

## Fontes e limites da anamnese geral

A estrutura e as perguntas são próprias. Referências de organização da história e dos sistemas consultadas em 16/12/2026 incluem [Medical History, StatPearls](https://www.ncbi.nlm.nih.gov/sites/books/NBK534249/), [FMUSP, anamnese e cronologia](https://www.fm.usp.br/neurologia/disciplinas-regulares/exame-neurologico-para-aulas) e [Washington University, exemplo de revisão de sistemas](https://fertility.wustl.edu/app/uploads/2020/03/NewPatientPacket3.13_Couple.pdf#page=12). Não foram incorporados documentos, escalas ou questões de terceiros. Roteiro introdutório para exercício fictício de adultos, sujeito a revisão clínica independente.

A entrevista distingue informação ausente no caso de informação desconhecida pelo paciente. O registro preserva ambos os estados. Os dois ficam fora das sugestões de omissão. A revisão mostra itens pendentes por seção e permite editar diretamente antes da conclusão. A devolutiva identifica os quatro objetivos específicos do caso demo-01. O contador de campos definidos não é uma medida de competência.

## Exame físico · etapa 4

O estudante transcreve as seis medidas do caso ou indica que não as aferiu. A revisão destaca divergências numéricas sem interpretar gravidade. Dos 12 itens do roteiro, sete têm achados fictícios para leitura e cinco não foram examinados. Estes últimos não admitem registro de normalidade ou alteração. Nenhum campo começa preenchido. Um achado alterado exige descrição. A revisão não avalia a precisão clínica do texto livre.

Para testar, abra a oitava seção, altere um valor em relação ao caso e revise. Volte ao campo, corrija a transcrição e confira se o aviso desaparece. Verifique que um item não examinado permanece distinto de um item pendente e que o descarte remove os registros.

Referências de organização e unidades consultadas em 16/12/2026 incluem [MedlinePlus, sinais vitais](https://medlineplus.gov/ency/article/002341.htm), [oximetria](https://medlineplus.gov/lab-tests/pulse-oximetry/), [roteiros da UFSJ](https://ufsj.edu.br/portal2-repositorio/File/comed/Manual%20de%20Roteiros%20das%20Atividades%20Praticas%202026%20compressed.pdf#page=189) e materiais da UC San Diego sobre [exame geral](https://meded.ucsd.edu/clinicalmed/assets/docs/Vital%20Signs%20and%20Introduction%20to%20the%20Exam.pdf#page=51), [pulmonar](https://meded.ucsd.edu/clinicalmed/assets/docs/Pulmonary%20Exam%20Skills%20Check%20List.pdf) e [cardíaco](https://meded.ucsd.edu/clinicalmed/assets/docs/Cardiolovascular%20Exam.pdf#page=40). Valores e relatos criados para o exercício.

## Documentos · etapa 5

Na revisão ou após concluir o treino, escolha um modelo e abra a prévia. O botão de impressão usa a função do navegador. A disponibilidade da opção de salvar PDF e a paginação dependem do dispositivo. A cópia externa permanece após limpar o treino.

- Completo organiza os registros por seção e identifica campos pendentes.
- Resumo reúne apenas itens preenchidos e informa o total pendente.
- SOAP educacional agrupa entrevista, exame, síntese do estudante e dúvidas para estudo. Não gera diagnóstico ou conduta.
- Checklist usa apenas os rótulos e unidades do modelo, sem ler as respostas.

Conferir um marcador fictício antes e depois de editar, verificar que ele não aparece no checklist, imprimir em A4 e testar saída e descarte. As anotações entram como texto literal. Nenhum serviço de geração de PDF é usado.

## Cardiologia · etapa 6 · versão 1 · 17/12/2026

O caso autoral fictício cardio-01 aborda palpitações intermitentes em adulto. Selecionar Cardiologia antes de iniciar. O modelo tem 61 campos nas nove seções. Retoma a estrutura geral e direciona perguntas e observações. Os três campos adicionais abordam início e término de cada episódio, estimulantes e exame do precórdio. Os valores simulados são do intervalo entre episódios.

Seis objetivos específicos abrangem ritmo percebido, frequência e duração, sintomas associados, história familiar, estimulantes e ausculta. Os dois primeiros compartilham uma sugestão de estudo. Apenas omissões explícitas nos objetivos geram sugestões. O sistema não avalia a correção do texto, não determina causa ou urgência e não recomenda condutas.

Referências de organização consultadas em 17/12/2026 no Manual MSD profissional — [Palpitação](https://www.msdmanuals.com/pt/profissional/doen%C3%A7as-cardiovasculares/sintomas-de-doen%C3%A7as-cardiovasculares/palpita%C3%A7%C3%A3o) e [Introdução ao paciente cardíaco](https://www.msdmanuals.com/pt/profissional/doen%C3%A7as-cardiovasculares/abordagem-do-paciente-card%C3%ADaco/introdu%C3%A7%C3%A3o-ao-paciente-card%C3%ADaco). Revisão clínica independente pendente.

Verificar os dois modos, a troca de caso após descarte, a revisão de objetivos e os quatro documentos. Antes de expandir, conferir a coerência do relato, os itens não examinados e as sugestões com um revisor clínico.

## Autorrevisão do treino · v41 · 17/12/2026

Após concluir, abra um objetivo e use **Conferir com o caso**. A primeira abertura mostra o registro e uma pergunta de apoio. A segunda revela a fonte do caso e pontos de comparação. Nos dois modos, a ficha e os PDFs continuam independentes das explicações. Os dez objetivos têm comentários autorais. O estudante faz a comparação. A interface não infere acertos, não atribui nota e não encaminha texto para análise.

### Roteiro para revisão clínica independente de cardio-01

**Situação pendente.** Versão do caso 1, comentários v41. Conferência interna em 17/12/2026 com o [Manual MSD sobre palpitação](https://www.msdmanuals.com/pt/profissional/doen%C3%A7as-cardiovasculares/sintomas-de-doen%C3%A7as-cardiovasculares/palpita%C3%A7%C3%A3o), relato e campos do piloto. O revisor deve avaliar a relevância das perguntas e a fidelidade da devolutiva, apontar lacunas e registrar divergências em cada linha.

| Objetivo | Comparação a verificar | Parecer |
|---|---|---|
| Ritmo percebido | Descrição subjetiva durante a crise e pulso medido em repouso permanecem separados | Pendente |
| Frequência e duração | Três episódios em duas semanas, cerca de dois minutos cada, último ontem | Pendente |
| Sintomas associados | Tontura no último episódio, negativas de síncope, dor torácica e dispneia | Pendente |
| Família | Tratamento paterno desde os 60 anos, tipo de arritmia desconhecido, sem morte súbita conhecida | Pendente |
| Estimulantes | Aumento do consumo de café há um mês, negativa de energéticos, sem atribuir causa | Pendente |
| Ausculta | Achados limitados ao intervalo entre episódios, sem inferir o ritmo da crise | Pendente |

Verificar também a inspeção jugular não realizada, a distinção entre ausência de informação e omissão, e a sugestão única gerada ao omitir os dois primeiros objetivos. Repetir em modo livre e guiado. Registrar versão, commit, dispositivo, resultado observado, divergências, gravidade, correção, reteste e parecer datado e assinado conforme o [protocolo](../CLINICAL-VALIDATION-PROTOCOL.md). Não usar dados reais.

## Prática dirigida · v42 · 17/12/2026

Na conclusão do treino, apenas os objetivos com omissões explícitas geram temas selecionáveis. O estudante escolhe um ou mais temas, tenta responder mentalmente a uma situação inédita em relação à ficha e confere uma resposta de referência. Pode marcar o tema como revisado ou repetir o mesmo exercício no fim da rodada. A indicação de revisão é pessoal e não representa uma nota.

Oito exercícios autorais curtos cobrem três competências de Clínica Médica e cinco de Cardiologia. O vínculo usa o identificador devolvido por studyItems. O exercício não recebe as respostas da consulta. A rodada imediata fica na sessão. A v43 permite salvar os temas por ação separada. Voltar aos temas reinicia a rodada. Sem agendamento ou banco de provas.

Teste manual em Clínica Médica — marque início e evolução da queixa como não investigados, conclua e confirme que há uma única opção sobre cronologia. Confira a resposta e escolha repetir. Ao repetir e marcar como revisado, não deve restar nenhuma pendência na rodada. Confira a prévia da ficha e encerre. No próximo treino, todos os campos devem começar pendentes.

## Retomada opcional em Meus estudos · v43 · 17/12/2026

Na conclusão, marque os temas desejados e escolha **Salvar temas selecionados**. O botão só aparece se a opção de salvar listas de estudos estiver ativa. O link de preferências abre em outra aba para preservar a consulta. Iniciar ou concluir a revisão imediata não grava temas.

A chave local `alramed-workspace-study-v1` contém apenas a versão do formato, o identificador permitido da competência e a marcação booleana de revisão. Há oito temas possíveis. Repetir o salvamento preserva a marcação anterior. Não há sincronização com a conta. Em navegadores compartilhados, outros usuários do mesmo perfil podem ver os temas.

Acesse o Workspace ou use o atalho em Meus estudos para uma segunda situação fictícia por competência. Abra a resposta e marque a revisão manualmente. A exclusão individual preserva as calculadoras. Apagar todas as listas ou revogar a permissão também remove os temas do Workspace. Testar revogação entre abas, recarga, seleção voluntária e exclusão. A contagem de calculadoras continua separada.

## Formulários inteligentes · v44 · 17/12/2026

Etapa 7 implementada em Clínica Médica e Cardiologia. No modo guiado, 16 campos de origem têm ligações com perguntas relacionadas. Após registrar uma informação, a ficha sugere o primeiro destino ainda pendente que pertence ao roteiro selecionado. Uma informação desconhecida ou ausente no relato permite ir aos pontos a esclarecer. Há lembretes para omissões e achados alterados sem descrição. As regras consideram a situação escolhida e a presença de texto, sem análise semântica ou preenchimento automático dos destinos.

O seletor **Campos a completar** aparece nos dois modos e na revisão antes da conclusão. Agrupa pendências por seção e inclui medidas com formato inválido e anotações obrigatórias vazias. Os atalhos abrem o item e posicionam o foco. Permanecem fora dos documentos e dos dados de estudo.

Para conferir, registre o início da queixa em Cardiologia. O modo guiado sugere início e término de cada episódio. Ao definir esse item, a sugestão passa à evolução se estiver pendente. Em Clínica Médica, a pergunta específica de Cardiologia não aparece. Verifique a troca de modo, o retorno pela revisão e a preservação dos dados. A validação clínica da etapa 6 continua separada.

## Organizador de anotações · etapa 8 · v45

Durante o preenchimento, abra **Mais opções** e escolha **Organizar anotações**. Use apenas o caso fictício. Exemplo de bloco para Clínica Médica

```text
Queixa: cansaço há três dias
Início: gradual
Alergias: não sabe informar
```

A prévia reconhece o nome do campo ou um rótulo previsto antes de dois-pontos. Compara o original com o texto editável e permite mudar o campo e a situação. Para o exemplo de alergias, selecione “Paciente não soube informar”. Cada aplicação é individual. Um campo que já contenha texto ou situação definida fica protegido. Linhas com o mesmo destino geram aviso e exigem escolha. Sem rótulo reconhecido, a linha inteira permanece disponível para classificação manual. Medidas e achados são exclusivos da seção de exame.

Limites de 20 linhas não vazias e 12.000 caracteres por bloco, até 3.000 por anotação. Lacunas correspondem a campos de texto ainda incompletos. A lista não mede qualidade ou suficiência clínica. As regras locais não interpretam frases, não geram diagnósticos e não usam modelos de IA. Não há envio ao servidor, persistência das notas ou acréscimo de serviços. Ignorar descarta uma linha. Voltar à ficha mantém os itens aplicados e pede confirmação antes de descartar os restantes.

## Conferência do registro · etapa 8 · v46 · 18/12/2026

Na revisão, abra **Conferência do registro** antes de concluir o treino. Cada aplicação do organizador mostra a linha de origem, a versão aceita e o valor atual. **Editar campo** retorna à ficha. **Desfazer aplicação** pede confirmação e restaura apenas o campo escolhido, que volta a ficar pendente. Uma edição manual posterior de texto ou situação bloqueia a reversão automática daquele campo. Não há histórico geral das edições manuais.

Os avisos locais convidam à conferência de texto associado a situação de ausência, de expressões isoladas como “não sabe informar” registradas como informação obtida, de alteração marcada com descrição “sem alterações” e de medidas diferentes do caso. São regras de preenchimento sujeitas a omissões e falsos alertas. Não alteram a ficha, não impedem exportação e não interpretam contradições clínicas. A origem e as versões anteriores permanecem apenas na memória da sessão, fora dos documentos e das listas de estudo. Concluir ou descartar apaga o histórico.

## Frases sem rótulo · etapa 8 · v47

Em **Organizar anotações**, use uma ideia fictícia por linha. Exemplos para os dois casos

```text
Vim por cansaço há três dias.
Começou aos poucos.
Não uso medicamentos.
Minha mãe tem hipertensão.
```

O organizador reconhece rótulos explícitos primeiro. Com a opção de sugestões ligada, também compara frases curtas de até 220 caracteres com padrões locais. A prévia indica se a proposta veio da frase ou do rótulo. Para sugestões por frase, o texto da linha é preservado, inclusive negativas. O estudante pode trocar o campo e a situação, editar, ignorar a linha ou desativar sugestões. Apenas a confirmação de cada item modifica a ficha. A opção não é gravada.

Os padrões incluem queixa, início, evolução, frequência de episódios, medicamentos, alergias, sono, tabaco ou álcool, internação ou cirurgia, história familiar e, em Cardiologia, cafeína ou energéticos. Há filtros para frases com vários assuntos ou incerteza. Sem correspondência, o destino fica em branco. Esses filtros não detectam toda ambiguidade. Não há interpretação clínica, divisão automática de parágrafos, IA generativa ou transmissão das notas.

Em 18/12/2026, 40 frases autorais de regressão foram aplicadas aos dois roteiros em workspace/session.test.mjs. Clínica Médica teve 20 sugestões esperadas e 20 escolhas manuais. Cardiologia teve 22 sugestões esperadas e 18 escolhas manuais. Não houve destino divergente na amostra final. A amostra foi usada durante o desenvolvimento e não mede desempenho em anotações inéditas.

Uma segunda amostra de 16 frases autorais foi executada sem reajustar os padrões. Por roteiro, houve oito destinos corretos entre dez frases com campo previsto. “A fadiga começou depois do plantão” e “Tenho dormido pouco ultimamente” exigiram escolha manual. As seis frases sem destino previsto não geraram sugestão. Ambas as amostras ficaram nos testes de regressão e não substituem avaliação externa.

## Separação manual · etapa 8 · v48

Na prévia de **Organizar anotações**, escolha **Separar trechos**. Posicione o cursor no espaço entre duas ideias, pressione Enter e use **Criar trechos**. É possível cancelar a divisão antes de criar os trechos. Não há divisão automática. Use apenas dados fictícios.

- A separação preserva as palavras, a pontuação e a ordem. Se o texto da proposta já foi editado, a divisão parte dessa versão e mantém a linha original para comparação. Mantenha negativas e qualificadores junto da informação correspondente.
- Cada trecho passa por nova sugestão de campo conforme a opção escolhida. Confira o destino e a situação novamente. Aceite ou ignore cada trecho. As outras propostas continuam intactas. O limite de 20 itens por bloco inclui as divisões.
- A conferência mostra a linha original, o trecho, a versão aplicada e o registro atual. Desfazer um campo preserva os demais. A linha original completa permanece no histórico temporário dos trechos aceitos até concluir ou descartar, inclusive se outro trecho foi ignorado. Apenas o conteúdo confirmado entra nos documentos preenchidos.
- Teste com “Tomo café. Durmo seis horas. Nunca fumei.” em Cardiologia. Separe em três, aplique os dois primeiros e ignore o último. Confira o histórico e os documentos. Teste também sem conexão após preparar o aplicativo.

## Anamnese em texto corrido · etapa 8 · v49

Em **Revisão e PDF**, abra **Imprimir ou salvar em PDF**, escolha **Anamnese em texto corrido** e toque em **Ver prévia do PDF**. Cada seção reúne em um parágrafo os registros manuais e os trechos já aplicados à ficha. Os nomes dos campos preservam o contexto de respostas curtas. As pendências entram apenas na contagem. A organização local por regras preserva incertezas explícitas, unidades e avisos de transcrição. Não há IA generativa nem envio das anotações.

Use **Conferir ou editar campos** para comparar o parágrafo com as entradas e corrigir a ficha. Reabra a prévia após editar. Depois da conclusão, a consulta aos campos é somente leitura. A impressão omite os controles e exige ao menos um registro para habilitar o botão. Use apenas casos fictícios. O descarte da sessão não remove PDFs já salvos no dispositivo.

## Entrevista com paciente virtual · etapa 9 · v50

Escolha **Entrevistar um paciente**, selecione o caso e toque em **Começar entrevista**. Para ler o relato por seção, escolha **Estudar um caso escrito**.

Nas sete primeiras seções há 16 perguntas em Clínica Médica e 17 em Cardiologia, ao todo. O paciente responde por escrito, segundo um roteiro autoral fixo. Cada pergunta entra uma vez em **Consultar conversa**, na ordem em que foi feita. Repeti-la reapresenta a resposta. O estudante pode voltar às seções durante o exame e a síntese. Registre apenas o que julgar pertinente na ficha. A conversa não preenche campos e não integra os documentos.

Ao concluir, **Rever perguntas da entrevista** separa perguntas feitas e temas para praticar por seção. Compare seu registro com os objetivos do caso. A contagem não avalia a qualidade da entrevista ou a correção clínica e não alimenta a lista de estudos. O histórico da conversa fica em memória até o descarte ou recarga.

A etapa 8 foi testada nos dois pilotos com organização local por regras e revisão humana. Não há IA generativa nem interpretação livre das respostas. Na v50, a conferência no Chromium abrangeu as 33 perguntas em largura simulada de 320 px e os cinco modelos de documento antes e depois da conclusão nos dois casos. As 20 prévias e respectivos PDFs excluíram trechos recusados, desfeitos, substituídos e o diálogo. Permanecem pendentes testes em aparelhos físicos e revisão clínica independente de Cardiologia.

## Treino de semiologia · v77

Entrada pelo simulador ou por Meus estudos em simulador.html#pratica. Quatro estações fictícias isoladas da anamnese, com tempo opcional, devolutiva de cobertura, nove cartões e nove questões autorais de leitura e documentação do relato. Não há diagnóstico, pontuação de aptidão clínica ou análise de texto livre.

Prioridade de revisão por erro, omissão, repetição solicitada, tema pendente salvo na simulação anterior e vencimento. Marcar que lembrou avança 1, 3, 7 e 14 dias pelo calendário local. Erro ou omissão reinicia o intervalo. Os exercícios anteriores conservam suas próprias marcações. Com permissão de estudos, alramed-academia-v1 guarda preferências, estado por índice estável de tema e até 500 eventos resumidos. Não alterar a ordem dos índices. Sem permissão o estado é temporário.

Testes em tests/treino.spec.cjs. Para revisão clínica, avaliação de usabilidade e limites comerciais, consultar [piloto](../PILOTO-V77.md).
