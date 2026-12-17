# Manutenção do ALRAMED

## Alterar uma calculadora

1. Identifique título, versão, população e situação na [matriz](APPROVAL-MATRIX.md). Consulte a fonte primária e a diretriz aplicável. Registre unidades, exclusões, arredondamento e incertezas no relatório da rodada.
2. Mantenha protótipos em `review/`. Para mudanças clínicas, documente a avaliação independente segundo o [protocolo](CLINICAL-VALIDATION-PROTOCOL.md), junto com direitos, finalidade e decisão de publicação. Evite dados reais de pacientes nos exemplos, logs e capturas.
3. Teste cada limite abaixo, no ponto e acima. Confira entradas ausentes, unidades incompatíveis e limpeza do resultado anterior. Inclua casos independentes da implementação em `tests/` ou scripts com sufixo `-test.cjs` ou `-regression.cjs` em `review/`.
4. Se a composição do catálogo mudar, reconcilie títulos, referências, favoritos, matriz e contagens dos testes. Confira as suspensões no HTML distribuído. Para alterações de cache, revise `sw.js` e valide a migração e a reabertura offline.

## Atualizar dependências

Use Node.js 22 para reproduzir o ambiente da automação. Execute `npm ci` para instalar a árvore registrada. O comando substitui a pasta local node_modules. Em caso de divergência, revise a mudança do manifesto antes de gerar outro arquivo de versões.

Para atualizar o Playwright, ajuste também a tag da imagem oficial e a verificação de versão no workflow. Selecione uma versão revisada e substitua X.Y.Z no comando abaixo. Confira o diff do manifesto e do lockfile, inclusive origens dos pacotes e hashes. Registre os dois arquivos na mesma alteração.

```sh
npm install --save-dev --save-exact @playwright/test@X.Y.Z
git diff -- package.json package-lock.json
npm ci
npm audit
npx playwright install --with-deps chromium firefox webkit
npm test
```

Se uma vulnerabilidade for informada, registre o pacote, o caminho da dependência e a versão corrigida. Reavalie o impacto e repita os testes após a atualização. O lockfile cobre os pacotes npm. A imagem do executor, as ações e os binários de navegador têm ciclos próprios.

## Conferir a publicação

A [automação](.github/workflows/quality.yml) usa npm ci e verifica avisos de segurança com npm audit. O nível alto ou crítico reprova a etapa. Falhas de consulta também exigem investigação. Examine o log do job browser-tests e o relatório Playwright quando disponível. A publicação depende do sucesso do job e da execução na main fora de pull requests.

Confira os quatro arquivos publicados — index.html, sw.js, manifest.webmanifest e icon.svg — contra o commit aprovado. Teste busca, cálculo, limpeza, favoritos e modo offline. Se houver regressão, identifique o último commit aprovado, prepare uma reversão específica, execute a suíte e confirme a nova publicação. Preserve o histórico das revisões.

## Política de conteúdo

Após editar script ou estilo em index.html, execute `node scripts/update-csp.cjs` e depois `node scripts/update-csp.cjs --check`. Teste também a atualização offline e incremente a versão do cache ao distribuir uma nova interface.

## Interface das calculadoras • 12 de dezembro de 2026

O formulário organiza critérios e resultado em colunas quando há pelo menos 850 pixels de largura interna. O título da saída acompanha o tipo de ferramenta. Verificação local em Chromium com Wells para TEP, PRAM, Katz, Robson e CKD-EPI por creatinina, com 390, 820 e 1440 pixels nos dois temas. Em cada percurso, foram conferidos confirmação, exibição do resultado, largura da página e limpeza. Passaram os testes de preservação, regressão renal e política de conteúdo. As capturas da consulta regulatória retratam a versão anterior identificada no anexo.

## Catálogo • 12 de dezembro de 2026

Cada cartão apresenta a especialidade filtrada ou a primeira área cadastrada, com as demais em texto secundário. Os controles de especialidade e favoritos levam aos resultados. A estrela tem ação independente da abertura do cartão.

Testes locais no Chromium em 390, 820 e 1440 pixels. Verificados os quatro atalhos, o filtro de Pediatria, a volta às especialidades, a inclusão e remoção do PRAM nos favoritos e a abertura da calculadora nos dois temas. Conferida a preservação de Wells, PRAM, Katz e Robson. Teste em dispositivos físicos pendente.

