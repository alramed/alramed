# ALRAMED | Auditoria consolidada da rodada 75

**Decisão recomendada em 07/12/2026** — manter o lançamento comercial pendente. A publicação técnica já existe. A matriz não registra liberação integral para nenhuma das 52 ferramentas visíveis.

## Escopo e reconciliação

Base 97a11a9e168da498f623aa4b3c8891983be3061b. A página https://alramed.github.io/alramed/ respondeu HTTP 200 e o SHA-256 do HTML coincidiu com o arquivo local (80b1df1a45bdca556ec873a5d135eb079468370ad190df06e8942b8c729dc48c). Isso não confirma o estado do cache em dispositivos antigos.

No Chromium a 390 × 844, os 52 títulos exibidos coincidiram com os ativos da matriz, sem transbordamento horizontal inicial ou erro de página. As 20 suspensões também coincidiram por nome. Total de 72 definições. A tabela principal de APPROVAL-MATRIX.md mantém evidência, direitos comerciais e revisão médica pendentes nas 72 linhas. As revisões registradas depois da rodada 53 não equivalem a aprovação. O retrato de 65 ativas e 7 suspensas de LICENSING-REVIEW.md é histórico.

## Pesquisa fora da interface

Há 14 arquivos de implementação em review, contando 13 com sufixo candidate e a extensão SOFA. São 12 famílias técnicas. PSI e SOFA têm dois arquivos cada. Não somar esses arquivos ao catálogo.

| Grupo | Famílias |
|---|---|
| Alternativas para recursos existentes | Cockcroft-Gault, CKD-EPI, HEART, MEWS, PRAM, PSI, SOFA original e YEARS |
| Novos módulos em pesquisa | Sódio corrigido, osmolalidade e gap, equilíbrio ácido-base, déficit de água livre |

## Riscos e ordem de trabalho

1. **Distribuição das suspensas.** index.html contém as definições antes da filtragem em JavaScript. O arquivo publicado e a cópia offline podem conter esse material. A ocultação funciona na interface. Para retirar as definições da distribuição, preparar uma compilação com lista permitida, retirar referências residuais, conferir o artefato publicado e testar atualização do cache. Avaliar separadamente o histórico do repositório. Nenhuma conclusão jurídica sobre infração.
2. **Direitos e revisão clínica.** Para cada ferramenta, registrar fonte e versão, direito de uso e escopo, revisor independente, resultado, data e commit. Reconciliar as prioridades altas abaixo com as revisões posteriores. Manter as demais pendências visíveis. Documentar finalidade pretendida e concluir avaliação regulatória antes de comercializar.
3. **Automação.** O workflow quality.yml executa Playwright e condiciona a publicação ao job de navegador. Os sete scripts independentes da base em review não fazem parte de npm test. Integrá-los à CI junto com a reconciliação do catálogo. Versionar lockfile revisado e usar npm ci. A instalação auditada localmente não identificou vulnerabilidades conhecidas via npm audit. Esse resultado não cobre segurança do aplicativo, dependências futuras, privacidade, servidor ou testes de invasão.
4. **Documentação.** O README é o modelo de perfil do GitHub. Criar uma entrada com instruções de reprodução, estado de aprovação e links para relatórios históricos.

## Verificação

A suíte tem 143 testes por projeto em 18 arquivos. Configuração de Chromium, Firefox e WebKit móvel. A presença de casos por título não mede cobertura de linhas, ramos ou validade clínica. Não há percentual de cobertura instrumental nesta rodada.

Resultado local com Chromium 141 alternativo e Playwright 1.56.1 — 142 aprovados, zero falhas e um teste Phoenix desativado por suspensão. A primeira tentativa não abriu o Chromium do sistema por falta do executável. A suíte foi repetida por inteiro com o binário alternativo. Firefox e WebKit não foram executados localmente. O [workflow da base](https://github.com/alramed/alramed/actions/runs/47840986872) ainda estava em execução na consulta.

Os sete scripts independentes da base passaram localmente. Houve 21 cenários e 31 recusas em ácido-base, 96 comparações e 16 recusas em CKD-EPI, 10 exemplos e 12 recusas na triagem de eletrólitos, 26 cenários e 21 recusas em osmolalidade, 40 cenários e 18 recusas em sódio e 27 cenários e 30 recusas em déficit de água. A regressão renal confirmou duas suspensões, três resultados e 12 invalidações. Há sobreposição entre suítes.

Para reproduzir com as dependências e navegadores do Playwright instalados, executar npm test e, na raiz, o comando abaixo. O script de catálogo usa o Chromium instalado pelo Playwright ou o binário indicado por CHROMIUM_PATH.

```sh
for script in review/*-test.cjs review/renal-regression.cjs review/catalogue-audit.cjs; do
  node "$script" || exit 1
done
```

## Ativas prioritárias (10)

- PRAM — Asma pediátrica
- GAD-7
- SOFA original — soma por domínio
- YEARS
- HEART
- PHQ-9
- Cockcroft-Gault
- MEWS — original
- PSI — etapa por pontos (II–V)
- MELD 3.0 — adultos

## Outras ativas (42)

- Wells — TEP
- Wells — TVP
- PERC — Exclusão de TEP
- qSOFA
- SIRS
- CURB-65
- BISAP
- Alvarado
- RCRI — Lee
- ABCD²
- sPESI
- Killip
- ICH Score
- Child-Pugh
- Rankin modificada — mRS
- HAS-BLED
- Westley
- 4Ts
- TIMI — SCA sem supra
- Geneva revisado
- Bishop — original
- Ottawa — joelho
- Fisher modificada
- AIR — apendicite
- Katz — independência
- Hunt-Hess
- Ottawa — tornozelo
- Ottawa — mediopé
- Rockall — pré-endoscópico
- CKD-EPI 2021 — creatinina
- CKD-EPI 2021 — creatinina e cistatina C
- Glasgow-Blatchford
- Centor — original
- McIsaac
- AIMS65
- Rockall — completo
- H₂FPEF
- TIMI — STEMI
- GRACE — escore original
- PESI
- Índice de choque
- Robson — classificação obstétrica

## Suspensas (20)

- Glasgow — GCS
- CHA₂DS₂-VA
- NEWS2 — escala 1
- FLACC
- SOFA-2 — soma por domínio
- Phoenix — soma por domínio
- RASS
- mMRC
- KDIGO — categoria de albuminúria
- KDIGO — categoria de TFG
- FINDRISC
- MUST
- FOUR Score
- Pitt Bacteremia Score
- ASA — estado físico
- ISTH — CIVD manifesta
- NIHSS — itens pontuáveis
- Bedside PEWS — por subscores
- Phoenix — critérios por parâmetro
- Lawton–Brody — AIVD (0–8)

