# Conta acadêmica opcional

Em Meu perfil, o painel expande a página conta/ na mesma aba. O endereço direto redireciona para o painel antes do login para preservar a sessão ao voltar ao perfil. Apenas abrir o painel ou acessar esse endereço carrega o pacote local. Por padrão, a sessão fica em memória. A opção desmarcada por padrão usa browserSessionPersistence quando marcada. Ao voltar ao perfil, o marcador alramed-tab-auth em sessionStorage permite retomar a autenticação sem consultar o Firestore. Use Sair antes de compartilhar o aparelho. O perfil local e o online são independentes. A transferência exige permissão local e confirmação. Firestore Lite lê apenas profiles/{uid}. O SDK não é carregado nas calculadoras.

Projeto alramed-beff0, região southamerica-east1, domínio alramed.github.io. Os identificadores web em browser.mjs são públicos. Nunca incluir credenciais de serviço. Alterar firestore.rules no repositório não publica regras automaticamente.

## Verificações

Com Node 24.12 ou superior, no diretório conta, executar npm ci --ignore-scripts, npm test e npm run build. Executar os testes de navegador da raiz após a compilação. O arquivo account.js é gerado e apenas ele, index.html e account.css desta pasta são publicados.

Para os testes de regras, iniciar um emulador Firestore exclusivo para demo-alramed em 127.0.0.1 porta 8091, com Java 21. Executar node rules.test.mjs. O teste limpa apenas os dados desse projeto de demonstração no emulador.

A verificação real envolve entrar com uma conta de teste, enviar um apelido fictício, sair e restaurar em outro dispositivo. Não usar dados de atendimento. Para excluir a conta, iniciar sessão recente. A exclusão do documento precede a remoção do usuário. Em falha parcial, repetir a exclusão após entrar novamente.

## Transferência de listas

Cada envio substitui só o campo confirmado. Fav contém códigos positivos e study usa códigos negativos para revisões concluídas. Os índices de catalog.mjs são permanentes. Para ampliar o catálogo, preservar os códigos anteriores e atualizar também as regras e os testes. Nunca reordenar a tabela existente. Em caso de retirada de ferramenta, suspender o código correspondente e revisar o tratamento de cópias antigas antes da publicação.

Com o emulador local iniciado, executar também node transfer.test.mjs. Dois clientes simulam a mesma conta e um terceiro usa uma conta distinta. A autenticação é simulada, e a leitura e a escrita usam o Firestore emulado.

Publicar a versão validada das regras antes de disponibilizar a nova interface. Não gravar dados de atendimento nos perfis, listas ou testes.
