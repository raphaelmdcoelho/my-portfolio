export type Lang = 'en' | 'pt';

const en = {
  htmlLang: 'en',
  siteTitle: 'Portfolio',
  siteDescription: (name: string, title: string) => `Personal portfolio of ${name}, ${title}.`,
  langSwitchLabel: 'Switch language to Portuguese',
  langSwitchShort: 'PT',

  nav: {
    about: 'About',
    experience: 'Experience',
    skills: 'Skills',
    projects: 'Projects',
    mcp: 'MCP Servers',
    blog: 'Blog',
    contact: 'Contact',
    home: 'Home',
    main: 'Main navigation',
    mobile: 'Mobile navigation',
    toggleMenu: 'Toggle menu',
  },

  hero: {
    aria: 'Hero section',
    greeting: '> Hello, world',
    viewProjects: 'View Projects',
    contactMe: 'Contact Me',
    scroll: 'scroll',
  },

  about: {
    aria: 'About me',
    title: 'About Me',
    portraitOf: (name: string) => `Portrait of ${name}`,
    albumLabel: 'Photo album: who I am and what matters to me',
    album: {
      code: 'Illustration of Raphael coding on a laptop with a VR headset, a PlayStation and an energy drink',
      family: 'Illustration of Raphael taking a selfie with his wife and daughter at a playground',
      gym: 'Illustration of Raphael running on a treadmill while thinking about code',
      cooking: 'Illustration of Raphael cooking in the kitchen, stirring a pan',
      reading: 'Illustration of Raphael reading on a Kindle in bed, with his desk setup behind him',
      sushi: 'Illustration of Raphael eating sushi while checking his phone',
    },
  },

  experience: {
    aria: 'Work experience',
    title: 'Experience',
    subtitle: 'Companies and organizations I have worked with.',
    visitAria: 'Visit the {name} website',
  },

  skills: {
    aria: 'Skills and tech stack',
    title: 'Skills & Tech Stack',
    categories: { frontend: 'Frontend', backend: 'Backend', devops: 'DevOps', tools: 'Tools' },
  },

  mcp: {
    aria: 'MCP servers',
    title: 'MCP Servers',
    empty: 'Coming soon.',
  },

  projects: {
    aria: 'Projects',
    title: 'Projects',
    carouselLabel: 'Projects',
    previous: 'Previous project',
    next: 'Next project',
    choose: 'Choose project',
    show: 'Show {title}',
    screenshotOf: 'Screenshot of {title}',
    featured: 'featured',
    source: 'Source',
    liveDemo: 'Open',
    repoAria: 'GitHub repository for {title}',
    liveAria: 'Open {title}',
    viewAll: 'View all projects',
    pageTitle: 'Projects — Raphael Coelho',
    pageIntro: 'Things I have built: games, tools and experiments, with the stack behind each one.',
    count: (n: number) => `${n} ${n === 1 ? 'project' : 'projects'}`,
  },

  blog: {
    aria: 'Blog',
    title: 'Blog',
    readMore: 'Read more',
    readMoreAria: 'Read more: {title}',
    carouselLabel: 'Blog posts',
    previous: 'Previous post',
    next: 'Next post',
    choose: 'Choose post',
    showPost: 'Show {title}',
    backToBlog: 'Back to blog',
    backToBlogAria: 'Back to blog list',
    viewAll: 'View all posts',
    pageTitle: 'Blog — Raphael Coelho',
    pageIntro: 'Notes, guides and write-ups on software development, DevOps and the things I learn along the way.',
    latest: 'Latest',
    allPosts: 'All posts',
    filterLabel: 'Filter posts by topic',
    all: 'All',
    postCount: (n: number) => `${n} ${n === 1 ? 'post' : 'posts'}`,
    readArticle: 'Read article',
  },

  contact: {
    aria: 'Contact',
    title: 'Contact',
    textLine1: 'Have a project in mind, want to collaborate, or just want to say hi?',
    textLine2: 'Find me on the links below.',
    githubAria: 'GitHub profile',
    linkedinAria: 'LinkedIn profile',
    mediumAria: 'Medium profile',
  },

  footer: {
    builtWith: 'Built with Astro',
  },
};

