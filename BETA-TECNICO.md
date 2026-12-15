# ALRAMED | Revisão técnica do beta educacional

15 de dezembro de 2026 · Versão 29 · Responsável pelo produto — Caique Neves

**Recomendação** — manter o beta gratuito para estudos com casos fictícios. Nenhum bloqueio técnico foi identificado no percurso de visitante testado. O cadastro é opcional. O uso com pacientes e a oferta comercial permanecem fora do escopo desta revisão.

## Evidências desta rodada

A [publicação anterior](https://github.com/alramed/alramed/actions/runs/49565024875) passou pelos testes de navegador e pela implantação. A versão 29 corrige a abertura dos termos e das opções de privacidade por endereço direto, explicita a finalidade do beta no rodapé e alinha o contato dos termos com o site. As instruções de desenvolvimento agora incluem a compilação do painel de conta.

| Verificação | Resultado |
|---|---|
| Links diretos e contato | A falha de abertura dos termos foi reproduzida antes da correção. Os testes conferem ambos os documentos e o canal alramed.workspace@gmail.com. |
| Testes direcionados em Chromium | 18 passaram nos grupos beta, privacidade, instalação, distribuição e conta. Incluem a recusa de opcionais, o descarte do formulário e o controle de versões offline. |
| Percurso integrado de visitante | Cópia local dos arquivos públicos em /alramed/, tela simulada de 390 × 844. Foram exibidas 52 ferramentas em 18 áreas. Após recusar opcionais, foi possível abrir Wells, confirmar um exemplo sintético e fechar a avaliação. |
| Reabertura sem rede | A recusa foi preservada, a busca voltou vazia e foram encontrados Wells, PRAM, Katz e Robson. O perfil avisou sobre a falta de rede. O botão de entrada apareceu ao reconectar. |
| Rede e privacidade | No percurso local acima não houve requisições externas nem gravação de respostas na conta. O teste terminou antes da autenticação. |
| Conteúdo clínico | Fórmulas, cortes, fontes e decisões de suspensão preservados. Permanecem 20 ferramentas suspensas. |

Os [testes do repositório](https://github.com/alramed/alramed/actions/workflows/quality.yml) registram o resultado por versão. A verificação desta rodada cobre os fluxos descritos e não certifica segurança integral nem validade médica.

## Pendências por prioridade

1. **Antes de ampliar o piloto**, verificar em iPhone ou iPad e Android físicos a instalação, a abertura pelo ícone, a digitação com teclado virtual, a rotação e a reabertura em modo avião após a confirmação de disponibilidade offline.
2. **Conta opcional**, testar dois aparelhos distintos com conta de teste e perfil fictício. Enviar e restaurar separadamente perfil, favoritos e revisões, conferir o cancelamento e sair em ambos. O teste real anterior utilizou duas abas. A exclusão definitiva de uma conta descartável continua sem comprovação em produção.
3. **Privacidade**, documentar prazos de retenção, localização e condições de hospedagem ainda pendentes na [política](PRIVACIDADE.md). Confirmar o acompanhamento do canal de atendimento.
4. **Uso assistencial e comercial**, registrar a situação da consulta de enquadramento, as condições de licenciamento e as conclusões de revisão especializada por ferramenta prioritária. Preservar as decisões existentes até haver evidências para mudá-las. Ver [decisão comercial](DECISAO-COMERCIAL.md).

Para registrar um problema, informar aparelho, navegador, versão do aplicativo, passos e resultado esperado com exemplo fictício. Omitir identificadores e dados de pacientes.
