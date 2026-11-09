# PageVault Press — site (edições anotadas de clássicos)

Landing page, checkout, biblioteca, amostra grátis, procedência e páginas legais da PageVault Press: edições anotadas de
clássicos em domínio público, com a procedência de cada texto documentada. A edição em destaque é **Frankenstein (texto
de 1818)**; a estante tem as quatro obras do lançamento. Direção visual **C — Ficha de Procedência** (aprovada em
2026-11-09 no 05/09). Mesmo molde e stack do `ebook-meadow` e do `motor-page`. Fonte do design: as telas exportadas em
`figma/` (capa, 01–05, **06 Website Design**, **07 Design System**, 08, 09).

Copy do site em **en-US**, preço em USD, só cartão. Comentários de código em pt-BR.

## Rodar

```bash
npm install        # o .npmrc já liga legacy-peer-deps
npm run dev        # http://localhost:5210
npm run checkout   # endpoint de pagamento em :8787 (o Vite proxia /api/* para ele)
npm run build      # tsc + vite build → dist/  (npm run preview → :5211)
npm run lint && npm run typecheck && npm test
python scripts/make-samples.py   # regera a amostra-modelo (PDF A5 + EPUB) de public/samples
```

## Stack

React 19 · Vite 8 · TypeScript (strict) · Tailwind CSS v4 · **Framer Motion** (`motion/react`) · fontes self-hosted
(@fontsource: **Piazzolla** 400–800 nos títulos, preço e textos de comparação; **Host Grotesk** 400/500/700 em interface e
corpo; **Geist Mono** 400/500 em datas, números de ficha e rótulos).

## Telas

| Rota                                   | Tela do Figma (06)            | Estados                                                                                                                                                                                                 |
| -------------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                                    | Home desktop 1440 / mobile 390 | herói com título, página de rosto + e-reader, barras de vigência + carimbo 1818 e ficha · "What's in the record" · lado a lado (scan × edição) · para quem é · estante das 4 edições · preço · errata do reembolso · FAQ. Mobile: menu em tela cheia e barra fixa de compra |
| `/checkout`                            | Checkout 2thx — 7 estados     | inicial · processando (sem clique duplo, "Do not close this page") · recusado (`?payment=declined`) · erro de rede ("Check my library first") · sucesso = `/thanks`. `?edition=<slug>` escolhe a obra. No mobile o resumo vira "Order: Frankenstein · US$14.00" |
| `/thanks`                              | /thanks desktop / mobile      | `?ref=` → "Thank you. Your edition is ready." + recibo em etiqueta (edição, valor, reembolso até a data, atualizações) · sem `ref` → "We couldn’t find this order."                                     |
| `/access`                              | /access + Biblioteca          | ficha sobre papel pautado (erro com ícone + texto, foco no campo) · link enviado (resposta neutra) · link expirado · pagamento em confirmação · "Your editions" · arquivos sendo preparados · download falhou |
| `/sample`                              | sitemap 04                    | Letters I–IV + capítulo 1 em PDF e EPUB, sem cadastro · amostra falhou (nova tentativa + link direto, `?sample=fail`)                                                                                   |
| `/provenance`                          | sitemap 04                    | como escolhemos e corrigimos os textos, em linhas de ficha, + histórico de versões (`#versions`)                                                                                                        |
| `/terms` `/privacy` `/refund` `/contact` | sitemap 04                  |                                                                                                                                                                                                         |
| qualquer outra                         | 404                           | "This page is not in the record." + ficha com o endereço pedido, status e o **endereço mais próximo** (distância de edição), barra "1818 → 404", `noindex`                                               |

`/editions` leva a `/#editions` e `/editions/frankenstein` leva à home (ver Diferenças).

URLs de demonstração: `/access?token=demo`, `/access?token=expired`, `/access?order=pending`, `/access?files=preparing`,
`/access?download=fail`, `/thanks?ref=PV-DEMO`, `/checkout?payment=declined`, `/checkout?edition=dracula`,
`/sample?sample=fail`, `/editions/frankenstien` (404 com sugestão).

## Onde mexer

- Texto: `src/shared/content.ts` (todo o copy, números da ficha `RECORD`, contato, histórico de versões, legais).
- Catálogo: `src/shared/editions.ts` (as 4 obras, preço por edição, regra britânica de reimpressão `freeToReprint`,
  eixo 1800–2000; com testes).
- Tokens: `src/styles.css` (`@theme` copiado do 07: cores, Piazzolla/Host Grotesk/Geist Mono, escala com `clamp` entre
  390 e 1440, raios 0/2/4/pill, motion; utilitários `label`, `display`, `text-hero`, `ruled` e a grade `.hero-grid`).
- Assinaturas da direção: `Stamp.tsx` (carimbo), `VigenciaBars.tsx` (barra de vigência + ano contando), `DiffText.tsx`
  (marcação de diferença), `RecordRow.tsx` (linha de registro + código de barras), `EditionMockup.tsx` (página de rosto
  recomposta + e-reader).
- Seções da home: `src/features/home/sections/` (`Hero`, `Proof` = registro + lado a lado, `Shelf` = para quem é +
  estante, `Offer` = preço + errata + FAQ).

## Motion

- Tokens do 07: instant 80, fast 160, base 240, stagger 60, bar 600, count 900 ms; easings standard `(0.2,0,0,1)` e out
  `(0,0,0.2,1)`. Só opacidade e transform.
