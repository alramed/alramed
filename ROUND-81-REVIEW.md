# Rodada 81 • Privacidade e segurança no beta educacional

Base 9d60092, 8 de dezembro de 2026. Usar apenas casos fictícios. Esta revisão técnica não certifica conformidade com a LGPD nem autoriza uso assistencial ou lançamento comercial.

## Fluxos observados

| Fluxo | Destino e duração | Controle |
|---|---|---|
| Busca e respostas | Memória da página, sem API clínica identificada | Fechar ou trocar de especialidade remove respostas e resultados. A busca permanece ao fechar para facilitar a navegação. Ao sair da página, pagehide tenta limpar ambos. |
| Tema e favoritos | localStorage da origem, até exclusão ou limpeza pelo navegador | Gravação por escolha do usuário. O botão no rodapé remove apenas as duas chaves da aplicação. Títulos podem sugerir interesses de saúde. |
| Arquivos offline | Cache Storage, página, manifesto e ícone | Cache v8, leitura restrita à versão atual. Limpeza manual pelos dados do site. |
| Hospedagem | GitHub Pages registra IP para segurança | Aviso no rodapé. Confirmar retenção e demais condições com o fornecedor. Links externos abrem sob políticas próprias. |

## Verificação reproduzível

Executar npm ci, instalar os navegadores do Playwright e executar npm test. Em tests/privacy.spec.cjs, o cenário sintético do PHQ-9 verifica requisições observáveis da página, cookies acessíveis ao script e armazenamento local e de sessão. Também verifica descarte ao fechar, remoção seletiva das preferências e integridade da política de conteúdo. Não cobre logs internos do provedor, todo tráfego do dispositivo, extensões, restauração pelo sistema operacional ou exclusão forense da memória.

A política CSP aceita os blocos de código e estilo pelos respectivos hashes, restringe conexões à origem e bloqueia envio de formulários. A origem pode ser compartilhada por outros projetos. A política em meta não protege contra incorporação em frames. Avaliar origem exclusiva e cabeçalho HTTP frame-ancestors antes da distribuição comercial. Não há garantia de limpeza após encerramento abrupto.

## Pendências antes do lançamento

- Identificar controlador e canal para direitos dos titulares. Documentar finalidades, bases legais por fluxo, operadores, retenção, descarte e eventual transferência internacional.
- Definir responsáveis e procedimento de resposta a incidentes. Reavaliar o tratamento de dados de saúde antes de introduzir cadastro, histórico, telemetria ou sincronização.
- Validar em dispositivos compartilhados reais, revisar a hospedagem e obter revisões clínica, regulatória e de licenças separadamente. O catálogo e as fórmulas permanecem inalterados.

[LGPD, especialmente arts. 5º, 6º, 9º, 11, 18, 33, 37, 46 e 48](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm) · [GitHub Pages e registro de IP](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
