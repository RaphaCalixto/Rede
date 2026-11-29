export interface HeroStreamRow {
  id: string;
  name: string;
  count: string;
  ago: string;
  color: string;
}

export const HERO_STREAM_ROWS: HeroStreamRow[] = [
  { id: 'pedidos', name: 'Pedidos', count: '2,2 milhões', ago: 'agora', color: '#b8f947' },
  { id: 'crm', name: 'CRM', count: '46,1 mil', ago: '5s atrás', color: '#4ade80' },
  { id: 'financeiro', name: 'Financeiro', count: '12,4 mil', ago: '9s atrás', color: '#86efac' },
  { id: 'atendimento', name: 'Atendimento', count: '3,89 milhões', ago: '12s atrás', color: '#a3e635' },
  { id: 'produto', name: 'Produto', count: '1,25 bilhões', ago: '1s atrás', color: '#bef264' },
];

export interface SourceRow {
  id: string;
  name: string;
  category: string;
  status: 'Saudável' | 'Sincronizando';
  rows: number;
  lastSync: string;
  ratePerMin: number;
}

export const CONECTAR_SOURCES: SourceRow[] = [
  {
    id: 'pedidos',
    name: 'Pedidos',
    category: 'PostgreSQL · Produção',
    status: 'Saudável',
    rows: 2189008,
    lastSync: '12s atrás',
    ratePerMin: 612,
  },
  {
    id: 'crm',
    name: 'CRM',
    category: 'HubSpot · Contas',
    status: 'Saudável',
    rows: 46212,
    lastSync: '5s atrás',
    ratePerMin: 184,
  },
  {
    id: 'financeiro',
    name: 'Financeiro',
    category: 'Stripe + ERP',
    status: 'Saudável',
    rows: 12406,
    lastSync: '9s atrás',
    ratePerMin: 92,
  },
  {
    id: 'atendimento',
    name: 'Atendimento',
    category: 'Zendesk · Tickets',
    status: 'Saudável',
    rows: 3890412,
    lastSync: '12s atrás',
    ratePerMin: 341,
  },
  {
    id: 'produto',
    name: 'Produto',
    category: 'ClickHouse · Eventos',
    status: 'Sincronizando',
    rows: 1204129987,
    lastSync: 'agora',
    ratePerMin: 660,
  },
];

export interface DiscoveryItem {
  id: string;
  title: string;
  detail: string;
  source: string;
  time: string;
  delta: string;
  tone: 'positive' | 'risk' | 'neutral';
  isRisk: boolean;
  period: '7d' | '30d' | '24h';
}

export const ENTENDER_DISCOVERIES: DiscoveryItem[] = [
  {
    id: 'fila-zero',
    title: 'Fila do atendimento zerou um dia antes da meta',
    detail:
      'A automação de triagem reduziu em 41% os tickets repetidos de cobrança após a última atualização.',
    source: 'Atendimento',
    time: 'Agora',
    delta: '-1 dia',
    tone: 'positive',
    isRisk: false,
    period: '7d',
  },
  {
    id: 'renovacoes',
    title: 'Três renovações vencem nos próximos 6 dias sem contato recente',
    detail:
      'Contas do plano corporativo somam R$ 48.600 em receita recorrente e estão há 19 dias sem registro no CRM.',
    source: 'CRM, Financeiro',
    time: '5min atrás',
    delta: '3',
    tone: 'risk',
    isRisk: true,
    period: '7d',
  },
  {
    id: 'onboarding',
    title: 'Abandono no onboarding caiu para o menor nível do trimestre',
    detail:
      'Equipes que conectam a primeira fonte em menos de 4 minutos avançam 2,8× mais rápido para uso diário.',
    source: 'Produto',
    time: '7min atrás',
    delta: '-6 p.p.',
    tone: 'positive',
    isRisk: false,
    period: '7d',
  },
  {
    id: 'reembolso',
    title: 'Pedidos de reembolso se concentram no lote de terça-feira',
    detail:
      '31 solicitações vieram da mesma integração de pagamento entre 14h e 17h, com falha na confirmação de webhook.',
    source: 'Financeiro',
    time: '11min atrás',
    delta: '+31',
    tone: 'risk',
    isRisk: true,
    period: '24h',
  },
  {
    id: 'latencia-checkout',
    title: 'Conversão no checkout mobile subiu após correção de CEP',
    detail:
      'Preenchimento automático voltou a responder em 120ms na região Sudeste, elevando pedidos concluídos.',
    source: 'Pedidos, Produto',
    time: '18min atrás',
    delta: '+14%',
    tone: 'positive',
    isRisk: false,
    period: '30d',
  },
  {
    id: 'uso-api',
    title: 'Pico incomum de leitura na tabela de faturas pela chave externa',
    detail:
      'Volume 3,4× acima da média semanal foi limitado automaticamente pela política regional.',
    source: 'Financeiro, Segurança',
    time: '27min atrás',
    delta: '3,4×',
    tone: 'risk',
    isRisk: true,
    period: '24h',
  },
];