## Meus estudos • 13 de dezembro de 2026

A área utiliza as disciplinas com calculadoras ativas. Cada revisão é independente por disciplina e marcada manualmente. A permissão study no registro de escolhas é opcional. Escolhas antigas mantêm o recurso temporário. A chave alramed-study-v1 registra somente disciplina, título e marcação. Remover a permissão apaga as listas salvas.

Testes direcionados em tests/study.spec.cjs e tests/privacy.spec.cjs. Conferidos também menu, remoção e limpeza em Chromium com larguras de 390, 820 e 1440 pixels. Verificação em iPad físico pendente.

## Navegação de estudos • 13 de dezembro de 2026

Meus estudos abre em #estudos, com navegação lateral em telas largas e barra inferior até 850 pixels. A troca de seção preserva as listas na memória e descarta o formulário clínico aberto. O salvamento entre recargas depende da permissão já existente. O teste de histórico em tests/study.spec.cjs cobre a volta pelo navegador com uma revisão temporária. Conferência local em Chromium com larguras de 390, 820 e 1440 pixels. Verificação física no iPad pendente.

## Perfil opcional • 14 de dezembro de 2026

Perfil em #perfil com uso temporário, permissão de armazenamento independente, edição e exclusão. Acesso de visitante preservado. Cache v19. Sem alteração de cálculos ou licenças.

Passaram 11 testes direcionados de perfil, estudos e privacidade, a verificação de CSP, a regressão de preservação e o teste simulado de conta. Conferência em Chromium com larguras de 390, 820 e 1440 pixels. Pendentes o teste em iPad físico e a ativação do Firebase descrita em conta/README.md. A integração experimental permanece fora da publicação.

## Contato • 14 de dezembro de 2026

Atualizados os três links de contato do site, a política de privacidade e a minuta de consulta. Cache v20. Verificados os destinos e os textos dos links e a preservação dos scripts. Pendentes a confirmação de recebimento na nova caixa e o acesso ao Firebase.

## Conta Google • 14 de dezembro de 2026

Domínio autorizado e regras individuais publicadas no Firestore. Página de conta separada das calculadoras, autenticação em memória e transferência manual dos quatro campos acadêmicos. Atualizadas a política e a publicação estática. Cache v21.

Passaram 25 verificações no emulador do Firestore e 12 testes locais no Chromium, incluindo transferência simulada, privacidade e cache. Teste do adaptador e CSP aprovados. Auditoria npm da conta sem alertas. Pendente validar uma sessão real entre dispositivos e exclusão com conta de teste.

## Transferência de listas em teste • 14 de dezembro de 2026

Preparados controles separados para favoritos e revisões com confirmação, permissões locais e atualização entre abas. As listas usam apenas códigos do catálogo. Transferência do perfil verificada com dois clientes da mesma conta simulada e uma conta distinta. Passaram 40 testes das regras no emulador, os testes do adaptador e 17 testes direcionados em Chromium. Após autorização, as regras ampliadas foram publicadas e conferidas após recarga. Login Google, gravação e restauração do perfil fictício passaram no site público. O teste real utilizou duas abas do mesmo navegador. Validação em dois dispositivos físicos pendente.

## Conta em Meu perfil • 15 de dezembro de 2026

A conta abre na mesma aba, sob demanda, com tema e altura adaptáveis. O login Google continua usando a janela de autenticação. Recolher o painel preserva a sessão. A página direta continua disponível. Cache v23. Catálogo de calculadoras preservado.

Passaram 19 testes direcionados em Chromium, incluindo sessão simulada, restauração no mesmo documento, saída, falha de conexão, privacidade e acesso sem conta. Painel conferido em larguras simuladas de 375, 820 e 1440 pixels. Validação em dois dispositivos físicos pendente.

Na primeira execução remota, o WebKit móvel carregou o pacote real em dois cenários simulados. O grupo de simulação agora controla as requisições no contexto inteiro, bloqueia o service worker só nesse grupo e verifica a presença da simulação antes de entrar. O teste com o pacote real e os testes de cache continuam com o service worker ativo.

