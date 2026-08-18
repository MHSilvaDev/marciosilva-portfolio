# Contexto do Projeto — Portfólio Marcio Silva

> Este arquivo vive na raiz do repositório (`CONTEXT.md`, ao lado do README.md) — cole o conteúdo na primeira mensagem do Claude Code, ou aponte pro caminho dele, pra eu (Claude) retomar sem perder o histórico de decisões.

## Quem é o cliente

Marcio Silva (GitHub: **MHSilvaDev**) — técnico eletricista industrial com 12+ anos de experiência, atualmente em transição de carreira pra desenvolvimento front-end. Cursa ADS e Engenharia de Software (EAD, UNIUBE). Quer usar este portfólio pra captar clientes freelance (landing pages e sites institucionais pra pequenos negócios).

## O que é o projeto

Portfólio pessoal estático (**HTML + CSS + JavaScript puro**, sem framework — decisão deliberada: mesma stack que ele vende pros clientes, carregamento rápido, deploy simples). Usa **GSAP + ScrollTrigger via CDN** para as animações de scroll.

## Identidade definida

- **Nome de exibição:** Marcio Silva (sem marca fantasia — nomes "Prumo" e "Vetor" foram cogitados mas descartados por conflito com empresas já existentes no mesmo mercado)
- **Handle/GitHub:** MHSilvaDev
- **Headline/tagline:** "Desenvolvedor de sites que geram clientes para pequenos negócios" (evitar "negócios locais" — ele quer alcance nacional, tem rede de contatos em Uberlândia-MG e Rio de Janeiro)
- **Sem foto de rosto** — decisão consciente (ele não se sente fotogênico). No lugar: monograma "MS" como assinatura visual

## Paleta de cores

| Uso | Cor | Hex |
|---|---|---|
| Fundo principal | Grafite profundo | `#12151A` |
| Fundo alternado (seções) | Grafite mais claro | `#1A1E25` / `#21262F` |
| Texto principal | Off-white quente | `#F5F4F0` |
| Destaque principal (CTAs) | Verde-petróleo | `#1B4B43` (hover: `#2A6B5F`) |
| Detalhes/hover premium | Bronze | `#B08D57` |
| Apoio/textos secundários | Cinza-azulado | `#4C6B8A` |

## Tipografia
- **Display:** Fraunces (serifada, usada em títulos)
- **Corpo:** Inter

## Estrutura de seções (nessa ordem)
1. **Nav** fixa, ganha blur/fundo sólido ao rolar
2. **Hero** — texto alinhado à esquerda (coluna única em telas menores, `max-width: 580px`), com um **starfield animado como fundo full-bleed de toda a seção** (ver "Histórico do visual do Hero" abaixo). A partir de **1024px** o `.hero__grid` vira 2 colunas e aparecem **4 mockups de navegador flutuantes e escalonados** do lado direito (Barbearia Premium, Odontologia Premium, Vigor Personal Trainer, AuraPen — cada um linkando pro site real), sobrepostos ao starfield. Full-width, ~108vh de altura. Badge "Disponível para novos projetos". Sem cursor customizado (removido — ver Decisões técnicas)
3. **§ 01 Sobre** — bio curta + stats animados (12+ anos, 2 graduações, 100% remoto)
4. **§ 02 Ferramentas** — faixa marquee infinita (HTML5, CSS3, JS, Git/GitHub, Vercel, Netlify)
5. **§ 03 Serviços** — 3 cards (Landing Page, Site Institucional, Ajuste/Manutenção)
6. **§ 04 Projetos** — carrossel cinematográfico, **4 slides** (Odontologia, Personal Trainer, Barbearia, AuraPen), 1 projeto grande por vez, fade suave entre eles, autoplay com pausa no hover, setas + dots. O slide do **AuraPen usa `<video>` em vez de `<img>`** (único projeto com scroll cinematográfico — um print estático não comunica), com lazy-load real (ver Decisões técnicas)
7. **§ 05 Processo/Como funciona** — 4 passos numerados (Briefing → Desenvolvimento → Ajustes → Entrega)
8. **§ 06 Contato** — CTA grande pro WhatsApp
9. **Footer** — nome, links, redes (WhatsApp, GitHub)