export interface GovernanceRule {
  id: string;
  title: string;
  description: string;
  defaultEnabled: boolean;
  area: 'Financeiro' | 'Vendas' | 'Produto';
}

export const PROTEGER_RULES: GovernanceRule[] = [
  {
    id: 'pii',
    title: 'Proteger campos pessoais',
    description: 'E-mail, telefone e endereço, em todo lugar',
    defaultEnabled: true,
    area: 'Financeiro',
  },
  {
    id: 'br-region',
    title: 'Manter os dados no Brasil',
    description: 'Toda cópia fica em São Paulo',
    defaultEnabled: true,
    area: 'Financeiro',
  },
  {
    id: 'share-rev',
    title: 'Compartilhar receita com Vendas',
    description: 'Só totais, por linha',
    defaultEnabled: false,
    area: 'Vendas',
  },
];

export interface ActivityLogEntry {
  id: string;
  initials: string;
  actor: string;
  action: string;
  target: string;
  status: 'Bloqueado' | 'Permitido';
  time: string;
}

export const PROTEGER_ACTIVITY: ActivityLogEntry[] = [
  {
    id: '1',
    initials: 'JR',
    actor: 'Jon R.',
    action: 'exportou',
    target: 'customers.csv',
    status: 'Bloqueado',
    time: '09:41',
  },
  {
    id: '2',
    initials: 'AR',
    actor: 'Ana R.',
    action: 'consultou',
    target: 'revenue_by_plan',
    status: 'Permitido',
    time: '09:41',
  },
];

export const MARQUEE_ROW_1 = [
  { label: 'CRM', icon: 'users' },
  { label: 'Planilhas', icon: 'table' },
  { label: 'Documentos', icon: 'file-text' },
  { label: 'Financeiro', icon: 'landmark' },
  { label: 'Atendimento', icon: 'headphones' },
  { label: 'Análises', icon: 'bar-chart' },
  { label: 'Código', icon: 'code' },
  { label: 'Dados', icon: 'database' },
] as const;

export const MARQUEE_ROW_2 = [
  { label: 'Agenda', icon: 'calendar' },
  { label: 'E-mail', icon: 'mail' },
  { label: 'Arquivos', icon: 'folder' },
  { label: 'Webhooks', icon: 'webhook' },
  { label: 'Chat', icon: 'message-square' },
  { label: 'Formulários', icon: 'clipboard-list' },
  { label: 'Anúncios', icon: 'megaphone' },
  { label: 'Pagamentos', icon: 'credit-card' },
] as const;

export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  monthlyPrice: string;
  annualPrice: string;
  monthlyPeriod: string;
  annualPeriod: string;
  cta: string;
  featured?: boolean;
  badge?: string;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'semente',
    name: 'Semente',
    subtitle: 'Para uma equipe dando os primeiros passos.',
    monthlyPrice: 'R$ 0',
    annualPrice: 'R$ 0',
    monthlyPeriod: 'Grátis para sempre',
    annualPeriod: 'Grátis para sempre',
    cta: 'Começar grátis',
    features: [
      '3 fontes',
      '1 mil de eventos por mês',
      'Resumo diário de descobertas',
      'Suporte da comunidade',
    ],
  },
  {
    id: 'raiz',
    name: 'Raiz',
    subtitle: 'Para equipes que vivem de dados.',
    monthlyPrice: 'R$ 149',
    annualPrice: 'R$ 119',
    monthlyPeriod: 'por pessoa ao mês',
    annualPeriod: 'por pessoa ao mês · cobrado anualmente',
    cta: 'Testar por 14 dias',
    featured: true,
    badge: 'A mais escolhida',
    features: [
      'Tudo do Semente, mais:',
      'Fontes ilimitadas',
      '100 mi de eventos por mês',
      'Descobertas e alertas ao vivo',
      'Papéis e registro de auditoria',
      'Suporte prioritário',
    ],
  },
  {
    id: 'floresta',
    name: 'Floresta',
    subtitle: 'Para a organização inteira.',
    monthlyPrice: 'Sob medida',
    annualPrice: 'Sob medida',
    monthlyPeriod: 'Cobrado anualmente',
    annualPeriod: 'Cobrado anualmente',
    cta: 'Fale com a gente',
    features: [
      'Tudo do Raiz, mais:',
      'Trava de região e SSO',
      'Instalação em rede privada',
      'Uma pessoa engenheira dedicada',
      'Compromisso de 99,99% de disponibilidade',
    ],
  },
];
