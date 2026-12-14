# Conta Google experimental

O site publicado não carrega esta pasta. O perfil local funciona sem Firebase.
O teste `node conta/test.mjs` usa um SDK simulado e não verifica as regras do servidor.

## Antes de oferecer cadastro

1. Criar um projeto Firebase dedicado no plano Spark, sem faturamento, registrar um app web e habilitar Google em Authentication. Autorizar apenas os domínios necessários. Criar Firestore em modo de produção.
2. Validar firestore.rules no emulador com visitante e dois usuários. Negar listagens, gravação de campos extras e acesso cruzado. Publicar as regras no projeto dedicado antes de conectar a interface.
3. Integrar uma versão fixa do SDK modular por meio de um pacote local. Passar a googleAccount a configuração pública do app e as exportações de firebase/app, firebase/auth e firebase/firestore. Nunca incluir credenciais administrativas. Revisar CSP, cache e publicação em homologação.
4. Informar o tratamento de dados e o provedor na política de privacidade. Manter a opção de visitante. Carregar o SDK apenas após opção expressa. Acionar enter por gesto do usuário. Oferecer envio e restauração manuais com confirmação antes de sobrescrever. Limpar a visualização remota ao sair. Nunca enviar dados clínicos, resultados, favoritos ou revisões.
5. Testar cancelamento, troca de usuário, indisponibilidade, cotas, saída e exclusão. Solicitar autenticação recente antes de remove. Se só a exclusão do documento funcionar, informar a falha parcial e permitir repetir a exclusão da conta. Excluir o perfil do dispositivo é uma ação independente.