Os marcadores "§ 01, § 02..." substituem eyebrows genéricos — referência tirada do site do Thainan Prado.

## Referências visuais usadas na definição do estilo
- **AuraPen** (projeto do próprio Marcio: `mhsilvadev.github.io/aurapen`) — inspirou tipografia grande, preloader, estilo "produto premium"
- **Thainan Prado** (`thainanprado.com.br`) — inspirou os marcadores de seção § 01/02, stats, estrutura geral
- **iuricode.com** — inspirou grid de cases reais + FAQ + CTA direto
- Outros sites mencionados (dunks1980, kenjimmy, etc.) são referência de linguagem visual "premium/experimental" (cursor customizado, animação pesada), mas não foram inspecionados em detalhe

## Decisões técnicas já tomadas
- JS puro (não React) — justificativa: site estático, sem estado complexo, SEO mais simples, carregamento mais rápido, deploy sem build step
- GSAP via CDN liberado pelo cliente ("deixa você decidir")
- **Cursor customizado removido** — ele existia na v2 original (`#cursorDot`, decorativo, seguia o mouse) mas o Marcio pediu pra tirar. Removido de `index.html`, `script.js` e `styles.css` (`.cursor-dot`) por completo, não é feature flag nem está comentado — se quiser de volta é reimplementar do zero
- Canvas do Hero (`#heroCanvas`, Canvas 2D puro, sem libs): pausa quando sai da viewport via `IntersectionObserver` reaproveitado a cada reescrita, respeita `prefers-reduced-motion` (desenha frame estático em vez de animar) — esse padrão (observer + reduced-motion + resize debounced 200ms) é mantido entre todas as versões do visual do Hero, ver histórico abaixo
- Sem glassmorphism forçado, sem paleta genérica de IA (bege+terracota ou preto+neon) — **testamos glassmorphism nos cards do Hero e foi revertido** (ver histórico abaixo); não é uma proibição absoluta, mas até agora a linguagem visual do site rejeitou bem esse estilo
- Vídeo do slide AuraPen no carrossel de projetos (`.showcase__video`): lazy-load real via `<source data-src="...">` (sem `src` até precisar) + `IntersectionObserver` na seção `#showcase` combinado com o estado "slide ativo" do próprio carrossel — só copia `data-src`→`src`, dá `.load()` e `.play()` quando as duas condições são verdadeiras ao mesmo tempo (seção visível E é o slide ativo); `.pause()` assim que qualquer uma deixa de valer. Mesmo padrão de IntersectionObserver usado no resto do projeto

