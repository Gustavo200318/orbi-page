import { NavLink } from '../models/nav-link.model';
import { PortfolioItem } from '../models/portfolio-item.model';
import { ProcessStep } from '../models/process-step.model';
import { ServiceItem } from '../models/service-item.model';

export const BRAND = {
  name: 'orbi',
  tagline: 'Seu negócio no centro. A tecnologia ao redor.',
  logoHorizontal: 'assets/images/orbi-logo-horizontal.png',
  logoSymbol: 'assets/images/orbi-symbol.png',
  logoStacked: 'assets/images/orbi-symbol.png',
  logoHorizontalOnLight: 'assets/images/orbi-logo-horizontal-on-light.png',
  logoSymbolOnLight: 'assets/images/orbi-symbol-on-light.png',
};

export const CONTACT = {
  primaryHref: '#contato',
  whatsappUrl: 'https://wa.me/5500000000000?text=Quero%20come%C3%A7ar%20um%20projeto%20com%20a%20Orbi',
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Processo', href: '#processo' },
  { label: 'Por que Orbi', href: '#por-que-orbi' },
  { label: 'Contato', href: '#contato' },
];

export const SERVICES: ServiceItem[] = [
  {
    title: 'Landing Pages',
    description: 'Páginas rápidas, bonitas e pensadas para converter visitantes em clientes.',
    icon: 'layout-template',
  },
  {
    title: 'Sistemas Web',
    description: 'Painéis, plataformas e sistemas internos para organizar operações e reduzir trabalho manual.',
    icon: 'code-2',
  },
  {
    title: 'Apps Mobile',
    description: 'Aplicativos modernos para aproximar sua empresa dos clientes e criar novas experiências digitais.',
    icon: 'smartphone',
  },
  {
    title: 'Automações',
    description: 'Integrações e fluxos inteligentes para conectar ferramentas, dados e processos.',
    icon: 'workflow',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    title: 'Harvest Idiomas',
    type: 'Landing page para escola de idiomas',
    description: 'Site institucional com foco em captação de alunos, presença local e comunicação clara para cursos de idiomas.',
    status: 'Publicado',
    href: 'https://harvestidiomas.com.br/',
    image: 'assets/images/portfolio/harvest-idiomas.png',
  },
  {
    title: 'Akiflow',
    type: 'Produto digital em desenvolvimento',
    description: 'Projeto em andamento, pensado para organizar fluxos, experiência e operação em uma interface moderna.',
    status: 'Em desenvolvimento',
  },
  {
    title: 'KSL FLEX',
    type: 'Produto futuro',
    description: 'Novo produto previsto para entrar no portfólio da Orbi quando a identidade e a primeira versão estiverem prontas.',
    status: 'Em breve',
  },
];

export const BEAUTY_TECH_POINTS = [
  'Performance',
  'Responsividade',
  'Clareza visual',
  'Estrutura escalável',
  'Experiência do usuário',
  'Conversão',
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Entendimento',
    description: 'Entendemos seu negócio, público, oferta e objetivo.',
  },
  {
    number: '02',
    title: 'Direção',
    description: 'Definimos a experiência, estrutura e estilo visual do projeto.',
  },
  {
    number: '03',
    title: 'Construção',
    description: 'Desenvolvemos com tecnologia moderna, responsiva e preparada para evoluir.',
  },
  {
    number: '04',
    title: 'Lançamento',
    description: 'Colocamos no ar, ajustamos detalhes e acompanhamos os primeiros resultados.',
  },
  {
    number: '05',
    title: 'Evolução',
    description: 'Quando necessário, seguimos melhorando, criando novas páginas, sistemas ou funcionalidades.',
  },
];

export const POSSIBILITIES = [
  'Landing page para clínica',
  'Site institucional para empresa local',
  'Sistema de estoque',
  'Dashboard administrativo',
  'App de atendimento',
  'Página de vendas para infoproduto',
  'Sistema de pedidos',
  'Automação comercial',
];

export const ORBIT_WORDS = [
  'estratégia',
  'design',
  'código',
  'conversão',
  'sistemas',
  'apps',
];

export const HERO_METRICS = [
  { value: '01', label: 'negócio no centro' },
  { value: '360°', label: 'visão de produto' },
  { value: '4 áreas', label: 'design, código, dados e escala' },
];
