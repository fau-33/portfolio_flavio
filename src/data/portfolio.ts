export type ProjectCategory = 'fundamentos' | 'frontend' | 'backend' | 'python';

export interface SocialLinks {
  github: string;
  linkedin: string;
  whatsapp: {
    url: string;
    display: string;
  };
  email: string;
}

export type SkillIconKey =
  | 'cloud'
  | 'server'
  | 'triangle'
  | 'globe'
  | 'workflow'
  | 'shield'
  | 'cpu'
  | 'database'
  | 'layers'
  | 'code';

export interface Skill {
  name: string;
  level?: number;
  iconUrl?: string;
  iconKey?: SkillIconKey;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  repoLink: string;
  liveLink?: string;
  description: string;
  imageUrl: string;
  isFeatured: boolean;
}

export interface PortfolioProfile {
  name: string;
  monogram: string;
  avatarUrl: string;
  cvUrl: string;
  greeting: string;
  taglinePrefix: string;
  typingWords: string[];
  heroSummary: string;
  aboutParagraphs: string[];
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
    ctaLabel: string;
  };
  socials: SocialLinks;
}

export const profile: PortfolioProfile = {
  name: 'Flávio Félix',
  monogram: 'FF.',
  avatarUrl: 'https://avatars.githubusercontent.com/u/42551220?v=4',
  cvUrl: '/Curriculo_Flavio_Felix.pdf',
  greeting: 'Olá, meu nome é',
  taglinePrefix: 'Eu construo experiências para a',
  typingWords: ['Inovação.', 'Eficiência.', 'Experiência.', 'Sua Ideia.'],
  heroSummary:
    'Desenvolvedor Full Stack com mais de 7 anos de experiência construindo plataformas web, APIs RESTful, arquiteturas escaláveis e automações com Inteligência Artificial — do conceito ao deploy em produção.',
  aboutParagraphs: [
    'Sou Flávio Félix, Desenvolvedor Full Stack com mais de 7 anos de atuação em sistemas web, arquitetura de software, automação de processos e integrações com IA. À frente da ZyonTech, desenvolvo ERPs, CRMs, painéis administrativos e plataformas escaláveis com React, Next.js, TypeScript, Node.js, Go, Python e PostgreSQL; anteriormente, atuei por 7 anos na CodeAces evoluindo aplicações web, performance e SEO técnico em produção.',
    'Graduado em Análise e Desenvolvimento de Sistemas (Estácio), formado em Desenvolvimento Web Full Stack (Trybe), Pós-Graduado em Arquitetura de Inteligência Artificial e certificado Oracle OCI AI Foundations (2026). Atuo de ponta a ponta — modelagem relacional, APIs multi-tenant, agentes com Google Gemini, containers Docker e deploy em nuvem.',
  ],
  contact: {
    eyebrow: 'Qual o próximo passo?',
    heading: 'Entre em Contato',
    description:
      'Estou sempre aberto a novas oportunidades e colaborações. Se você tem um projeto em mente, uma vaga interessante ou apenas quer dizer oi, minha caixa de entrada está sempre aberta.',
    ctaLabel: 'Diga Olá!',
  },
  socials: {
    github: 'https://github.com/fau-33',
    linkedin: 'https://www.linkedin.com/in/flavio-felix/',
    whatsapp: {
      url: 'https://wa.me/5571992068034',
      display: '(71) 99206-8034',
    },
    email: 'flavioleandrovasco@gmail.com',
  },
};

