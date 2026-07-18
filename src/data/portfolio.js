export const profile = {
  name: 'Nadson Fernandes',
  position: 'Analista de Sistemas e Integrações',
  roleShort: 'Analista de Sistemas e Integrações',
  // Frase de apoio do Hero (profissional, sem clichês).
  heroSupport:
    'Conecto sistemas, dados e processos por meio de APIs, automação e Inteligência Artificial.',
  heroSecondary:
    'Atuação prática em ambientes SaaS, integrações, banco de dados e tecnologia para saúde.',
  email: 'nadson.fernandes10@hotmail.com',
  whatsapp: 'https://wa.me/5561996528955',
  whatsappLabel: '+55 61 99652-8955',
  github: 'https://github.com/nadsonfdl',
  linkedin: 'https://www.linkedin.com/in/nadson-fernandes-02815522b',
  location: 'Brasília, Brasil',
  // Coloque o PDF em: public/curriculo-nadson-fernandes.pdf
  resume: '/curriculo-nadson-fernandes.pdf',
}

export const navLinks = [
  { label: 'Projetos', href: '#projects' },
  { label: 'Sobre', href: '#about' },
  { label: 'Experiência', href: '#experience' },
  { label: 'Contato', href: '#contact' },
]

// Faixa institucional na base do Hero — sequência curta, não repetitiva.
export const heroSpecialties = [
  'Sistemas',
  'Integrações',
  'Automação',
  'IA',
  'APIs REST',
  'Banco de Dados',
]

export const aboutContent = {
  eyebrow: 'Sobre',
  title: 'Tecnologia aplicada à operação real',
  lead: 'Atuação entre sistemas, integrações, dados, atendimento técnico avançado e automação. Experiência em transformar problemas operacionais recorrentes em soluções técnicas rastreáveis, documentadas e integradas ao produto.',
}

// Apenas métricas reais e comprováveis. A 4ª métrica ("sistemas integrados")
// foi omitida até haver um número confirmado — ver lista de validação no README.
export const metrics = [
  { value: '3+', label: 'Anos de experiência' },
  { value: '200+', label: 'Avaliações de clientes' },
  { value: '4,66/5', label: 'Satisfação média' },
]

// "Como transformo problemas em soluções" — processo de trabalho.
export const processSteps = [
  { n: '01', title: 'Entendimento do problema', text: 'Leitura do contexto operacional e do impacto real para o time e o cliente.' },
  { n: '02', title: 'Coleta de evidências', text: 'Reprodução, prints, logs e payloads para sustentar o diagnóstico.' },
  { n: '03', title: 'Análise de dados e integrações', text: 'Consulta em SQL, leitura de regras e rastreio do fluxo entre sistemas.' },
  { n: '04', title: 'Definição da causa', text: 'Identificação da causa raiz antes de qualquer correção.' },
  { n: '05', title: 'Implementação ou encaminhamento', text: 'Correção técnica direta ou encaminhamento estruturado para o time responsável.' },
  { n: '06', title: 'Validação', text: 'Testes e conferência do comportamento esperado em ambiente real.' },
  { n: '07', title: 'Documentação e acompanhamento', text: 'Registro do que foi feito e monitoramento do resultado.' },
]

// Mapa de atuação — domínios reais e as tecnologias usadas em cada um.
// (Também cumpre o papel de "stack por contexto de uso".)
export const actuationMap = [
  {
    n: '01',
    title: 'Sistemas e integrações',
    text: 'Conexão entre sistemas via APIs, eventos e middlewares.',
    tech: ['APIs REST', 'Webhooks', 'Autenticação', 'JSON', 'Middlewares'],
  },
  {
    n: '02',
    title: 'Dados e diagnóstico',
    text: 'Investigação de inconsistências e leitura de regras em banco de dados.',
    tech: ['SQL', 'MariaDB', 'MySQL', 'Logs', 'Payloads'],
  },
  {
    n: '03',
    title: 'Automação e IA',
    text: 'Fluxos conversacionais e agentes aplicados ao atendimento e à operação.',
    tech: ['Chatwoot', 'Typebot', 'n8n', 'OpenWebUI', 'Agentes'],
  },
  {
    n: '04',
    title: 'Operação e saúde',
    text: 'Rotinas de clínicas: agenda, faturamento e convênios.',
    tech: ['Agenda', 'Faturamento', 'TISS', 'NFSe', 'Repasses'],
  },
]

