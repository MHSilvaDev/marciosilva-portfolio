# Portfólio — Marcio Silva (v2)

Site estático (HTML/CSS/JS + GSAP via CDN) pronto para deploy no Vercel ou Netlify.

## O que mudou da v1 para a v2

- **Preloader** de entrada com contagem
- **Cursor customizado** no desktop (decorativo, aumenta sobre links/botões)
- **Marcadores de seção** (§ 01, § 02...) no lugar do eyebrow simples
- **Stats animados** na seção Sobre (contam de 0 até o valor ao entrar na tela)
- **Ferramentas em marquee** (faixa rolando infinitamente, pausa no hover)
- **Carrossel cinematográfico de projetos** — um projeto grande por vez, com fade suave, autoplay (pausa no hover), setas e dots de navegação
- **Scroll reveals** via GSAP + ScrollTrigger em todas as seções
- Toda a paleta e tipografia da v1 mantidas (grafite + verde-petróleo + bronze, Fraunces + Inter)

## Antes de publicar, ajuste:

1. ~~**WhatsApp:** troque `5500000000000`~~ — feito, número real (`5534999147815`) já em uso em todos os botões e no rodapé.
2. **Imagens dos projetos:** crie a pasta `assets/` (já existe, vazia) e adicione os screenshots reais:
   - `projeto-dentista.jpg`
   - `projeto-personal.jpg`
   - `projeto-barbearia.jpg`
   Para o carrossel ficar bonito, use imagens com boa resolução horizontal (mínimo 1600x900px), de preferência screenshots reais das landing pages ou mockups em dispositivo.
3. **Imagem Open Graph:** adicione `assets/og-image.jpg` (1200x630px).
4. **Links dos projetos:** troque os `href="#"` nos slides do carrossel pelos links reais.
5. **Domínio:** troque `https://marciosilva.dev/` pelo domínio que você registrar.
6. **Quantidade de projetos no carrossel:** hoje são 3 slides. Pra adicionar mais, copie o bloco `.showcase__slide` no HTML e o botão `.showcase__dot` correspondente — o JavaScript já reconhece automaticamente pela quantidade de elementos.

## Sobre o GSAP

O projeto carrega GSAP e ScrollTrigger via CDN (cdnjs). Caso a rede do usuário bloqueie o CDN, o site tem um fallback: após 1.5s, se o GSAP não carregar, todos os elementos aparecem normalmente sem animação (sem quebrar o layout).

## Deploy rápido

- **Vercel:** `vercel --prod` na pasta do projeto, ou conecte o repositório GitHub.
- **Netlify:** arraste a pasta em [app.netlify.com/drop](https://app.netlify.com/drop), ou conecte via GitHub.

## Estrutura de arquivos

```
/
├── index.html
├── styles.css
├── script.js
├── favicon.svg
├── robots.txt
├── sitemap.xml
└── assets/
    ├── projeto-dentista.jpg
    ├── projeto-personal.jpg
    ├── projeto-barbearia.jpg
    └── og-image.jpg
```