## Histórico do visual do Hero (canvas `#heroCanvas`)
O fundo animado do Hero passou por várias iterações — registrado aqui pra não repetir caminhos já testados/descartados:
1. **Campo de partículas conectadas** (v2 original) — pontos com linhas entre si, repulsão no mouse, confinado à coluna direita (`.hero__visual`).
2. **Pêndulo duplo caótico** — simulação física real (equações padrão + integração Runge-Kutta 4ª ordem), 2-3 pêndulos com rastro em gradiente bronze→verde-petróleo. Também confinado à `.hero__visual`.
3. **Campo vetorial fluido** — grade de setas com direção por ruído (soma de senos/cossenos deslocados no tempo), reagindo ao mouse num raio de 150px. Nessa etapa o canvas foi **promovido a fundo full-bleed de toda a `.hero`** (saiu de `.hero__visual`, que foi removida do HTML; virou `position:absolute; inset:0` dentro de `.hero`, com `z-index:0` abaixo do `.hero__grid`).
4. **Starfield** — entre 120–200 estrelas (raio 0.5–2px, cor bronze `#B08D57` fixa, variando só opacidade), cintilando em ciclos levemente dessincronizados entre si (fase/velocidade aleatória por estrela), posição estática (sem parallax — decisão deliberada pra não competir com o texto por cima). Sem interação de mouse. Foi adicionado `.hero__scrim` (gradiente radial escuro centralizado onde fica o texto, ~24%/46%) pra garantir contraste do título/subtítulo sobre o fundo estrelado. **Esse starfield continua ativo até hoje como fundo do Hero** — as iterações seguintes (5-7) são sobre o que fica *por cima* dele, não uma substituição.
5. **Mockups de navegador flutuantes (3 cards)** — voltamos a ter um elemento de destaque do lado direito, mas dessa vez sobreposto ao starfield (não substituindo). `.hero__grid` virou 2 colunas a partir de `min-width: 1024px`; abaixo disso os mockups somem por completo (`display:none`) pra não brigar com a legibilidade do texto. Cada card é um `<a>` real (não decorativo) apontando pro site publicado, com barra de "chrome" (3 pontos coloridos) + print real do projeto, escalonados e rotacionados (-3° a 4°), hover zera a rotação e dá `scale(1.02)`.
6. **Cards "glassmorphism" (experimento, revertido)** — o Marcio pediu 3 cards translúcidos com números/diferenciais ("4+ projetos no ar", "100% responsivo", "SEO técnico completo") flutuando com animação sutil de translateY, no lugar dos mockups. Implementado e funcional (`backdrop-filter: blur()` com fallback via `@supports`, respeitava `prefers-reduced-motion` através da regra global já existente no topo do CSS), mas **na sequência o Marcio decidiu voltar pros mockups** — achou que comunicava melhor. Fica registrado caso a ideia volte à tona, mas não é o estado atual.
7. **Mockups (4 cards, atual)** — mockups de volta, e adicionado um 4º card pro projeto AuraPen (que não estava lá antes). Layout reajustado pra caber 4: largura do card reduzida (78%→60%) e reposicionamento do escalonamento, porque a primeira tentativa deixava a AuraPen quase toda escondida atrás do card do Personal Trainer (checar sobreposição real com `document.elementFromPoint`, não só a posição da bounding box, foi o que revelou o problema).

Estrutura de camadas atual dentro de `.hero` (nessa ordem no DOM): `.hero__bg` (gradientes radiais fixos) → `#heroCanvas` (starfield, full-bleed) → `.hero__scrim` (escurece atrás do texto) → `.hero__grid` (`z-index:1`, conteúdo de texto + `.hero__mockups` a partir de 1024px) → `.hero__scroll`.

## Pendências / placeholders que ainda precisam ser preenchidos
- [x] ~~Imagens reais dos projetos em `assets/`~~ — resolvido. Prints reais já estão em `assets/`: `print-barbearia.png`, `print-clinica-odonto.png`, `print-personal-trainer.png`, `print_site_aurapen.png`, usados tanto nos mockups do Hero quanto no carrossel de Projetos
- [x] ~~Vídeo de preview do AuraPen no carrossel~~ — resolvido. `assets/aurapen-preview.webm` e `assets/aurapen-preview.mp4` foram gravados e adicionados; testado tocando de verdade (currentTime avançando) com lazy-load funcionando
- [x] ~~Links reais dos projetos no carrossel~~ — resolvido. Os 4 slides (Odontologia, Personal Trainer, Barbearia, AuraPen) agora apontam pro site real de cada projeto — mesmas URLs já usadas nos mockups do Hero. Testado, sem erros.
- [x] ~~Número real do WhatsApp~~ — resolvido. Trocado `5500000000000` pelo número real (`5534999147815`) em todas as ocorrências (hero, menu mobile, card de contato, botão da seção Contato, footer)
- [ ] Imagem Open Graph (`assets/og-image.jpg`, 1200x630px)
- [ ] Domínio real (hoje usa `marciosilva.dev` como placeholder nas meta tags/canonical/sitemap/schema.org)
- [ ] Mais projetos além dos 4 atuais, conforme ele for publicando novos (Hero e carrossel precisam ser atualizados juntos se isso acontecer — ver "Histórico do visual do Hero")

