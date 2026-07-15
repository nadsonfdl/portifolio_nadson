# Portfólio — Nadson Fernandes

Portfólio profissional de **Nadson Fernandes**, Analista de Sistemas e Integrações
(APIs REST, Webhooks, SQL, Automação, Inteligência Artificial e SaaS para saúde).

Aplicação single-page em React + Vite, com identidade editorial escura e acento dourado.

---

## Stack

| Camada | Tecnologia |
|---|---|
| UI | React 19 |
| Build/dev | Vite 8 |
| Estilo | Tailwind CSS 4 (`@tailwindcss/vite`) + design tokens em `src/index.css` |
| Animação | Framer Motion 12 |
| Ícones | `lucide-react`, `react-icons` |
| Imagens (build-time) | `sharp` (geração de WebP) |
| Lint | ESLint 9 (flat config) |

Fontes: **Space Grotesk** (display/nome) + **Inter** (UI/texto), via Google Fonts.

---

## Como executar

Pré-requisito: Node.js 20+.

```bash
npm install        # instala dependências
npm run dev        # ambiente de desenvolvimento (http://localhost:5173)
npm run build      # build de produção em dist/
npm run preview    # serve o build de produção localmente
npm run lint       # ESLint
npm run images     # regenera as imagens otimizadas do Hero (ver abaixo)
```

---

## Estrutura

```
portfolio-react/
├── design-assets/            # imagens de ORIGEM (não publicadas no build)
│   ├── nadson-source.png     # foto usada para gerar as variantes do Hero
│   └── nadson-original.jpg
├── public/
│   ├── images/               # variantes otimizadas geradas (webp/png)
│   │   ├── nadson-hero-768.webp
│   │   └── nadson-hero-768.png
│   └── favicon.svg
├── scripts/
│   └── optimize-images.mjs   # gera public/images a partir de design-assets
├── src/
│   ├── components/
│   │   ├── hero/             # nova primeira seção (editorial)
│   │   │   ├── Hero.jsx          # orquestra a composição + responsividade
│   │   │   ├── HeroPhoto.jsx     # foto dominante (<picture> webp/png, parallax)
│   │   │   ├── HeroMarquee.jsx   # faixa tipográfica gigante (marquee)
│   │   │   ├── HeroActions.jsx   # Ver projetos / Baixar currículo / redes
│   │   │   ├── LocationBadge.jsx # bloco "Brasília, Brasil"
│   │   │   └── RoleBadge.jsx     # bloco "Sistemas • Integrações • Automação • IA"
│   │   ├── Header.jsx        # navegação (© + menu, a11y completa)
│   │   ├── IntroSection.jsx  # Sobre / habilidades
│   │   ├── ExperienceSection.jsx
│   │   ├── TestimonialsSection.jsx
│   │   ├── ProjectsSection.jsx
│   │   └── Footer.jsx        # Contato
│   ├── data/
│   │   └── portfolio.js      # conteúdo centralizado (perfil, links, projetos…)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css             # tokens de design + utilitários + reduced-motion
└── index.html                # SEO (title, description, OG, JSON-LD Person) + fontes
```

---

## Como substituir a fotografia do Hero

1. Coloque a nova imagem em **`design-assets/nadson-source.png`**
   (ideal: retrato vertical em alta resolução, fundo transparente/recortado).
2. Rode:
   ```bash
   npm run images
   ```
   Isso recria `public/images/nadson-hero-768.{webp,png}` (sem upscaling).
3. Pronto — o Hero usa esses arquivos automaticamente. Ajuste larguras em
   `scripts/optimize-images.mjs` (`WIDTHS`) se a origem for maior.

> A foto tem `alt="Nadson Fernandes, Analista de Sistemas e Integrações"`.

---

## Design tokens

Definidos em `src/index.css` (`:root`):

- Base neutra: `--bg`, `--bg-elev`, `--surface`, `--line`
- Texto: `--text`, `--muted`, `--faint`
- Acento dourado (uso moderado, sem neon): `--accent`, `--accent-soft`, `--accent-deep`
- `--ink` (texto sobre o dourado)

Aliases retrocompatíveis (`--color-*`) mantêm componentes antigos alinhados à nova paleta.

---

## Acessibilidade & performance

- HTML semântico, `h1` real (leitor de tela) além do marquee decorativo (`aria-hidden`).
- Navegação por teclado, foco visível, menu mobile com `Escape`, scroll-lock e foco preso.
- Contraste WCAG AA em todos os textos.
- `prefers-reduced-motion`: marquee e transições são desativados.
- Imagem crítica em WebP com `width/height` explícitos (evita CLS) e `preload`.

---

## Pendências de conteúdo

- Currículo: colocar o PDF em `public/curriculo-nadson-fernandes.pdf`
  (o botão “Baixar currículo” já aponta para esse caminho).
- SEO: trocar o domínio de exemplo em `index.html` (canonical, `og:url`, `og:image`)
  pela URL final do deploy.
