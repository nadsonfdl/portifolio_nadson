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

## Como adicionar um novo projeto

1. Edite `src/data/portfolio.js` → `featuredProjects` (ou `secondaryProjects`).
2. Campos: `id`, `category`, `title`, `summary`, `tech[]`, `role`, `caseStudy`.
3. Mockup do projeto: coloque `public/images/projects/<id>.webp` (16:10). Sem imagem,
   um placeholder editorial é exibido automaticamente.
4. Estudo de caso: adicione uma entrada em `caseStudies` com o mesmo `id` e aponte
   `caseStudy: '<id>'` no projeto.

## Pendências / validação antes de publicar

**Textos a validar com o Nadson**
- Descrição dos cargos e a divisão de datas da timeline (`experienceTimeline`).
- Bullets de responsabilidade do cargo atual.

**Métricas a comprovar**
- `3+ anos`, `200+ avaliações`, `4,66/5` — confirmar.
- 4ª métrica (ex: nº de sistemas/implantações) — omitida por falta de número real.
- Resultados do estudo de caso Guta IA — hoje qualitativos; confirmar.

**Datas a confirmar**
- Técnico de Suporte `2023–2025`, Analista de Suporte `2025–2026`, atual `2026 —`.
- Período do case Guta IA (`2024 — atual`).

**Imagens a substituir**
- Foto do Hero: `design-assets/nadson-source.png` (retrato vertical em alta) → `npm run images`.
- Mockups dos projetos: `public/images/projects/<id>.webp`.

**Conteúdo `[a preencher]`**
- `role`/`tech` de iGUT Academy e NOSDAN Fit em `featuredProjects`.
- Estudos de caso de iGUT Academy, Bot Ferinha e NOSDAN Fit (só Guta IA está completo).

**Links / arquivos a confirmar**
- Currículo: `public/curriculo-nadson-fernandes.pdf` (botão já aponta para lá).
- Domínio final em `index.html`, `robots.txt` e `sitemap.xml` (hoje `exemplo.com`).

**Não deve ser publicado**
- Dados de pacientes, credenciais, tokens e endpoints internos (mantidos anonimizados
  no estudo de caso).
