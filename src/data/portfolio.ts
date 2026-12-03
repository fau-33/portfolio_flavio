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
  | 'cpu';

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
    'Sou um desenvolvedor apaixonado por criar soluções digitais inovadoras e experiências de usuário memoráveis. Especializado em tecnologias modernas para construir aplicações web robustas e escaláveis.',
  aboutParagraphs: [
    'Olá! Sou Flávio, um entusiasta da tecnologia com um forte foco em desenvolvimento Full Stack. Minha jornada na programação começou com um simples "Hello, World!" e desde então, tenho me dedicado a aprender e dominar as ferramentas que moldam a web moderna, do Frontend ao Backend.',
    'Acredito que a melhor forma de aprender é construindo. Por isso, estou sempre envolvido em novos projetos, seja para aprimorar minhas habilidades ou para transformar ideias em realidade. Tenho experiência em todo o ciclo de vida do desenvolvimento de software, desde o conceito inicial até o deploy em produção.',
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
    name: 'JavaScript',
    level: 90,
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  },
  {
    name: 'React',
    level: 85,
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  {
    name: 'Node.js',
    level: 80,
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  },
  {
    name: 'Python',
    level: 75,
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  },
  {
    name: 'Docker',
    level: 70,
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
  },
  {
    name: 'MySQL',
    level: 85,
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original-wordmark.svg',
  },
  {
    name: 'HTML5',
    level: 95,
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  },
  {
    name: 'CSS3',
    level: 90,
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  },
  {
    name: 'Java',
    level: 65,
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-plain.svg',
  },
  {
    name: 'Git',
    level: 85,
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  },
  {
    name: 'Ruby',
    level: 45,
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ruby/ruby-original.svg',
  },
  {
    name: 'TypeScript',
    level: 80,
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  },
  {
    name: 'MongoDB',
    level: 75,
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  },
  {
    name: 'Tailwind CSS',
    level: 70,
    iconUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSDKn3vA2YUbXzN0ZC3gALWJ08gJN-Drl15w&s',
  },
  {
    name: 'AWS',
    iconKey: 'cloud',
  },
  {
    name: 'Oracle Cloud (OCI)',
    iconKey: 'server',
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
    name: 'GitHub Actions',
    iconKey: 'workflow',
  },
  {
    name: 'APIs REST & JWT',
    iconKey: 'shield',
  },
  {
    name: 'IA Generativa / Automação',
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
      isFeatured: true,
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
      isFeatured: true,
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
      isFeatured: true,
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
      isFeatured: true,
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
      id: 'pet-boutique',
      title: 'Pet Boutique',
      category: 'frontend',
      repoLink: 'https://github.com/fau-33/-pet-boutique',
      liveLink: 'https://pet-boutique-rho.vercel.app/',
      description:
        'E-commerce completo para uma boutique de pets, com interface moderna e funcionalidades de carrinho de compras, desenvolvido com tecnologias web modernas.',
      imageUrl:
        '/projects/pet-boutique.jpg',
      isFeatured: true,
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
      isFeatured: true,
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
      isFeatured: true,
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
      isFeatured: true,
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
      isFeatured: true,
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
      isFeatured: true,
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
      isFeatured: true,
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
      isFeatured: true,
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
      isFeatured: true,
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
      isFeatured: true,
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
      id: 'blogs-api',
      title: 'Projeto Blogs API',
      category: 'backend',
      repoLink: 'https://github.com/fau-33/inv-back-project-blogs-api',
      description:
        'API RESTful completa para um blog, com autenticação de usuários (JWT), criação de posts e gerenciamento de categorias usando Sequelize.',
      imageUrl:
        '/projects/blogs-api.svg',
      isFeatured: true,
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
      isFeatured: true,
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
      id: 'project-algorithms',
      title: 'Project Algorithms',
      category: 'python',
      repoLink: 'https://github.com/fau-33/inv-cs-project-algorithms',
      description:
        'Implementação de algoritmos clássicos em Python para resolver problemas de ordenação e busca, analisando sua complexidade e eficiência.',
      imageUrl:
        '/projects/project-algorithms.svg',
      isFeatured: true,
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
      isFeatured: true,
    },
  ],
};

export const allProjects: Project[] = [
  ...projectsByCategory.fundamentos,
  ...projectsByCategory.frontend,
  ...projectsByCategory.backend,
  ...projectsByCategory.python,
];

export const featuredProjects: Project[] = allProjects.filter((p) => p.isFeatured);
