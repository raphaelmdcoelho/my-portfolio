import type { Localized } from '../i18n/utils';

export interface Project {
  id: string;
  title: string;
  description: Localized;
  tags: string[];
  repoUrl: string;
  liveUrl: string;
  imageUrl: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 'mero',
    title: 'Mero',
    description: {
      en:
        'A browser-based RPG adventure game. Fight monsters in dungeons, manage your inventory, grow crops on a farm, equip gear, and level up your hero. Fully playable in the browser with no downloads required.',
      pt:
        'Um jogo de aventura RPG para navegador. Enfrente monstros em masmorras, gerencie seu inventário, plante em uma fazenda, equipe itens e suba o nível do seu herói. Totalmente jogável no navegador, sem downloads.',
    },
    tags: ['JavaScript', 'HTML', 'CSS', 'Browser Game', 'RPG'],
    repoUrl: '',
    liveUrl: 'https://mero-ybo9.onrender.com/game.html',
    imageUrl: '/my-portfolio/images/mero-thumbnail.png',
    featured: true,
  },
  {
    id: 'grass-ds',
    title: 'Grass DS',
    description: {
      en:
        'A grass-inspired design system. A single W3C DTCG token source feeds a framework-agnostic CSS layer and an Angular implementation, with light/dark themes, WCAG AA contrast checks, and a Storybook catalog published to GitHub Pages.',
      pt:
        'Um design system inspirado em grama. Uma única fonte de tokens W3C DTCG alimenta uma camada CSS independente de framework e uma implementação em Angular, com temas claro/escuro, verificações de contraste WCAG AA e um catálogo Storybook publicado no GitHub Pages.',
    },
    tags: ['TypeScript', 'CSS', 'Design Tokens', 'Angular', 'Storybook'],
    repoUrl: 'https://github.com/raphaelmdcoelho/grass-ds',
    liveUrl: 'https://raphaelmdcoelho.github.io/grass-ds/',
    imageUrl: '/my-portfolio/images/grass-thumbnail.png',
  },
  {
    id: 'pull-binder',
    title: 'Pull Binder',
    description: {
      en:
        'A web app to manage my Pokémon Trading Card Game collection. Keep track of the cards I own and organize them in a digital binder.',
      pt:
        'Um aplicativo web para gerenciar minha coleção de Pokémon Trading Card Game. Acompanhe as cartas que eu tenho e organize-as em um fichário digital.',
    },
    tags: ['Angular', 'TypeScript', 'CSS', 'SQLite'],
    repoUrl: 'https://github.com/raphaelmdcoelho/pull-binder',
    liveUrl: 'https://pullbinder.rabb.com.br',
    imageUrl: '/my-portfolio/images/pull-binder-thumbnail.png',
  },
  {
    id: 'physical',
    title: 'Physcal',
    description: {
      en:
        'Track your muscle measurements by month, follow your evolution over the year, and log blood pressure by day. An interactive anatomical map with per-muscle callouts, plus calculated insights such as BMI, BMR, lean mass and left/right symmetry. Responsive across browser, tablet and phone.',
      pt:
        'Acompanhe suas medidas musculares por mês, veja sua evolução ao longo do ano e registre a pressão arterial por dia. Um mapa anatômico interativo com indicadores por músculo, além de cálculos como IMC, taxa metabólica basal, massa magra e simetria esquerda/direita. Responsivo em navegador, tablet e celular.',
    },
    tags: ['React', 'TypeScript', 'Vite', 'CSS'],
    repoUrl: 'https://github.com/raphaelmdcoelho/physical',
    liveUrl: 'https://physcal.rabb.com.br',
    imageUrl: '/my-portfolio/images/physcal-thumbnail.png',
  },
  {
    id: 'eshelf',
    title: 'EShelf',
    description: {
      en:
        'A digital bookshelf for organizing notes. Create notes with items and pages, color-code them, and switch between light and dark themes. React front end built on my Grass DS design system, with a small Node + SQLite API and Docker deployment on my own VPS.',
      pt:
        'Uma estante digital para organizar anotações. Crie notas com itens e páginas, organize-as por cor e alterne entre os temas claro e escuro. Front end em React usando meu design system Grass DS, com uma pequena API em Node + SQLite e deploy via Docker na minha própria VPS.',
    },
    tags: ['React', 'Vite', 'Node.js', 'SQLite', 'Docker', 'Grass DS'],
    repoUrl: 'https://github.com/raphaelmdcoelho/eshelf',
    liveUrl: 'https://eshelf.rabb.com.br',
    imageUrl: '/my-portfolio/images/eshelf-thumbnail.png',
  },
  {
    id: 'garmr',
    title: 'Garmr',
    description: {
      en:
        'My own identity provider. An OpenID Connect server with passkey (WebAuthn) sign-in, invites, sessions, an admin console, client app management and an audit log, so my apps share a single login. Built with Fastify and SQLite on top of my Grass DS design system.',
      pt:
        'Meu próprio provedor de identidade. Um servidor OpenID Connect com login por passkey (WebAuthn), convites, sessões, console de administração, gerenciamento de aplicações cliente e log de auditoria, para que meus apps compartilhem um único login. Feito com Fastify e SQLite sobre o meu design system Grass DS.',
    },
    tags: ['TypeScript', 'Fastify', 'OpenID Connect', 'WebAuthn', 'Docker', 'Grass DS'],
    repoUrl: 'https://github.com/raphaelmdcoelho/garmr',
    liveUrl: 'https://auth.rabb.com.br',
    imageUrl: '/my-portfolio/images/garmr-thumbnail.png',
  },
  {
    id: 'bkgen',
    title: 'bkgen',
    description: {
      en: 'A web app built with React and Vite, hosted on my own domain.',
      pt: 'Um aplicativo web feito com React e Vite, hospedado no meu próprio domínio.',
    },
    tags: ['React', 'Vite'],
    repoUrl: '',
    liveUrl: 'https://bkgen.rabb.com.br/',
    imageUrl: '/my-portfolio/images/bkgen-thumbnail.svg',
  },
];

/** A project with its text resolved to a single language. */
export type ResolvedProject = Omit<Project, 'description'> & { description: string };
