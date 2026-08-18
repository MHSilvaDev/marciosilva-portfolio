# Marcio Silva — Portfólio

Portfólio pessoal de desenvolvedor front-end, construído com HTML, CSS e JavaScript puro. Sem frameworks, sem build step — a mesma stack que uso nos projetos que entrego para clientes.

**Site ao vivo:** [marciosilva.dev.br](https://marciosilva.dev.br)

## Sobre

Sou técnico eletricista com mais de 12 anos de experiência em manutenção industrial, hoje em transição para desenvolvimento web. Curso Análise e Desenvolvimento de Sistemas e Engenharia de Software, e uso esse portfólio para apresentar meu trabalho em landing pages e sites institucionais para pequenos negócios.

## Stack

- **HTML5 / CSS3 / JavaScript** — sem framework, sem dependência de build
- **GSAP + ScrollTrigger** (via CDN) — animações de scroll
- **Formspree** — envio do formulário de contato sem backend próprio
- **Zoho Mail** — e-mail profissional (`contato@marciosilva.dev.br`), com MX, SPF e DKIM configurados
- **GitHub Pages** — hospedagem, com domínio próprio e HTTPS ativo

## Estrutura do projeto

```
/
├── index.html
├── styles.css
├── script.js
├── favicon.svg           # ícone do site (monograma "MS")
├── robots.txt
├── sitemap.xml
├── LICENSE
├── .gitignore
└── assets/
    ├── og-image.jpg              # prévia de compartilhamento (WhatsApp/LinkedIn)
    ├── print-barbearia.png / .webp
    ├── print-clinica-odonto.png / .webp
    ├── print-personal-trainer.png / .webp
    ├── print-site-aurapen.png / .webp
    ├── aurapen-preview.mp4
    └── aurapen-preview.webm
```

## Rodando localmente

Como é um site estático, não precisa de instalação nem servidor. Duas opções:

1. Abra o `index.html` direto no navegador
2. Ou, se preferir servir localmente (recomendado para testar corretamente os caminhos relativos e o formulário), use a extensão **Live Server** no VS Code, ou rode:
   ```bash
   npx serve .
   ```

## Seções

| Seção | Descrição |
|---|---|
| Hero | Apresentação, disponibilidade para novos projetos |
| Sobre | Trajetória, formação e o que entrego em cada projeto |
| Ferramentas | Stack técnica que uso e estou estudando |
| Serviços | Landing Page, Site Institucional, Ajuste/Manutenção — com prazos estimados |
| Projetos | Carrossel com trabalhos reais, incluindo link ao vivo de cada um |
| Processo | Como funciona o fluxo de trabalho, do briefing à entrega |
| Contato | Formulário funcional (nome, e-mail, telefone, mensagem) + WhatsApp direto |

## Performance e SEO

- Imagens convertidas para WebP com fallback em PNG (`<picture>`)
- Meta tags completas (Open Graph, Twitter Card, Schema.org) apontando para o domínio correto
- `robots.txt` e `sitemap.xml` configurados
- Carregamento prioritário das imagens acima da dobra (hero), lazy loading no restante

## Contato

- WhatsApp: [wa.me/5534999147815](https://wa.me/5534999147815)
- E-mail: contato@marciosilva.dev.br
- GitHub: [github.com/MHSilvaDev](https://github.com/MHSilvaDev)
- LinkedIn: [linkedin.com/in/mhsilvadev](https://www.linkedin.com/in/mhsilvadev/)

## Licença

Este projeto está sob a licença MIT — veja o arquivo [LICENSE](LICENSE) para detalhes.
