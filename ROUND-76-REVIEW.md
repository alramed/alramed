# Rodada 76 — distribuição das 52 calculadoras ativas

Base d8554d75ee164818f864f675daef25f2e28d109c. O catálogo foi materializado depois de aplicar as revisões da versão anterior. A comparação profunda dos 52 objetos em ordem foi idêntica. O HTML passou de 132.573 para 94.645 bytes. Removidos os 20 objetos suspensos, a filtragem em tempo de execução, os fluxos exclusivos de Phoenix, NEWS2 e KDIGO, aliases e a lista desatualizada de instrumentos em preparação. Referências clínicas nas ferramentas ativas permanecem, inclusive Glasgow-Blatchford, que é uma ferramenta distinta. Favoritos antigos fora do catálogo são ignorados.

A distribuição Pages inclui apenas index.html, sw.js, icon.svg e manifest.webmanifest. O histórico Git, os testes e a matriz de aprovação foram preservados. Esta alteração não apaga cópias já obtidas. A ativação do service worker v7 após reconexão remove o cache anterior. Dispositivos sem acesso à nova versão podem continuar com o conteúdo antigo.

## Reprodução

Com Playwright instalado, executar npm test e node review/catalogue-audit.cjs. O teste de distribuição lê as suspensões da matriz, verifica os quatro arquivos e simula a migração do cache no Chromium. O teste de catálogo confere os títulos visíveis, inclusive em largura de 390 pixels. A regressão renal passou a verificar ausência das definições KDIGO na origem. O processo de publicação continua condicionado à CI. A remoção não altera o estado das aprovações clínicas e comerciais.

Resultado local no Chromium 141 com Playwright 1.56.1 — 144 aprovados, um teste Phoenix suspenso e nenhuma falha. Os sete scripts de regressão e a auditoria do catálogo passaram.
