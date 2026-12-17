# Workspace Clínico

**Etapa 3 de 12 · 16 de dezembro de 2026 · Interface de treinamento**

O objetivo é ajudar o estudante a treinar uma consulta fictícia, organizar o registro e escolher o que precisa praticar depois. A primeira entrega pública completa será o Workspace 1.0, com anamnese geral, exame físico e PDF. As questões de residência ficam para um ciclo posterior.

## Uma consulta de exemplo

Em um exercício de entrevista, o estudante registra o motivo da consulta. Na revisão, informa que deixou de perguntar quando a queixa começou e como evoluiu. O paciente fictício não soube informar as alergias.

| Registro | O que aparece na revisão |
|---|---|
| Motivo da consulta registrado | Item documentado, sem julgamento de acerto |
| Início e evolução não investigados | Duas omissões e uma sugestão para praticar a cronologia |
| Alergias não informadas pelo paciente | Informação indisponível, sem penalização |
| Exame físico em branco | Pendente, sem presumir normalidade |

O estudante pode corrigir o registro antes de concluir. Ao concluir, pode escolher a sugestão “Organizar a evolução temporal”. O núcleo pode devolver somente o identificador da competência, a versão do formato e o estado inicial de revisão. A integração com Meus Estudos virá depois. Nenhuma questão de prova é necessária para este fluxo.

## Decisões de arquitetura

- **Sessão.** Uma consulta por vez em memória. O caso piloto é demo-01, sintético e limitado a quatro objetivos de entrevista. O estudante inicia o rascunho, revisa, pode voltar a editar, conclui e descarta. A conclusão bloqueia edições. O descarte encerra o acesso pelo módulo. A futura tela deve remover também sua prévia e os campos do DOM.
- **Modos.** Guiado mostra as perguntas e a explicação de cada etapa. Livre reduz as instruções. Os dois utilizam os mesmos registros e identificadores. Alternar o modo não apaga o trabalho.
- **Modelo comum.** Contexto fictício, queixa, história, revisão de sistemas, antecedentes, medicamentos e alergias, hábitos e contexto social, exame e síntese. A interface apresenta 41 campos. Um deles é a observação geral do exame físico, a ser expandida na etapa 4. Nenhum dado pessoal real ou identificador de paciente é solicitado.
- **Especialidades.** Começar por Clínica Médica. Cada extensão poderá acrescentar campos, objetivos e orientações com fonte, versão e revisão própria. Manter identificadores estáveis independentemente do texto, idioma ou posição. A expansão prevista inclui Cardiologia, Neurologia, Pediatria, Ginecologia e Obstetrícia, Medicina de Família e Comunidade, Psiquiatria, Gastroenterologia, Pneumologia e Urgência e Emergência.
- **Qualidade do registro.** A revisão mostra documentados, pendentes, omitidos, não informados e não aplicáveis em grupos distintos. O total se refere aos objetivos do caso. Preenchimento não mede qualidade clínica. Sem nota, diagnóstico ou inferência automática sobre a competência do estudante.
- **Estudos.** Cada campo pode apontar para uma competência. Só os objetivos omitidos explicitamente geram sugestões. Eliminar duplicatas. A seleção é voluntária. O formato proposto é `{version:1,id:"workspace/entrevista.cronologia",reviewed:false}`. Manter separado de `alramed-study-v1`, dos identificadores `lab/` e dos índices da conta. Na futura integração, prever consentimento, exclusão e um novo exercício de reavaliação. Não copiar o relato ou o exame para o histórico.
- **Documentos.** A prévia e o PDF devem usar apenas o registro confirmado, identificar o exercício fictício e preservar ausências de informação. O PDF gerado pelo usuário é uma cópia externa à sessão. Modelos em branco não devem carregar respostas anteriores.
- **Privacidade.** Nada de texto da consulta em URL, logs, análises, armazenamento, cache offline ou conta. Inicialmente sem recuperação ao recarregar. Avisar antes de iniciar. Dentro da aplicação, pedir confirmação antes de abandonar um rascunho preenchido. Limpar campos ao descarregar e verificar a restauração do navegador.
- **IA futura.** O núcleo permanece independente de provedor. Uma futura chamada opcional deverá usar um servidor, sem credenciais no cliente. Limitar o envio a dados fictícios selecionados, explicitar o custo e permitir recusa. Mostrar sugestões lado a lado com o original e exigir confirmação de cada mudança. Uma falha do serviço deve preservar a edição manual. Não há integração externa nesta versão.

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

A interface da etapa 3 fica em `workspace/`. Faça o teste de integração com `npm test -- tests/workspace.spec.cjs`. A página utiliza o núcleo diretamente. O roteiro inclui 41 campos em nove seções e a revisão de quatro objetivos de entrevista. As sugestões são temporárias. Somente HTML, CSS e os módulos de interface e sessão entram no pacote público do Workspace. A atualização do cache é verificada pelos testes de PWA.

## Fontes e limites da anamnese geral

A estrutura e as perguntas são próprias. Referências de organização da história e dos sistemas consultadas em 16/12/2026 incluem [Medical History, StatPearls](https://www.ncbi.nlm.nih.gov/sites/books/NBK534249/), [FMUSP, anamnese e cronologia](https://www.fm.usp.br/neurologia/disciplinas-regulares/exame-neurologico-para-aulas) e [Washington University, exemplo de revisão de sistemas](https://fertility.wustl.edu/app/uploads/2020/03/NewPatientPacket3.13_Couple.pdf#page=12). Não foram incorporados documentos, escalas ou questões de terceiros. Roteiro introdutório para exercício fictício de adultos, sujeito a revisão clínica independente.

A entrevista distingue informação ausente no caso de informação desconhecida pelo paciente. O registro preserva ambos os estados. Os dois ficam fora das sugestões de omissão. A revisão mostra itens pendentes por seção e permite editar diretamente antes da conclusão. A devolutiva identifica os quatro objetivos específicos do caso demo-01. O contador de campos definidos não é uma medida de competência.
