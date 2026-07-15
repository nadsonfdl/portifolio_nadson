export const profile = {
  name: 'Nadson Fernandes',
  position: 'Analista de Sistemas e Integrações',
  roleShort: 'Analista de Sistemas e Integrações',
  // Frase de apoio do Hero (profissional, sem clichês).
  heroSupport:
    'Transformo necessidades operacionais em soluções com APIs, automação, dados e Inteligência Artificial.',
  headline:
    'Transformo tecnologia em soluções reais para clínicas, suporte, automações e inteligência artificial.',
  description:
    'Atuo com sistemas para área da saúde, suporte técnico avançado, SQL, integrações, automações, Chatwoot/iTALK, APIs e soluções com IA aplicadas ao atendimento e à operação de clínicas.',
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

export const aboutHighlights = [
  'Experiência com iGUT Clínicas e Grupo Cevicom.',
  'Atuação em suporte técnico, banco de dados, integrações e melhorias de produto.',
  'Vivência com agenda, financeiro, repasses, TISS/XML, NFSe, WhatsApp, Chatwoot e automações.',
  'Perfil híbrido entre suporte, desenvolvimento, produto e IA.',
]

export const focusAreas = [
  {
    title: 'Saúde e operação clínica',
    text: 'Entendimento prático de rotinas de clínicas, convênios, atendimento, financeiro e suporte.',
  },
  {
    title: 'Dados e integrações',
    text: 'SQL, APIs, webhooks, JSON, Postman e análise de inconsistências em ambientes reais.',
  },
  {
    title: 'IA e automação',
    text: 'Aplicação de IA, n8n, Typebot e fluxos conversacionais para reduzir atrito operacional.',
  },
  {
    title: 'Atendimento técnico',
    text: 'Suporte avançado com comunicação clara, diagnóstico rápido e foco em continuidade da operação.',
  },
]

export const supportMetrics = [
  { value: '4.66/5.0', label: 'Média de satisfação em atendimentos' },
  { value: '+200', label: 'Avaliações reais de clientes' },
  { value: 'Suporte N2+', label: 'Atuação em demandas técnicas avançadas' },
  { value: 'SQL + iGUT', label: 'Diagnóstico em rotina clínica e dados' },
]

export const skillGroups = [
  { category: 'Back-end', items: ['PHP', 'Node.js'] },
  { category: 'Front-end', items: ['React', 'JavaScript', 'HTML', 'CSS'] },
  { category: 'Banco de Dados', items: ['MySQL', 'MariaDB', 'SQL'] },
  { category: 'Integrações', items: ['REST API', 'Webhooks', 'JSON', 'Postman'] },
  { category: 'Saúde/TISS', items: ['TISS', 'XML', 'Operadoras', 'Guias', 'Repasses'] },
  { category: 'IA e Automação', items: ['OpenAI', 'Gemini', 'n8n', 'Typebot'] },
  { category: 'Atendimento e Chat', items: ['Chatwoot', 'iTALK', 'WhatsApp API'] },
  { category: 'DevOps/Ferramentas', items: ['Git', 'GitHub', 'Docker', 'Linux'] },
]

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
