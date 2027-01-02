# Piloto opcional de interpretação em português

Este servidor é exclusivo para desenvolvimento, fora da publicação no GitHub Pages. A partir da v82, o site público também oferece geração local opcional, descrita em [Workspace](../../workspace/README.md). Este piloto anterior é independente dessa opção. O piloto usa um modelo de linguagem para escolher o assunto de perguntas em que o classificador se absteve. Não gera fatos do paciente, diagnósticos ou correções de conduta.

## Ensaio local

1. Use Node 24 e Ollama com o modelo local qwen2.5:1.5b previamente instalado. O servidor não instala modelos nem cria contas.
2. Execute `node review/ia/piloto.mjs` na raiz do projeto e abra [o piloto](http://127.0.0.1:4179/). O servidor escuta apenas no próprio computador. Não o exponha à rede.
3. Comece sem marcar a opção Ollama. Tente uma pergunta fictícia fora dos exemplos. Marque a opção e repita. Somente em caso de tema não reconhecido, a pergunta, a área e o código do último tema vão ao servidor local. Nunca insira dados reais.
4. Desligue o Ollama, repita e confira se as perguntas sugeridas permanecem utilizáveis. Encerre o servidor com Ctrl+C.

O adaptador consulta a [API local de conversa](https://docs.ollama.com/api/chat) com [saída estruturada](https://docs.ollama.com/capabilities/structured-outputs). Aceita apenas códigos de entrevista da área selecionada. A interface exibe respostas do roteiro. O servidor descarta o texto de saída do modelo e não grava as perguntas. Revisar separadamente as configurações de logs do ambiente local.

## Evidência e limites

Execute `node --test workspace/session.test.mjs review/ia/piloto.test.mjs`. O ensaio do servidor e a verificação manual do navegador na v79 usaram respostas simuladas. Inferência real, desempenho e fidelidade de classificação com esse modelo continuam pendentes. Para o piloto humano, registre apenas contagens agregadas por tema de respostas corretas, incorretas e sem correspondência. Separe as perguntas de avaliação dos exemplos de treino.

## Verificação com modelo instalado · v80

Execute `node review/ia/avaliar.mjs` em um ambiente com o Ollama local e o modelo indicado. O ensaio usa dez perguntas fictícias, verifica a disponibilidade do modelo e encaminha somente perguntas não reconhecidas pelo classificador, como no piloto. Registra apenas contagens. O código de saída 2 indica ensaio incompleto, 1 indica divergência ou ausência de chamadas ao modelo e 0 indica que a amostra passou. Nesta rodada, o serviço local estava ausente. A amostra não substitui uma avaliação independente.
