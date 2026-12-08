# Rodada 81-B • Escolhas de privacidade

O aviso no início da página não bloqueia o catálogo. Sem decisão válida, tema e favoritos funcionam em memória. Aceitar permite salvar ambos, recusar preserva apenas o registro da escolha e personalizar permite habilitar cada finalidade separadamente. Preferências antigas sem permissão ficam inativas até autorização e são excluídas em caso de recusa.

Em Privacidade → Alterar escolhas de privacidade, desativar uma finalidade remove sua chave. Apagar favoritos e tema limpa os valores e mantém a decisão. Para reiniciar o aviso, limpe os dados do site. Se o navegador bloquear armazenamento, o aviso pode retornar.

A chave alramed-consent-v1 guarda apenas dois valores booleanos, sem identificador. O cache offline de arquivos públicos e os registros da hospedagem permanecem independentes. Nenhuma ferramenta de publicidade ou análise foi adicionada.

Testes em tests/privacy.spec.cjs e tests/smoke.spec.cjs cobrem ausência de gravação opcional, recusa, persistência autorizada, personalização, revogação e dados anteriores. Revisar o aviso antes de adicionar novas finalidades. Permanecem as pendências da rodada 81.