export const skills: Skill[] = [
  {
    name: 'TypeScript',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  },
  {
    name: 'JavaScript',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  },
  {
    name: 'React',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  {
    name: 'Next.js',
    iconKey: 'layers',
  },
  {
    name: 'Tailwind CSS',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
  },
  {
    name: 'TanStack Query',
    iconKey: 'layers',
  },
  {
    name: 'HTML5',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  },
  {
    name: 'CSS3',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  },
  {
    name: 'Node.js',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  },
  {
    name: 'NestJS',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg',
  },
  {
    name: 'Go',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg',
  },
  {
    name: 'Python',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  },
  {
    name: 'FastAPI',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',
  },
  {
    name: 'Java',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-plain.svg',
  },
  {
    name: 'Spring Boot',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',
  },
  {
    name: 'tRPC',
    iconKey: 'code',
  },
  {
    name: 'APIs REST & JWT',
    iconKey: 'shield',
  },
  {
    name: 'PostgreSQL',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
  },
  {
    name: 'MySQL',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original-wordmark.svg',
  },
  {
    name: 'MongoDB',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  },
  {
    name: 'Firebase',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg',
  },
  {
    name: 'Supabase',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg',
  },
  {
    name: 'Drizzle ORM',
    iconKey: 'database',
  },
  {
    name: 'Docker',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
  },
  {
    name: 'Oracle Cloud (OCI)',
    iconKey: 'server',
  },
  {
    name: 'AWS',
    iconKey: 'cloud',
  },
  {
    name: 'Vercel',
    iconKey: 'triangle',
  },
  {
    name: 'Render',
    iconKey: 'globe',
  },
  {
    name: 'Git & GitHub Actions',
    iconKey: 'workflow',
  },
  {
    name: 'Swagger / OpenAPI',
    iconKey: 'code',
  },
  {
    name: 'Agentes de IA & Gemini',
    iconKey: 'cpu',
  },
];

export const projectCategoryLabels: Record<ProjectCategory, string> = {
  fundamentos: 'Fundamentos',
  frontend: 'Frontend',
  backend: 'Backend',
  python: 'Python',
};

export const projectsByCategory: Record<ProjectCategory, Project[]> = {
  fundamentos: [
    {
      id: 'zoo-functions',
      title: 'Projeto Zoo Functions',
      category: 'fundamentos',
      repoLink: 'https://github.com/fau-33/inv_repo_zoo_functions',
      description:
        'Implementação de diversas funções em JavaScript para gerenciar um zoológico, focando em lógica de programação e manipulação de dados.',
      imageUrl:
        '/projects/zoo-functions.svg',
      isFeatured: false,
    },
    {
      id: 'arte-com-pixels',
      title: 'Projeto Arte com Pixels',
      category: 'fundamentos',
      repoLink: 'https://github.com/fau-33/inv-report-arte-com-pixels',
      description:
        'Uma aplicação web que permite ao usuário desenhar em uma grade de pixels, utilizando manipulação de DOM e eventos em JavaScript.',
      imageUrl:
        '/projects/arte-com-pixels.jpg',
      isFeatured: false,
    },
    {
      id: 'visite-paraty',
      title: 'Visite Paraty',
      category: 'fundamentos',
      repoLink: 'https://github.com/fau-33/-visite-paraty',
      liveLink: 'https://visite-paraty-jet.vercel.app/',
      description:
        'Site institucional sobre a cidade histórica de Paraty, apresentando informações sobre a cidade, pontos turísticos, galeria de fotos e modo escuro, desenvolvido com HTML5, CSS3 e JavaScript.',
      imageUrl:
        '/projects/visite-paraty.jpg',
      isFeatured: false,
    },
    {
      id: 'numero-aleatorio',
      title: 'Gerador de Número Aleatório',
      category: 'fundamentos',
      repoLink: 'https://github.com/fau-33/projeto-numero-aleatorio',
      liveLink: 'https://projeto-numero-aleatorio-tau.vercel.app/',
      description:
        'Aplicação React/Next.js para gerar números aleatórios com gerenciamento de estado usando Hooks (useState, useContext) e Context API para alternância de tema Dark/Light Mode.',
      imageUrl:
        '/projects/numero-aleatorio.jpg',
      isFeatured: false,
    },
    {
      id: 'barbearia-classic',
      title: 'Barbearia Classic',
      category: 'fundamentos',
      repoLink: 'https://github.com/fau-33/barbearia',
      liveLink: 'https://barbearia-two-orpin.vercel.app/',
      description:
        'Landing page para barbearia com seções de serviços, sobre nós e contato, incluindo mapa interativo, desenvolvido com HTML5 e CSS3.',
      imageUrl: '/projects/barbearia-classic.jpg',
      isFeatured: false,
    },
    {
      id: 'elevator-control',
      title: 'Elevator Control',
      category: 'fundamentos',
      repoLink: 'https://github.com/fau-33/elevator',
      liveLink: 'https://elevator-rho.vercel.app/',
      description:
        'Simulador interativo de elevador desenvolvido com HTML, CSS e JavaScript, exibindo painéis de controle e lógica de movimentação entre andares.',
      imageUrl:
        '/projects/elevator-control.jpg',
      isFeatured: false,
    },
    {
      id: 'salario-express',
      title: 'Salário Express',
      category: 'fundamentos',
      repoLink: 'https://github.com/fau-33/salario',
      description:
        'Calculadora de salário e descontos desenvolvida em JavaScript para praticar lógica e manipulação de formulários.',
      imageUrl:
        '/projects/salario-express.jpg',
      isFeatured: false,
    },
    {
      id: 'linkbio-neymar-jr',
      title: 'LinkBio Neymar Jr',
      category: 'fundamentos',
      repoLink: 'https://github.com/fau-33/linkBio',
      description:
        'Clone de página de links para bio inspirado no Neymar Jr, utilizando HTML5 e CSS3 moderno.',
      imageUrl:
        '/projects/linkbio-neymar-jr.jpg',
      isFeatured: false,
    },
    {
      id: 'biografia-profissional',
      title: 'Biografia Profissional',
      category: 'fundamentos',
      repoLink: 'https://github.com/fau-33/biografia',
      description:
        'Página de biografia dinâmica para apresentação pessoal e profissional, utilizando JavaScript e CSS3.',
      imageUrl:
        '/projects/biografia-profissional.jpg',
      isFeatured: false,
    },
    {
      id: 'clinica-medica',
      title: 'Clínica Médica',
      category: 'fundamentos',
      repoLink: 'https://github.com/fau-33/clinica',
      description:
        'Site institucional para clínica médica com agendamento fictício e apresentação de serviços.',
      imageUrl:
        '/projects/clinica-medica.jpg',
      isFeatured: false,
    },
  ],
  frontend: [
    {
      id: 'cardapio-digital-buteco',
      title: 'Buteco do Papá — Cardápio Digital',
      category: 'frontend',
      repoLink: 'https://github.com/fau-33/cardapio-digital-buteco',
      liveLink: 'https://cardapio-buteco-papa.vercel.app',
      description:
        'Sistema full-stack em produção com cardápio mobile-first e painel administrativo em tempo real. Construído em Next.js, React e TypeScript integrados a API REST em NestJS (Node.js), Drizzle ORM, PostgreSQL (Neon), autenticação JWT + Google OAuth 2.0, processamento de imagens (Sharp + Cloudinary) e gerador de QR Code.',
      imageUrl:
        '/projects/cardapio-digital-buteco.jpg',
      isFeatured: true,
    },
    {
      id: 'broadcast-app',
      title: 'Broadcast SaaS App',
      category: 'frontend',
      repoLink: 'https://github.com/fau-33/broadcast-app',
      liveLink: 'https://broadcast-app-a33bc.web.app',
      description:
        'Plataforma SaaS multi-tenant para gestão de conexões WhatsApp, diretório de contatos e agendamento de campanhas de disparo. Desenvolvida com React, TypeScript, Vite, Tailwind CSS e Firebase (Authentication e Firestore com isolamento estrito por cliente via Security Rules).',
      imageUrl:
        '/projects/broadcast-app.jpg',
      isFeatured: true,
    },
    {
      id: 'horizonte-prime',
      title: 'Horizonte Prime',
      category: 'frontend',
      repoLink: 'https://github.com/fau-33/horizonte',
      liveLink: 'https://horizonte-nu.vercel.app',
      description:
        'Aplicação web para catálogo e reserva de passeios turísticos pelo Brasil, estruturada com React, TypeScript, Vite, Tailwind CSS e persistência em Supabase.',
      imageUrl:
        '/projects/horizonte-prime.jpg',
      isFeatured: false,
    },
    {
      id: 'e-games-catalog',
      title: 'E-Games Catalog',
      category: 'frontend',
      repoLink: 'https://github.com/fau-33/projeto-jogos',
      liveLink: 'https://projeto-jogos-eta.vercel.app',
      description:
        'Catálogo interativo de jogos com filtros combinados por plataforma e busca em tempo real, desenvolvido com Next.js, React, TypeScript e CSS Modules.',
      imageUrl:
        '/projects/e-games-catalog.jpg',
      isFeatured: false,
    },
    {
      id: 'pet-boutique',
      title: 'Pet Boutique',
      category: 'frontend',
      repoLink: 'https://github.com/fau-33/-pet-boutique',
      liveLink: 'https://pet-boutique-rho.vercel.app/',
      description:
        'E-commerce completo para uma boutique de pets, com interface moderna e funcionalidades de carrinho de compras, desenvolvido com tecnologias web modernas.',
      imageUrl:
        '/projects/pet-boutique.jpg',
      isFeatured: false,
    },
    {
      id: 'provedor-de-hospedagem',
      title: 'Provedor de Hospedagem',
      category: 'frontend',
      repoLink: 'https://github.com/fau-33/-provedor_hospedagem-',
      liveLink: 'https://provedor-hospedagem.netlify.app/',
      description:
        'Plataforma web para provedor de serviços de hospedagem, apresentando planos, recursos e funcionalidades de forma clara e profissional.',
      imageUrl:
        '/projects/provedor-de-hospedagem.jpg',
      isFeatured: false,
    },
    {
      id: 'manhattan-coffee-house',
      title: 'Manhattan Coffee House',
      category: 'frontend',
      repoLink: 'https://github.com/fau-33/cafeteria',
      liveLink: 'https://cafeteria-blush-xi.vercel.app/',
      description:
        'Site institucional para cafeteria, apresentando informações sobre o café gourmet, horários de funcionamento e contatos, com design elegante e responsivo.',
      imageUrl:
        '/projects/manhattan-coffee-house.jpg',
      isFeatured: false,
    },
    {
      id: 'pousada-secreta',
      title: 'Pousada Secreta',
      category: 'frontend',
      repoLink: 'https://github.com/fau-33/pousada-web',
      liveLink: 'https://pousada-web-psi.vercel.app/',
      description:
        'Site institucional para pousada em Angra dos Reis, com apresentação de quartos, serviços, localização e informações de reserva, desenvolvido com HTML5, CSS3 e JavaScript.',
      imageUrl:
        '/projects/pousada-secreta.jpg',
      isFeatured: false,
    },
    {
      id: 'otica-vida',
      title: 'Ótica Vida',
      category: 'frontend',
      repoLink: 'https://github.com/fau-33/otica-react',
      liveLink: 'https://otica-react-phi.vercel.app/',
      description:
        'Site moderno e responsivo para ótica desenvolvido com React e CSS Modules, apresentando catálogo de produtos, informações institucionais e seção de contato com design profissional.',
      imageUrl:
        '/projects/otica-vida.jpg',
      isFeatured: false,
    },
    {
      id: 'gelateria-artesanal',
      title: 'Gelateria Artesanal',
      category: 'frontend',
      repoLink: 'https://github.com/fau-33/-sorveteria-react',
      liveLink: 'https://sorveteria-react-xi.vercel.app/',
      description:
        'Website para gelateria artesanal desenvolvido com Next.js e React, apresentando sabores, eventos e informações sobre a empresa, com design moderno e responsivo.',
      imageUrl:
        '/projects/gelateria-artesanal.jpg',
      isFeatured: false,
    },
    {
      id: 'shopping-cart',
      title: 'Projeto Shopping Cart',
      category: 'frontend',
      repoLink: 'https://github.com/fau-33/inv-front-project-shopping-cart',
      description:
        'Interface de e-commerce funcional onde o usuário pode adicionar e remover itens de um carrinho, consumindo uma API para buscar produtos.',
      imageUrl:
        '/projects/shopping-cart.svg',
      isFeatured: false,
    },
    {
      id: 'solar-system',
      title: 'Projeto Solar System',
      category: 'frontend',
      repoLink: 'https://github.com/fau-33/inv-front-project-solar-system',
      description:
        'Uma página web interativa que exibe os planetas do sistema solar, criada com React e focada na componentização e no gerenciamento de estado.',
      imageUrl:
        '/projects/solar-system.jpg',
      isFeatured: false,
    },
    {
      id: 'trybetunes',
      title: 'Projeto Trybetunes',
      category: 'frontend',
      repoLink: 'https://github.com/fau-33/inv-front-project-trybetunes',
      description:
        'Um clone de aplicativo de música que consome a API do iTunes para pesquisar álbuns, exibir músicas e favoritar faixas, construído com React.',
      imageUrl:
        '/projects/trybetunes.svg',
      isFeatured: false,
    },
    {
      id: 'trybewallet',
      title: 'Projeto Trybewallet',
      category: 'frontend',
      repoLink: 'https://github.com/fau-33/inv-front-project-trybewallet',
      description:
        'Uma carteira de controle de gastos com conversão de moedas, utilizando Redux para gerenciar o estado global da aplicação de forma centralizada.',
      imageUrl:
        '/projects/trybewallet.svg',
      isFeatured: false,
    },
    {
      id: 'barber-shop-react',
      title: 'Barber Shop React',
      category: 'frontend',
      repoLink: 'https://github.com/fau-33/barber-shop-react',
      description:
        'Aplicação React moderna para agendamento e informações de barbearia, com interface limpa e responsiva.',
      imageUrl: '/projects/barber-shop-react.jpg',
      isFeatured: false,
    },
    {
      id: 'comprar-ecommerce',
      title: 'Comprar E-commerce',
      category: 'frontend',
      repoLink: 'https://github.com/fau-33/comprar',
      description:
        'Projeto de e-commerce desenvolvido com TypeScript e React, focado em boas práticas de desenvolvimento e tipagem forte.',
      imageUrl:
        '/projects/comprar-ecommerce.svg',
      isFeatured: false,
    },
    {
      id: 'star-wars-wiki',
      title: 'Star Wars Wiki',
      category: 'frontend',
      repoLink: 'https://github.com/fau-33/star-wars',
      description:
        'Enciclopédia interativa de Star Wars que consome a SWAPI para exibir informações sobre planetas, personagens e naves.',
      imageUrl:
        '/projects/star-wars-wiki.jpg',
      isFeatured: false,
    },
    {
      id: 'visiontec-solutions',
      title: 'VisionTec Solutions',
      category: 'frontend',
      repoLink: 'https://github.com/fau-33/visiontec',
      description:
        'Landing page para empresa de tecnologia focada em soluções corporativas e inovação digital.',
      imageUrl:
        '/projects/visiontec-solutions.svg',
      isFeatured: false,
    },
    {
      id: 'faturamed-system',
      title: 'FaturaMed System',
      category: 'frontend',
      repoLink: 'https://github.com/fau-33/faturaMed-',
      description:
        'Sistema de gestão de faturamento médico simplificado para pequenas clínicas e consultórios.',
      imageUrl:
        '/projects/faturamed-system.svg',
      isFeatured: false,
    },
  ],
  backend: [
    {
      id: 'form-builder-desafio',
      title: 'Form Builder Multi-Tenant',
      category: 'backend',
      repoLink: 'https://github.com/fau-33/form-builder-desafio',
      liveLink: 'https://form-builder-web-l87u.onrender.com',
      description:
        'Plataforma full-stack multi-tenant para criação, publicação e coleta de formulários dinâmicos. API REST em Go 1.22+, GORM, PostgreSQL, JWT, Google OAuth 2.0, documentação OpenAPI 3.0 (Swagger) e Docker multi-stage, conectada a painel em React, TypeScript, Material UI e TanStack Query.',
      imageUrl:
        '/projects/form-builder-desafio.jpg',
      isFeatured: true,
    },
    {
      id: 'predictflow-ai',
      title: 'PredictFlow AI',
      category: 'backend',
      repoLink: 'https://github.com/fau-33/-predictflow_ai',
      description:
        'Micro SaaS full-stack de automação de marketing com análise preditiva de campanhas por IA e recomendações automatizadas. Estruturado em TypeScript, React, Node.js, Express, tRPC, Drizzle ORM, MySQL, Zod e armazenamento em AWS S3.',
      imageUrl:
        '/projects/predictflow-ai.svg',
      isFeatured: true,
    },
    {
      id: 'spotmusic',
      title: 'Spotmusic — Gestão de Playlists',
      category: 'backend',
      repoLink: 'https://github.com/fau-33/spotmusic',
      description:
        'Aplicação full-stack para gestão de playlists e músicas com mapeamento relacional One-to-Many e validação de domínio, desenvolvida em Java 17, Spring Boot 3, Spring Data JPA/Hibernate, MySQL, Thymeleaf, Bootstrap 5 e Docker.',
      imageUrl:
        '/projects/spotmusic.svg',
      isFeatured: false,
    },
    {
      id: 'blogs-api',
      title: 'Projeto Blogs API',
      category: 'backend',
      repoLink: 'https://github.com/fau-33/inv-back-project-blogs-api',
      description:
        'API RESTful completa para um blog, com autenticação de usuários (JWT), criação de posts e gerenciamento de categorias usando Sequelize.',
      imageUrl:
        '/projects/blogs-api.svg',
      isFeatured: false,
    },
    {
      id: 'store-manager',
      title: 'Projeto Store Manager',
      category: 'backend',
      repoLink: 'https://github.com/fau-33/inv-back-project-store-manager',
      description:
        'Uma API RESTful para gerenciar vendas e produtos de uma loja, construída com Node.js e MySQL, seguindo a arquitetura MSC.',
      imageUrl:
        '/projects/store-manager.svg',
      isFeatured: false,
    },
    {
      id: 'trybe-futebol-clube',
      title: 'Projeto Trybe Futebol Clube',
      category: 'backend',
      repoLink: 'https://github.com/fau-33/inv-back-project-trybe-futebol-clube',
      description:
        'Uma API RESTful para um site informativo sobre um campeonato de futebol, com placares e classificações, utilizando TypeScript e Sequelize.',
      imageUrl:
        '/projects/trybe-futebol-clube.svg',
      isFeatured: false,
    },
    {
      id: 'travel-agency-api',
      title: 'Travel Agency API',
      category: 'backend',
      repoLink: 'https://github.com/fau-33/travel',
      description:
        'Reserva de viagens e gestão de destinos, com foco em persistência de dados e regras de negócio complexas.',
      imageUrl:
        '/projects/travel-agency-api.svg',
      isFeatured: false,
    },
    {
      id: 'barbearia-prime-css',
      title: 'Barbearia Prime CSS',
      category: 'backend',
      repoLink: 'https://github.com/fau-33/barbearia-prime',
      description:
        'Projeto focado em estilização avançada com CSS3, criando uma interface elegante e moderna para barbearias de alto padrão.',
      imageUrl: '/projects/barbearia-prime-css.svg',
      isFeatured: false,
    },
  ],
  python: [
    {
      id: 'grantbridge-ai',
      title: 'GrantBridge AI',
      category: 'python',
      repoLink: 'https://github.com/fau-33/grantbridge-ai',
      liveLink: 'https://grantbridge-ai-theta.vercel.app',
      description:
        'Plataforma full-stack com IA Generativa (Hack Brasil 2026) que conecta ONGs e cooperativas ambientais brasileiras a fundos climáticos internacionais. Combina Next.js, React e TypeScript com API REST em Python/FastAPI, Neon PostgreSQL, raspagem ao vivo (Firecrawl v2) e Google Gemini 2.5 Flash para cálculo de Match Score e geração de Project Concept Notes.',
      imageUrl:
        '/projects/grantbridge-ai.jpg',
      isFeatured: true,
    },
    {
      id: 'emporium-the-music-project',
      title: 'Empório da Música AI',
      category: 'python',
      repoLink: 'https://github.com/fau-33/emporium-the-music-project',
      description:
        'E-commerce full-stack com assistente de atendimento em português baseado em IA Generativa. Une storefront React e TypeScript a API REST em Python/FastAPI, Pandas, pypdf e Google Gemini (google-genai) com respostas contextualizadas em catálogo CSV, pedidos e políticas da loja em PDF.',
      imageUrl:
        '/projects/emporium-the-music-project.svg',
      isFeatured: true,
    },
    {
      id: 'sistema-gestao-pessoas-django',
      title: 'Sistema de Gestão de Pessoas',
      category: 'python',
      repoLink: 'https://github.com/fau-33/sistema-gestao-pessoas-django',
      description:
        'Aplicação web CRUD em Python 3 e Django estruturada em arquitetura MTV, com ModelForm, proteção CSRF nativa, ORM SQLite3 e interface responsiva em Bootstrap 5.',
      imageUrl:
        '/projects/sistema-gestao-pessoas-django.svg',
      isFeatured: false,
    },
    {
      id: 'project-algorithms',
      title: 'Project Algorithms',
      category: 'python',
      repoLink: 'https://github.com/fau-33/inv-cs-project-algorithms',
      description:
        'Implementação de algoritmos clássicos em Python para resolver problemas de ordenação e busca, analisando sua complexidade e eficiência.',
      imageUrl:
        '/projects/project-algorithms.svg',
      isFeatured: false,
    },
    {
      id: 'inventory-report',
      title: 'Projeto Inventory Report',
      category: 'python',
      repoLink: 'https://github.com/fau-33/inv-acpy-projeto-inventory-report',
      description:
        'Criação de um gerador de relatórios de inventário em Python que processa arquivos CSV, XML e JSON, aplicando os princípios de POO.',
      imageUrl:
        '/projects/inventory-report.svg',
      isFeatured: false,
    },
    {
      id: 'quiz-master',
      title: 'Projeto Quiz Master',
      category: 'python',
      repoLink: 'https://github.com/fau-33/projeto-quiz',
      description:
        'Aplicação interativa de Quiz desenvolvida em Python para testar conhecimentos de forma dinâmica.',
      imageUrl:
        '/projects/quiz-master.svg',
      isFeatured: false,
    },
  ],
};

export const allProjects: Project[] = [
  ...projectsByCategory.frontend,
  ...projectsByCategory.backend,
  ...projectsByCategory.python,
  ...projectsByCategory.fundamentos,
];

const featuredPriorityOrder = [
  'cardapio-digital-buteco',
  'grantbridge-ai',
  'form-builder-desafio',
  'broadcast-app',
  'emporium-the-music-project',
  'predictflow-ai',
];

export const featuredProjects: Project[] = allProjects
  .filter((p) => p.isFeatured)
  .sort((a, b) => {
    const idxA = featuredPriorityOrder.indexOf(a.id);
    const idxB = featuredPriorityOrder.indexOf(b.id);
    return (idxA === -1 ? 999 : idxA) - (idxB === -1 ? 999 : idxB);
  });
