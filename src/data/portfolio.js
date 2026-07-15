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

export const projects = [
  {
    id: 'igut-academy',
    category: 'Educação de clientes',
    title: 'iGUT Academy',
    description: 'Plataforma de educação e treinamento para clientes.',
    details:
      'Organização de conteúdos e trilhas para melhorar autonomia, onboarding e entendimento das rotinas do sistema.',
    tags: ['Treinamento', 'Produto', 'Clientes', 'iGUT'],
    accent: '#D9A441',
  },
  {
    id: 'guta-ia',
    category: 'IA aplicada ao suporte',
    title: 'Guta IA',
    description: 'Assistente inteligente para apoio ao suporte, triagem e atendimento.',
    details:
      'Uso de IA para apoiar diagnóstico, classificação de solicitações e respostas com contexto operacional.',
    tags: ['IA', 'Suporte', 'Triagem', 'Atendimento'],
    accent: '#E8C574',
  },
  {
    id: 'bot-ferinha',
    category: 'Automação de agenda',
    title: 'Bot Ferinha',
    description: 'Fluxo de agendamento via WhatsApp, Typebot, Chatwoot e API iGUT.',
    details:
      'Integração entre canais de atendimento e sistema para reduzir etapas manuais em fluxos de agenda.',
    tags: ['WhatsApp', 'Typebot', 'Chatwoot', 'API iGUT'],
    accent: '#C7923A',
  },
  {
    id: 'nosdan-fit',
    category: 'Produto mobile',
    title: 'NOSDAN Fit',
    description: 'Aplicativo fitness com foco em treino, evolução, comunidade e experiência mobile.',
    details:
      'Experiência voltada a acompanhamento de treino, progresso do usuário e engajamento em comunidade.',
    tags: ['Mobile', 'Fitness', 'UX', 'Comunidade'],
    accent: '#E0B45A',
  },
  {
    id: 'italk-chatwoot',
    category: 'Integrações de atendimento',
    title: 'Integrações iTALK/Chatwoot',
    description: 'Integrações com WhatsApp, webhooks, APIs e automações de atendimento.',
    details:
      'Conexão entre ferramentas de conversa, webhooks e sistemas internos para dar fluidez ao suporte.',
    tags: ['iTALK', 'Chatwoot', 'Webhooks', 'WhatsApp API'],
    accent: '#B8863A',
  },
  {
    id: 'tiss-xml-operadoras',
    category: 'Saúde suplementar',
    title: 'TISS/XML e Operadoras',
    description:
      'Apoio técnico em guias, lotes, XML, glosas, repasses e regras de convênios.',
    details:
      'Atuação próxima às rotinas de faturamento e convênios para investigar inconsistências e apoiar correções.',
    tags: ['TISS', 'XML', 'Guias', 'Repasses'],
    accent: '#E0B45A',
  },
]

export const experience = {
  role: 'Analista de Sistemas / Suporte Técnico',
  company: 'iGUT Clínicas / Grupo Cevicom',
  activities: [
    'Suporte técnico avançado a clínicas.',
    'Análise e correção de inconsistências em banco de dados.',
    'Apoio em integrações com WhatsApp, Chatwoot, APIs e automações.',
    'Apoio em TISS/XML, financeiro, repasses e rotinas operacionais.',
    'Participação em melhorias de produto e processos internos.',
  ],
}

export const testimonials = [
  'Nadson sempre ágil e certeiro! Corte rápido tramontina!',
  'Nadson o ferinha!! O melhor.',
  'O Nadson foi resolutivo no que estava pendente há alguns dias. Falei com ele e logo resolveu.',
  'Sempre que preciso já vou atrás do Nadson. Ele só finaliza quando de fato resolveu a demanda.',
  'Top esse menino do DF!',
  'Quase me esqueço de elogiar esse maravilhoso. Nadson como sempre luz, ótimo atendimento, perfeito!',
  'Nadson é fera! Me ajudou muito com o report.',
  'Fizemos treinamento com Nadson e foi excelente. Tem domínio do assunto e excelente didática.',
  'Agradecer ao colaborador pela prestatividade. Obrigado, Nadson Ferinha.',
  'Nadson é um amor de pessoa! Me auxilia com bastante eficiência, muito atencioso e paciente.',
  'Nadson excelente profissional, muito competente!',
  'Nadson arrasou no atendimento.',
  'Nadson com um atendimento de excelência! Dedicação e eficiência total.',
  'Obrigada Nadson por sempre me ajudar.',
  'Nadson sempre resolvendo tudo.',
  'Atendimento cordial e solução rápida.',
  'Nadson é maravilhoso, sempre simpático e tira todas as minhas dúvidas.',
  'Nadson excelente! Atendimento rápido e eficiente.',
  'Atendente muito extrovertido e simpático. Deu certo... obrigada!',
  'Quero agradecer o Nadson pelo excelente trabalho, parabéns por sua dedicação e esforços.',
  'Atendimento do Nadson é excelente! Cordial e solução rápida.',
  'Quero parabenizar o colaborador Nadson. Todas as vezes que preciso de suporte ele resolve.',
  'Nadson, muito ágil no atendimento... nota 10!',
  'Excelentes profissionais, rápidos e resolutivos. Parabéns à equipe!',
  'Pronto atendimento e muita prestatividade. Valeu, Ferinha!',
]