const pt: typeof en = {
  htmlLang: 'pt-BR',
  siteTitle: 'Portfólio',
  siteDescription: (name, title) => `Portfólio pessoal de ${name}, ${title}.`,
  langSwitchLabel: 'Mudar o idioma para inglês',
  langSwitchShort: 'EN',

  nav: {
    about: 'Sobre',
    experience: 'Experiência',
    skills: 'Habilidades',
    projects: 'Projetos',
    mcp: 'Servidores MCP',
    blog: 'Blog',
    contact: 'Contato',
    home: 'Início',
    main: 'Navegação principal',
    mobile: 'Navegação mobile',
    toggleMenu: 'Abrir/fechar menu',
  },

  hero: {
    aria: 'Seção inicial',
    greeting: '> Olá, mundo',
    viewProjects: 'Ver Projetos',
    contactMe: 'Fale Comigo',
    scroll: 'role',
  },

  about: {
    aria: 'Sobre mim',
    title: 'Sobre Mim',
    portraitOf: (name) => `Retrato de ${name}`,
    albumLabel: 'Álbum de fotos: quem eu sou e o que importa para mim',
    album: {
      code: 'Ilustração do Raphael programando no notebook com óculos de VR, um PlayStation e uma lata de energético',
      family: 'Ilustração do Raphael tirando uma selfie com a esposa e a filha em um parquinho',
      gym: 'Ilustração do Raphael correndo na esteira enquanto pensa em código',
      cooking: 'Ilustração do Raphael cozinhando, mexendo uma frigideira',
      reading: 'Ilustração do Raphael lendo no Kindle na cama, com a mesa de trabalho ao fundo',
      sushi: 'Ilustração do Raphael comendo sushi enquanto olha o celular',
    },
  },

  experience: {
    aria: 'Experiência profissional',
    title: 'Experiência',
    subtitle: 'Empresas e órgãos com os quais já trabalhei.',
    visitAria: 'Visitar o site da {name}',
  },

  skills: {
    aria: 'Habilidades e stack de tecnologias',
    title: 'Habilidades & Stack',
    categories: { frontend: 'Frontend', backend: 'Backend', devops: 'DevOps', tools: 'Ferramentas' },
  },

  mcp: {
    aria: 'Servidores MCP',
    title: 'Servidores MCP',
    empty: 'Em breve.',
  },

  projects: {
    aria: 'Projetos',
    title: 'Projetos',
    carouselLabel: 'Projetos',
    previous: 'Projeto anterior',
    next: 'Próximo projeto',
    choose: 'Escolher projeto',
    show: 'Mostrar {title}',
    screenshotOf: 'Captura de tela de {title}',
    featured: 'destaque',
    source: 'Código',
    liveDemo: 'Abrir',
    repoAria: 'Repositório no GitHub de {title}',
    liveAria: 'Abrir {title}',
    viewAll: 'Ver todos os projetos',
    pageTitle: 'Projetos — Raphael Coelho',
    pageIntro: 'Coisas que eu construí: jogos, ferramentas e experimentos, com a stack por trás de cada um.',
    count: (n: number) => `${n} ${n === 1 ? 'projeto' : 'projetos'}`,
  },

  blog: {
    aria: 'Blog',
    title: 'Blog',
    readMore: 'Ler mais',
    readMoreAria: 'Ler mais: {title}',
    carouselLabel: 'Artigos do blog',
    previous: 'Artigo anterior',
    next: 'Próximo artigo',
    choose: 'Escolher artigo',
    showPost: 'Mostrar {title}',
    backToBlog: 'Voltar ao blog',
    backToBlogAria: 'Voltar à lista de artigos',
    viewAll: 'Ver todos os artigos',
    pageTitle: 'Blog — Raphael Coelho',
    pageIntro: 'Notas, guias e textos sobre desenvolvimento de software, DevOps e o que vou aprendendo pelo caminho.',
    latest: 'Mais recente',
    allPosts: 'Todos os artigos',
    filterLabel: 'Filtrar artigos por assunto',
    all: 'Todos',
    postCount: (n: number) => `${n} ${n === 1 ? 'artigo' : 'artigos'}`,
    readArticle: 'Ler artigo',
  },

  contact: {
    aria: 'Contato',
    title: 'Contato',
    textLine1: 'Tem um projeto em mente, quer colaborar ou só quer dar um oi?',
    textLine2: 'Me encontre nos links abaixo.',
    githubAria: 'Perfil no GitHub',
    linkedinAria: 'Perfil no LinkedIn',
    mediumAria: 'Perfil no Medium',
  },

  footer: {
    builtWith: 'Feito com Astro',
  },
};

export const ui = { en, pt };