## Estrutura de arquivos
```
./   ← raiz do repositório (arquivos direto aqui, sem subpasta — GitHub Pages exige isso pra servir do domínio raiz)
├── CONTEXT.md
├── README.md
├── index.html
├── styles.css
├── script.js
├── favicon.svg (monograma "MS")
├── robots.txt
├── sitemap.xml
└── assets/ (prints reais dos 4 projetos + vídeos do AuraPen — ver Pendências pro que ainda falta: WhatsApp, og-image, links reais)
```

Essa pasta fica dentro de um workspace pessoal (`.../Projetos Freela/portifolio/`) que não tem mais nada além dela e da config local do Claude Code (`.claude/`) — nenhum arquivo de projeto solto fora daqui.

## Estado atual
Versão v2 já construída e funcional localmente. Sessão longa de refinamento do Hero e dos Projetos:

- **Hero:** starfield full-bleed cobrindo a seção inteira desde a sessão anterior; nesta sessão veio o cursor customizado removido, e 3 rodadas no elemento de destaque do lado direito (mockups → glassmorphism → mockups de novo, agora com 4 cards incluindo AuraPen). Ver "Histórico do visual do Hero" pra não repetir esses caminhos.
- **Projetos:** carrossel foi de 3 pra 4 slides (faltava o AuraPen), e o slide do AuraPen ganhou vídeo de preview real (`<video>` com lazy-load via `IntersectionObserver` + estado de slide ativo) no lugar do print estático, já que é o único projeto com scroll cinematográfico.
- **Assets:** todos os prints reais dos 4 projetos e os 2 vídeos do AuraPen (`.webm`/`.mp4`) já estão em `assets/` — as pendências de mídia da lista abaixo foram resolvidas hoje.
- **Links do carrossel:** os 4 slides de Projetos agora linkam pro site real de cada projeto (antes 3 deles eram `href="#"`).

Tudo testado visualmente via Playwright headless a cada mudança (desktop, breakpoints, mobile, hover, `prefers-reduced-motion`, e verificação de que elementos sobrepostos continuam clicáveis) — sem erros de console em nenhuma etapa.

Também foi feita uma limpeza de organização numa sessão anterior: existiam cópias soltas e desatualizadas de `index.html`/`styles.css`/`script.js` na pasta acima desta (`portifolio/`) — foram apagadas, e o `CONTEXT.md` foi movido pra dentro desta pasta. O projeto inteiro vive só aqui.

## SEO — `<head>` alinhado
O Marcio trocou o `<title>` pra **"Marcio Silva | Portfólio - Desenvolvedor Front-End"** (50 caracteres, dentro do limite recomendado ~50-60 pro Google não truncar). A partir desse título, alinhamos todo o resto do `<head>` pra ficar consistente:
- `og:title` e `twitter:title` — agora idênticos ao `<title>`.
- `meta[name="description"]`, `og:description`, `twitter:description` e o `description` do JSON-LD (`ProfessionalService`) — antes eram **3 textos diferentes** (a description original, o subtítulo do hero, e uma versão truncada dele); agora todos usam o mesmo texto de 157 caracteres (o que já estava em `meta[name="description"]`, dentro do limite ~155-160 do Google).
- Adicionado `og:site_name` (`"Marcio Silva"`) e `meta name="robots" content="index, follow"` — ambos recomendados e não existiam antes.
- O `name` do JSON-LD (`"Marcio Silva — Desenvolvimento Web"`) foi mantido como está — é o nome da entidade/negócio pro schema.org, um campo diferente do `<title>` da página, não precisa ser idêntico.

## O que normalmente vem a seguir
Revisar o restante do site com o mesmo cuidado dado ao Hero e Projetos (Sobre, Ferramentas, Serviços, Processo, Contato ainda estão como na v2 original). Das pendências que restam, as que mais pesam pra publicar de verdade são: WhatsApp real, domínio real e imagem Open Graph — todas dependem de dado que só o Marcio tem (número, domínio registrado, imagem), não dá pra resolver sem ele.