// Linguagens/frameworks e ferramentas de apoio (contexto de desenvolvimento).
export const devStack = ['PHP', 'JavaScript', 'Python', 'React', 'Node.js']
export const tools = ['Git', 'GitHub', 'VS Code', 'Navicat', 'phpMyAdmin', 'Postman']

// Trajetória profissional. NOTA: datas dos cargos anteriores precisam de
// confirmação do Nadson (ver lista de validação no README).
export const experienceTimeline = [
  {
    period: '2026 — atual',
    role: 'Analista de Suporte Técnico',
    scope: 'Sistemas, Integrações e IA',
    org: 'iGUT Clínicas / Grupo Cevicom',
    current: true,
    bullets: [
      'Investiguei incidentes por logs, payloads e SQL.',
      'Integrei sistemas via APIs REST e webhooks.',
      'Desenvolvi automações e middlewares.',
      'Implementei agentes de IA e fluxos conversacionais.',
      'Diagnostiquei e corrigi inconsistências em banco de dados.',
      'Levantei requisitos e documentei soluções.',
      'Apoiei produto, desenvolvimento e operação com visão técnica.',
    ],
  },
  {
    period: '2025 — 2026',
    role: 'Analista de Suporte',
    scope: 'Suporte avançado e dados',
    org: 'iGUT Clínicas / Grupo Cevicom',
    bullets: [
      'Suporte técnico avançado e análise de inconsistências em dados.',
      'Apoio a integrações e a melhorias de produto.',
    ],
  },
  {
    period: '2023 — 2025',
    role: 'Técnico de Suporte',
    scope: 'Atendimento técnico',
    org: 'iGUT Clínicas / Grupo Cevicom',
    bullets: [
      'Atendimento técnico e resolução de incidentes.',
      'Suporte à rotina operacional das clínicas.',
    ],
  },
]

export const featuredProjects = [
  {
    id: 'guta-ia',
    category: 'IA & Suporte',
    title: 'Guta IA',
    summary: 'Assistente de IA para triagem, respostas e encaminhamentos no suporte.',
    tech: ['Chatwoot', 'Webhooks', 'PHP', 'OpenWebUI', 'n8n', 'MySQL'],
    role: 'Arquitetura, desenvolvimento e implantação',
    caseStudy: 'guta-ia',
  },
  {
    id: 'igut-academy',
    category: 'Educação',
    title: 'iGUT Academy',
    summary: 'Plataforma de educação corporativa para clientes e times internos.',
    tech: ['Produto', 'Conteúdo', 'Onboarding'], // [a preencher] com stack real
    role: '[a preencher]',
    caseStudy: null,
  },
  {
    id: 'bot-ferinha',
    category: 'Automação',
    title: 'Bot Ferinha',
    summary: 'Fluxo completo de agendamento via WhatsApp, Typebot e API iGUT.',
    tech: ['WhatsApp API', 'Typebot', 'Chatwoot', 'API iGUT'],
    role: 'Integração e automação do fluxo',
    caseStudy: null,
  },
  {
    id: 'nosdan-fit',
    category: 'Produto',
    title: 'NOSDAN Fit',
    summary: 'Aplicativo de treinos e acompanhamento com foco em performance.',
    tech: ['Mobile', 'UX'], // [a preencher] com stack real
    role: '[a preencher]',
    caseStudy: null,
  },
]

