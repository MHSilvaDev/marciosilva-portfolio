<div align="center">

# 👨‍💻 Marcio Silva — Portfólio

**Portfólio pessoal de desenvolvedor front-end — landing pages e sites institucionais para pequenos negócios, com identidade visual própria e SEO técnico completo.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white)
![WebP](https://img.shields.io/badge/WebP-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)

[🔗 Ver site ao vivo](https://marciosilva.dev.br) · [📋 Funcionalidades](#-funcionalidades) · [🚀 Como usar](#-como-usar)

<br>

<img src="assets/og-image.jpg" alt="Marcio Silva — Portfólio — Preview" width="90%" style="border-radius: 12px;" />

</div>

---

## 📖 Sobre o Projeto

Portfólio pessoal desenvolvido para apresentar meu trabalho como desenvolvedor front-end e captar clientes freelance para landing pages e sites institucionais. Identidade visual própria (grafite + verde-petróleo + bronze), com hero animado em canvas, seção "Sobre" estilizada como editor de código (IDE) e terminal, carrossel cinematográfico de projetos e formulário de contato funcional.

> 🧑‍💻 **100% vanilla** — HTML, CSS e JavaScript puros. Zero frameworks, zero build step.

---

## ✨ Funcionalidades

| Funcionalidade                  | Descrição                                                                                                     |
| :------------------------------- | :--------------------------------------------------------------------------------------------------------- |
| 🎨 **Identidade visual própria** | Paleta grafite/verde-petróleo/bronze, tipografia Fraunces + Inter, logo em formato de tag (`<Marcio Silva />`) |
| 🌌 **Hero animado em canvas**    | Fundo estrelado com efeito de cintilação, mockups de projetos com parallax e hover interativo                |
| 💻 **Seção "Sobre" estilo IDE**  | Card de editor de código com efeito de digitação e terminal simulado, ambos animados via IntersectionObserver |
| 🎠 **Carrossel cinematográfico** | Projetos em destaque com transições suaves, autoplay, vídeo de preview (Aura Pen) e navegação por dots        |
| 📊 **Contadores animados**       | Estatísticas (anos de experiência, formação, atendimento) animam ao entrar na viewport                       |
| 🖼️ **Imagens otimizadas em WebP** | Todas as imagens usam `<picture>` com `.webp` (moderno) e `.png`/fallback para navegadores antigos           |
| 📝 **Formulário → e-mail**       | Formulário de contato (nome, e-mail, telefone, mensagem) integrado ao Formspree, com máscara de telefone      |
| 💬 **CTA duplo**                 | Formulário e botão de WhatsApp lado a lado, para quem prefere contato direto                                 |
| 🍔 **Menu mobile**               | Menu hambúrguer responsivo, com nav sincronizado ao scroll (seção ativa destacada)                            |
| 🎭 **Scroll reveal**             | Animações de entrada via GSAP + ScrollTrigger em todas as seções                                              |
| 🔍 **SEO otimizado**             | Meta tags, Open Graph, Twitter Cards, Schema.org (`ProfessionalService`), sitemap.xml e robots.txt            |
| ♿ **Acessibilidade**            | Skip link, `aria-label`, `prefers-reduced-motion` respeitado, contraste adequado, navegação por teclado       |
| ⚡ **Performance**               | Carregamento prioritário no hero (`fetchpriority="high"`), lazy loading no restante, vídeo sob demanda        |

---

## 🛠️ Tecnologias

<table>
  <tr>
    <td align="center" width="120">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" width="40" height="40" alt="HTML5" />
      <br><strong>HTML5</strong>
      <br><sub>Semântico</sub>
    </td>
    <td align="center" width="120">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" width="40" height="40" alt="CSS3" />
      <br><strong>CSS3</strong>
      <br><sub>Custom Properties</sub>
    </td>
    <td align="center" width="120">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" width="40" height="40" alt="JavaScript" />
      <br><strong>JavaScript</strong>
      <br><sub>ES6+ vanilla</sub>
    </td>
  </tr>
</table>

### Destaques técnicos

- **GSAP + ScrollTrigger** (via CDN) — animações de scroll em todas as seções, com fallback caso o CDN falhe
- **Canvas 2D puro** — fundo estrelado do hero, sem bibliotecas externas
- **`<picture>` + WebP** — imagens até 90% mais leves que os PNGs originais, com fallback automático
- **IntersectionObserver** — efeito de digitação no editor/terminal, contadores animados e reveals, sem custo de performance
- **Schema.org JSON-LD** — dados estruturados tipo `ProfessionalService` para SEO
- **Formspree** — envio de formulário sem backend próprio
- **E-mail profissional** — `contato@marciosilva.dev.br` via Zoho Mail, com MX, SPF e DKIM configurados

---

## 📁 Estrutura do Projeto

```
marciosilva-portfolio/
├── assets/
│   ├── og-image.jpg              # prévia de compartilhamento (WhatsApp/LinkedIn)
│   ├── print-*.png / .webp        # screenshots dos projetos em destaque
│   └── aurapen-preview.mp4 / .webm # vídeo de preview do carrossel
├── index.html                     # estrutura principal + SEO + Schema.org
├── styles.css                      # design system + todos os estilos
├── script.js                        # interações, carrossel, scroll reveals, formulário
├── favicon.svg                      # ícone do site (monograma "MS")
├── robots.txt                       # diretivas para crawlers
├── sitemap.xml                       # mapa do site para indexação
├── .gitignore
└── README.md
```

---

## 🚀 Como Usar

### Pré-requisitos

Nenhum! O projeto é 100% estático — basta um navegador moderno.

### Rodando localmente

```bash
# Clone o repositório
git clone https://github.com/MHSilvaDev/marciosilva-portfolio.git

# Entre na pasta
cd marciosilva-portfolio

# Abra com Live Server (VS Code) ou sirva com qualquer servidor estático
npx serve .
```

Não há dependências ou build steps — é um projeto 100% HTML/CSS/JS puro (vanilla).

### Deploy

O projeto está **em produção** em [marciosilva.dev.br](https://marciosilva.dev.br), hospedado via:

| Plataforma       | Status                                              |
| :--------------- | :--------------------------------------------------- |
| **GitHub Pages** | ✅ Ativo, com domínio próprio e HTTPS                |
| **DNS**          | ✅ Configurado via registro.br (A + CNAME)           |
| **E-mail**       | ✅ `contato@marciosilva.dev.br` via Zoho Mail        |

---

## 📄 Licença

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 👤 Autor

<div align="center">

**Márcio Henrique Silva**

Desenvolvedor Front-End

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MHSilvaDev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/mhsilvadev/)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/5534999147815)
[![Gmail](https://img.shields.io/badge/E--mail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:contato@marciosilva.dev.br)

</div>

---

<div align="center">

Feito com ☕ e 🧠 por [MHSilvaDev](https://github.com/MHSilvaDev)

</div>
