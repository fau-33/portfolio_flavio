# Portfólio — Flávio Félix

Portfólio editorial interativo construído com direção visual monocromática industrial, escultura procedural 3D em tempo real e catálogo completo de projetos Full Stack.

**Produção:** [https://portfolio-flavio-phi.vercel.app/](https://portfolio-flavio-phi.vercel.app/)

---

## Destaques Técnicos

- **Escultura Procedural 3D (`HeroScene.tsx`):** cena em React Three Fiber + Drei combinando núcleo metálico anodizado, prisma óptico refrativo (`MeshTransmissionMaterial`), gaiola geodésica e anéis orbitais com reação amortecida ao ponteiro. Iluminação de estúdio 100% procedural via `<Environment>` + `<Lightformer>` (zero HDRIs externos), `dpr={[1, 1.5]}`, pausa automática fora do viewport/aba inativa (`frameloop="demand"`) e modo leve dedicado para mobile (`< 768px`).
- **Coreografia de Scroll & Motion:** rolagem suave com `Lenis` sincronizada ao `GSAP ScrollTrigger`, revelações arquitetônicas via `clip-path` e respeito integral a `prefers-reduced-motion`.
- **Arquivo Editorial de 33 Projetos:** filtros por categoria (`Destaques`, `Todos`, `Frontend`, `Backend`, `Fundamentos`, `Python`), vitrine assimétrica alternada e índice interativo com prévia lateral, utilizando capturas reais de deploys/repositórios e capas técnicas SVG sob medida em `public/projects/`.
- **Matriz Técnica Sem Gráficos Artificiais:** competências organizadas por 4 domínios (`SYS.FE`, `SYS.BE`, `SYS.DB`, `SYS.CLOUD`), cobrindo Frontend, Backend, Bancos de Dados, Cloud, DevOps e IA.
- **Currículo Otimizado para ATS:** versão em 1 página A4 com coluna única e links clicáveis disponível para download direto em `/Curriculo_Flavio_Felix.pdf`.

---

## Stack do Projeto

| Camada | Tecnologia | Uso no Projeto |
| --- | --- | --- |
| Build & Dev | **Vite 6** | Bundler, dev server e build de produção |
| UI & Tipagem | **React 19 + TypeScript** | Componentização estrita e camada de dados tipada |
| Estilização | **Tailwind CSS v4** | Tokens de design, layout responsivo e hairlines |
| Gráficos 3D | **Three.js + React Three Fiber + Drei** | Escultura procedural PBR/óptica e iluminação de estúdio |
| Animação & Scroll | **GSAP (ScrollTrigger) + Lenis** | Smooth scroll sincronizado e revelações por `clip-path` |
| Ícones | **Lucide React** | Iconografia técnica minimalista |
| Hospedagem | **Vercel** | Deploy contínuo a partir da branch `main` |

---

## Arquitetura de Pastas

```text
portfolio_flavio/
├── public/
│   ├── projects/                 # 33 miniaturas reais (.jpg) e capas técnicas (.svg)
│   ├── Curriculo_Flavio_Felix.pdf
│   ├── barber_shop.png
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.tsx            # Navegação indexada (01..03) e download do CV
│   │   ├── Hero.tsx              # Split assimétrico com tipografia display
│   │   ├── HeroScene.tsx         # Canvas 3D R3F/Drei com fallback e pausa automática
│   │   ├── Projects.tsx          # Vitrine editorial + filtros + índice interativo
│   │   ├── AboutAndStack.tsx     # Bio + matriz técnica em 4 domínios (SYS.*)
│   │   └── Footer.tsx            # Contato direto, cópia de e-mail e canais sociais
│   ├── data/
│   │   └── portfolio.ts          # Fonte única tipada (perfil, stack e 33 projetos)
│   ├── App.tsx                   # Orquestração Lenis + GSAP + camada de grain SVG
│   ├── index.css                 # Tokens Tailwind v4 e utilitários de estúdio
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## Como Rodar Localmente

### Pré-requisitos

- **Node.js 18+** (recomendado Node 20 ou 22+)
- **npm**

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/fau-33/portfolio_flavio.git
cd portfolio_flavio

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev

# 4. Gere o build de produção (TypeScript + Vite)
npm run build
```

---

## Deploy e Contato

O deploy em produção na **Vercel** é controlado pelo arquivo `vercel.json` na raiz (`framework: "vite"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`), garantindo compilação automática do bundle Vite a cada push na branch `main`.

- **Portfólio:** [portfolio-flavio-phi.vercel.app](https://portfolio-flavio-phi.vercel.app/)
- **GitHub:** [github.com/fau-33](https://github.com/fau-33)
- **LinkedIn:** [linkedin.com/in/flavio-felix](https://www.linkedin.com/in/flavio-felix/)
- **E-mail:** [flavioleandrovasco@gmail.com](mailto:flavioleandrovasco@gmail.com)