- Herói (06 "Hero motion"): depois de 300 ms as barras crescem da esquerda (600 ms, 60 ms entre elas), o ano final conta
  em mono (900 ms) e as linhas da ficha sobem 12 px. O carimbo entra girado −40° e assenta.
- Seções: o fio horizontal se desenha (240 ms) e o conteúdo sobe 12 px com fade. Na comparação, cada marcação acende em
  sequência (160 ms, 120 ms entre elas). Botão: tinta → ultravioleta em 160 ms. Barra fixa sobe em 240 ms.
- Com "reduzir movimento": barras inteiras com o ano final, carimbo parado na posição de leitura, todas as marcações
  acesas, seções no lugar, troca de cor sem transição, giro de "Processing…" parado.
- O número que conta é só visual (`aria-hidden`); o texto "first printed 1818, free to reprint 1860" está no DOM desde o
  início.

## Conteúdo fictício e provisório

Marcados `FICTÍCIO` em `src/shared/content.ts` e `src/shared/editions.ts` (o 09 deixa tudo em aberto):

- produto, catálogo (Frankenstein, Pride and Prejudice, Moby-Dick, Dracula) e ordem de lançamento; preço **US$14 por
  edição**; reembolso de 14 dias; e-mail `help@pagevaultpress.com`; textos legais;
- **números da ficha** (214 notas, 38 correções, 12 erros de OCR, versão 1.3) e o histórico de versões: o 05 e o 09 dizem
  que são exemplos do formato, não dados de uma edição pronta;
- nomes e tamanhos dos arquivos da biblioteca; os arquivos `public/samples/frankenstein-sample.{pdf,epub}` são amostras
  de uma página geradas por `scripts/make-samples.py` (o "Download the EPUB now" do `/thanks` aponta para a amostra);
- **anos de "free to reprint"**: calculados pela regra britânica de 1842/1911 (`freeToReprint`, testada contra os anos do
  06). O 09 pede revisão jurídica obra a obra antes de publicar.
- **Página de rosto:** recomposição tipográfica do texto real de 1818, em tons de cinza (07). O 09 pede trocar pela
  digitalização com licença verificada. Não há foto nem imagem gerada por IA no site (09: só vetor e tipografia).

**Autor/editor em aberto:** o 09 deixa autoria e credencial de fora de todas as telas; o site não inventa um.

## Pagamento (2thx · Dominipay / Stripe Connect) — mesmo molde do gta-vi

1. `/checkout?edition=<slug>`: **Pay US$14.00** → `POST /api/checkout` com `{ product: '<slug>', ref }` (ref `PV-…`).
2. `server/checkout.mjs` monta `{ token, secret, amount, method_pay: 'card', postback, return_url }`, chama
   `POST {DOMINIPAY_API_URL}/api/wallet/deposit/payment` e devolve o `checkout_url`; o browser redireciona.
3. O provedor devolve para `/thanks?ref=<pedido>`. `/api/webhook` hoje só registra o recebimento; liberar a biblioteca
   entra ali.
4. Sem credenciais: `503 not_configured`, a tela mostra "We could not confirm the payment" e nada é cobrado.

Preço autoritativo no servidor: `PRICES = { frankenstein: 14, 'pride-and-prejudice': 14, 'moby-dick': 14, dracula: 14 }`.
**Ao mudar `price` em `editions.ts`, atualize os dois.** Testado contra uma API Dominipay falsa local, pelo proxy do
Vite: `return_url /thanks?ref=PV-…`, `amount: 14` mesmo com `amount`/`price` adulterados no body, edição inválida → 400,
sem credenciais → 503. A cobrança real ainda depende das credenciais no `.env`.

Produção: `dist/` no nginx (`deploy/ebook-page-vault.conf`) e `server/checkout.mjs` sob systemd/supervisor em :8787. O 08
propõe Astro + Cloudflare Pages; o site segue o molde React/nginx dos outros projetos (ver Diferenças).

## Diferenças conscientes em relação ao Figma

- O checkout do 06 desenha o formulário de cartão da 2thx (e-mail, cartão, validade, CVC, nome). Como o cartão é digitado
  na página hospedada, o `/checkout` daqui mostra o pedido, o botão e os estados processando / recusado / erro de rede; a
  validação dos campos acontece na página do provedor. O sucesso ("Payment approved… Taking you to your download") é o
  próprio retorno para `/thanks`.
- **Carimbo:** o 07 pede uma volta a cada 40 s, parando no hover. O molde não permite nada em loop, então o carimbo entra
  girado −40° (o "início" do Hero motion do 06) e assenta uma vez.
- `/editions` e `/editions/<obra>` (sitemap 04) não têm tela no 06: a home é a página do Frankenstein e a estante fica em
  `/#editions`; os endereços redirecionam para lá. As outras três obras vão direto ao checkout pela estante. `/set`
  (conjunto) ficou de fora: o 09 ainda decide se haverá conjunto.
- `/sample`, `/provenance` e `/contact` não têm tela no 06; seguem a ficha da direção C (linhas de registro, fios, mono).
- No herói, a ficha (fonte, notas, correções, versão) aparece a partir de 1024 px; abaixo disso a mesma informação vem
  logo em seguida, em "What's in the record" (o mobile do 06 também não a mostra no herói).
- `/thanks` não sabe o e-mail nem o final do cartão (ficam na 2thx): diz "the email you used at checkout" e "by card".
- 08: Astro + Cloudflare Pages; aqui o stack é o do molde (React + Vite + nginx), como nos outros sites.
- Banner de cookies não foi incluído: o site não usa cookies não essenciais nem analytics.