export const secondaryProjects = [
  {
    id: 'italk-chatwoot',
    title: 'Integrações iTALK / Chatwoot',
    summary: 'Conexão entre canais de conversa, webhooks e sistemas internos.',
  },
  {
    id: 'tiss-xml',
    title: 'TISS / XML e operadoras',
    summary: 'Apoio técnico a guias, lotes, glosas e repasses de convênios.',
  },
]

// Estudo de caso. Resultados são qualitativos (sem métricas inventadas) e
// dependem de confirmação do Nadson. Dados sensíveis não são expostos.
export const caseStudies = {
  'guta-ia': {
    title: 'Guta IA — triagem inteligente',
    category: 'IA aplicada ao suporte',
    summary: 'Automação de suporte com IA, integrada ao Chatwoot, base de conhecimento e APIs.',
    client: 'Grupo Cevicom (iGUT Clínicas)',
    period: '2024 — atual', // [confirmar]
    role: 'Arquitetura, desenvolvimento e implantação',
    tech: ['PHP', 'Webhooks', 'APIs', 'OpenWebUI', 'Chatwoot', 'n8n', 'MySQL'],
    flow: [
      { label: 'Usuário', sub: 'WhatsApp' },
      { label: 'Chatwoot', sub: 'Atendimento' },
      { label: 'Webhook', sub: 'Evento' },
      { label: 'Middleware', sub: 'PHP' },
      { label: 'Agente de IA', sub: 'OpenWebUI' },
      { label: 'Base de conhecimento', sub: 'Documentos e regras' },
      { label: 'API do sistema', sub: 'Consulta e ação' },
      { label: 'Resposta', sub: 'Etiquetas e logs' },
    ],
    // Resultados qualitativos — [validar com o Nadson]
    results: [
      'Redução do tempo médio de resposta',
      'Triagens mais precisas',
      'Encaminhamentos automáticos',
      'Base de conhecimento centralizada e reutilizável',
      'Mais autonomia para o time',
      'Escalabilidade do atendimento',
    ],
    confidentiality:
      'Dados de pacientes, credenciais, tokens e endpoints internos foram omitidos ou anonimizados.',
  },
}

// Contexto real: avaliações de clientes no atendimento de suporte via Chatwoot.
export const testimonialsMeta = {
  source: 'Avaliações reais no atendimento de suporte via Chatwoot',
  rating: '4,66/5',
  total: '+200 avaliações',
}

// Seleção de avaliações reais (anonimizadas) do atendimento via Chatwoot.
export const selectedTestimonials = [
  {
    quote:
      'Foi resolutivo no que estava pendente havia alguns dias. Falei com ele e logo resolveu.',
    author: 'Cliente atendido',
    context: 'Suporte técnico',
    featured: true,
  },
  {
    quote: 'Ele só finaliza quando de fato resolveu a demanda.',
    author: 'Cliente atendido',
    context: 'Autonomia',
  },
  {
    quote: 'Fizemos treinamento e foi excelente. Domínio do assunto e ótima didática.',
    author: 'Cliente atendido',
    context: 'Conhecimento técnico',
  },
  {
    quote: 'Sempre que preciso de suporte, ele resolve.',
    author: 'Cliente atendido',
    context: 'Confiabilidade',
  },
  {
    quote: 'Atendimento de excelência: dedicação e eficiência total.',
    author: 'Cliente atendido',
    context: 'Excelência',
  },
  {
    quote: 'Muito ágil no atendimento. Nota 10.',
    author: 'Cliente atendido',
    context: 'Agilidade',
  },
  {
    quote: 'Profissional excelente e muito competente.',
    author: 'Cliente atendido',
    context: 'Competência',
  },
  {
    quote: 'Me auxilia com eficiência, muito atencioso e paciente.',
    author: 'Cliente atendido',
    context: 'Atendimento',
  },
]

export const contactContent = {
  eyebrow: 'Contato',
  title: 'Aberto a oportunidades em Sistemas, Integrações e Automação',
  lead: 'Disponível para conversar sobre oportunidades, projetos e desafios técnicos envolvendo sistemas, APIs, automação, dados e Inteligência Artificial.',
}