## Retorno ao perfil após o login • 15 de dezembro de 2026

O acesso direto a /conta/ agora abre o painel em Meu perfil antes da autenticação. O botão para continuar recolhe o painel sem navegar nem descartar a sessão. A confirmação aparece junto ao e-mail e há um atalho para as permissões locais. Corrigida a abertura da política de privacidade por âncora na mesma aba. Cache v24.

Passaram 19 testes em Chromium, incluindo o endereço direto, login simulado, permissões, retorno ao formulário e saída. Sessões de abas antigas não são migradas. Recarregar encerra a sessão. Pendente validação em aparelhos físicos.

## Sessão opcional e revisões • 15 de dezembro de 2026

O login permanece em memória por padrão. “Manter-me conectado nesta aba” permite retomar a sessão no perfil após atualizar. O painel mostra nome, foto disponível e saída. A política de privacidade acompanha a mudança. Perfil, favoritos e estudos continuam com transferências individuais confirmadas.

Meu perfil ganhou acesso aos favoritos. Meus estudos abre a próxima pendência da disciplina sem marcar conclusão. Nenhuma fórmula ou regra clínica foi alterada.

Verificação local com npm test --prefix conta, build do painel e 19 testes Chromium de conta, perfil, estudos e privacidade, incluindo simulação de retomada em 360 px. Verificar também o login Google na publicação e a saída após recarregar.

## Busca e início em telas menores • 15 de dezembro de 2026

Resultados aparecem antes das especialidades durante a busca. Enter leva ao título, inclusive sem resultados. Limpar busca devolve o foco ao campo. O resumo do catálogo ocupa uma linha e o atalho Instalar leva às instruções após as especialidades. Ícones vetoriais na navegação móvel. Cache v26.

Passaram 36 testes locais em Chromium de início, busca, navegação, modo offline, privacidade, perfil e estudos. A nova cobertura inclui larguras de 320, 390, 820 e 1280 px. Sem alterações em conteúdo clínico. Fica pendente a conferência com teclado virtual em aparelhos físicos.

## Navegação nas calculadoras • 15 de dezembro de 2026

Atalhos internos levam aos critérios, ao resultado e às referências sem trocar de página. Campos de seleção e numéricos têm contagem de preenchimento. A confirmação com um desses campos vazio ou inválido oferece um atalho até ele. Critérios de marcação continuam independentes. A escolha longa aparece por extenso abaixo da lista. A fonte foi separada das limitações e o aviso educacional continua visível. Cache v27.

Passaram 27 testes Chromium de interface, uso básico, segurança de entrada e estudos. Comparação textual confirmou a preservação dos dados do catálogo, do cálculo e das faixas. A verificação da interface em celular e tablet foi simulada. Teste em aparelhos físicos permanece pendente.

## Instalação e acesso offline • 15 de dezembro de 2026

O painel diferencia instalação, acesso offline e disponibilidade de versão nova. Inclui instruções para Safari, Chrome e computador e ícones PNG exportados do SVG existente. A verificação consulta o worker ativo e os seis arquivos públicos. Nenhum perfil ou formulário entra no cache. A nova versão é preparada sem recarregar a avaliação aberta. A verificação manual também permite recuperar arquivos ausentes.

Ao publicar alterações na interface ou no catálogo, incrementar juntos VERSION em sw.js e alramed-version no HTML. O worker recusa uma página com versão divergente. Manter os arquivos de instalação na lista pública do workflow.

Passaram 38 testes locais de instalação, atualização, distribuição, busca, conta e privacidade. Em Chromium, simulamos perda de arquivo e troca de versão com avaliação fictícia, seguida de reabertura offline. A instalação pelo sistema operacional em aparelhos físicos continua pendente.

## Workspace Clínico · v36

Em 16/12/2026, a etapa 2 adicionou a interface educacional de Clínica Médica. Executar `node --test workspace/session.test.mjs` e os testes Playwright de Workspace e PWA ao alterar o módulo. Manter a lista pública de arquivos de workspace/ no workflow e em sw.js compatível com os servidores de teste. Excluir testes e documentação do cache. Nunca armazenar rascunhos no service worker.
