export interface ProjectGalleryItem {
  url: string;
  caption?: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  role: string;
  period: string;
  imageUrl?: string;
  gallery?: ProjectGalleryItem[];
  color?: string;
  description: string;
  fullDescription: string;
  tags: string[];
  repoUrl?: string;
  backendRepo?: string;
  frontendRepo?: string;
  liveUrl?: string;
  features: string[];
  architecture?: string[];
}

export const projects: Project[] = [
  {
    slug: "chatbot-agendamento-barbearia",
    title: "Chatbot de Agendamento via WhatsApp para Barbearia",
    color: "#b91c1c",
    tagline:
      "Chatbot de WhatsApp implantado em uma barbearia real como Trabalho de Conclusão de Curso, reduzindo o tempo de confirmação de agendamentos.",
    role: "Desenvolvedor Back-End em equipe",
    period: "Fev/2025 – Jun/2026",
    imageUrl: "/Sadrakinho.jpg",
    gallery: [
      { url: "/welcome.png", caption: "Mensagem de boas-vindas do bot." },
      { url: "/cardapio.png", caption: "Cardápio de serviços e preços." },
      {
        url: "/Escolha o corte de cabelo.png",
        caption: "Escolha do tipo de corte.",
      },
      { url: "/horario.png", caption: "Escolha do dia e horário." },
      { url: "/confirmação.png", caption: "Confirmação do agendamento." },
      { url: "/painel administrador.png", caption: "Painel administrativo pelo WhatsApp." },
      { url: "/planilha.png", caption: "Exemplo de planilha exportada." },
    ],
    description:
      "Chatbot de WhatsApp em Python/Flask com webhooks da Twilio, MongoDB e Google Sheets, implantado em uma barbearia real e responsável por reduzir a confirmação média de agendamentos de cerca de 15 minutos para 2min58s.",
    fullDescription:
      "Projeto de conclusão de curso desenvolvido em equipe para uma barbearia real (codinome Sadrakinho). Fui responsável pelo desenvolvimento do código, pelos testes e pelas conversas com o cliente, implementando um chatbot de WhatsApp em Python/Flask com webhooks da Twilio, persistência em MongoDB e integração com Google Sheets. A solução foi implantada e reduziu o tempo médio de confirmação de agendamentos de cerca de 15 minutos para 2min58s, com agendamentos normalmente concluídos entre 2 e 5 minutos. O projeto foi descontinuado após mudança na política de preços da plataforma Meta/WhatsApp.",
    tags: [
      "Python",
      "Flask",
      "Twilio WhatsApp API",
      "MongoDB",
      "Google Sheets API",
      "Webhooks",
    ],
    repoUrl: "https://github.com/imlucsz/whatsapp-automation-Hair-salon",
    features: [
      "Menu de serviços e preços pelo WhatsApp",
      "Agendamento e cancelamento de horários",
      "Persistência de usuários, conversas, agendamentos e banimentos",
      "Painel administrativo integrado ao próprio WhatsApp",
      "Exportação de agendamentos, banimentos e relatórios para o Google Sheets",
      "Controle da janela de atendimento de 24 horas",
      "Endpoint Flask para receber webhooks do Twilio",
      "Resultado em produção: confirmação média de agendamentos reduzida de ~15 min para 2min58s",
    ],
    architecture: [
      "Aplicação Flask responsável pelo endpoint de entrada e roteamento das mensagens",
      "MongoDB para persistência dos dados e estados do atendimento",
      "Twilio para integração com o WhatsApp e envio das mensagens",
      "Google Sheets API para exportação e organização dos relatórios",
      "Variáveis de ambiente para manter credenciais e configurações fora do código",
    ],
  },
  {
    slug: "repassa-serasa-experian",
    title: "RePassa — Plataforma de Reuso de Materiais Educativos",
    color: "#0f766e",
    tagline:
      "Plataforma full-stack de reuso de materiais educativos, com doações, reservas e painel de instituições, desenvolvida em equipe.",
    role: "Desenvolvedor Full-Stack e Scrum Master",
    period: "Nov/2026 – Dez/2026",
    imageUrl: "/projects/repassa-serasa-experian/catalogo.jpg",
    gallery: [
      {
        url: "/projects/repassa-serasa-experian/home.jpg",
        caption: "Página inicial do RePassa.",
      },
      {
        url: "/projects/repassa-serasa-experian/catalogo.jpg",
        caption: "Catálogo de materiais com busca e filtros.",
      },
      {
        url: "/projects/repassa-serasa-experian/material.jpg",
        caption: "Detalhe de um material com ponto de retirada.",
      },
      {
        url: "/projects/repassa-serasa-experian/entrar.jpg",
        caption: "Tela de acesso à plataforma.",
      },
      {
        url: "/projects/repassa-serasa-experian/cadastro.jpg",
        caption: "Cadastro de conta estudantil.",
      },
      {
        url: "/projects/repassa-serasa-experian/reserva-codigo.png",
        caption: "Reserva confirmada com código de retirada único.",
      },
      {
        url: "/projects/repassa-serasa-experian/dashboard-admin.png",
        caption: "Dashboard administrativo da instituição.",
      },
    ],
    description:
      "Monorepo com frontend em React/Vite/TypeScript e backend em Node.js com NestJS + Fastify, Prisma e PostgreSQL. Inclui autenticação, testes automatizados, CI e deploy de demonstração.",
    fullDescription:
      "Atuei como desenvolvedor full-stack e Scrum Master em projeto em equipe, contribuindo para funcionalidades, regras de negócio, integração entre frontend e backend e organização ágil do trabalho. O RePassa conecta estudantes e instituições para doação e retirada de materiais educativos: o estudante doa um material, a instituição confere e recebe, e o próximo estudante reserva e retira com código. O projeto utiliza Docker, testes automatizados de unidade e ponta a ponta, integração contínua e Git/GitHub.",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Node.js",
      "NestJS",
      "Fastify",
      "Prisma",
      "PostgreSQL",
      "Docker",
      "Jest",
      "Playwright",
    ],
    repoUrl: "https://github.com/imlucsz/Repassa-Serasa-Experian",
    liveUrl: "https://repassa-serasa-experian.vercel.app",
    features: [
      "Catálogo de materiais com busca, filtros, paginação e estante animada",
      "Doação de materiais por estudantes com foto opcional",
      "Reservas com código de retirada e prazo de expiração",
      "Painel da instituição para recebimentos, estoque e entregas",
      "Autenticação com token de acesso e refresh token em cookie",
      "Testes unitários e E2E, CI e modo de demonstração com dados fictícios",
    ],
    architecture: [
      "Monorepo: frontend Vite + React + TypeScript consumindo a API em /api/v1",
      "Backend NestJS sobre Fastify em arquitetura modular (monólito modular)",
      "Prisma + PostgreSQL com migrações versionadas e seed",
      "Autenticação com Argon2 para senhas e JWT de curta duração com refresh token",
      "Docker Compose para o banco de dados e Playwright para testes de navegador",
      "Deploy de demonstração na Vercel com modo mock para dados fictícios",
    ],
  },
  {
    slug: "fala-fatec",
    title: "Fala Fatec | Assistente de Comunicação Acadêmica com IA",
    tagline:
      "Assistente de comunicação acadêmica da FATEC Itaquera, desenvolvido no 1º Hackathon da instituição.",
    role: "Tech Lead e Desenvolvedor",
    period: "2026",
    color: "#9FD4E8",
    imageUrl: "/falafatec/falafatec_capa.jpg",
    gallery: [
      {
        url: "/projects/fala-fatec/ui-login.jpg",
        caption: "Tela de login do frontend web demonstrativo.",
      },
      {
        url: "/projects/fala-fatec/ui-cadastro.jpg",
        caption: "Tela de cadastro com seleção de matéria.",
      },
      {
        url: "/falafatec/falafatec_comunicados.png",
        caption: "Interface demonstrativa de comunicados acadêmicos.",
      },
      {
        url: "/falafatec/falafatec_interface.jpg",
        caption: "Fluxo do bot no WhatsApp para consultas e comunicados acadêmicos.",
      },
    ],
    description:
      "Assistente acadêmico pelo WhatsApp, conectado a uma API FastAPI com integração ao Google Gemini para responder dúvidas gerais dos alunos. 3º lugar no 1º Hackathon FATEC Itaquera.",
    fullDescription:
      "Desenvolvido em equipe no 1º Hackathon FATEC Itaquera, em 26/09/2026, onde o projeto conquistou o 3º lugar. Como Tech Lead e desenvolvedor, participei da construção de uma API em Python com FastAPI, integração com o Google Gemini e um bot de WhatsApp. O assistente permite consultar aulas do dia seguinte, provas, eventos e comunicados, enviar sugestões e encaminhar dúvidas gerais para a IA. Professores podem cadastrar comunicados pela API, e o bridge pode distribuir avisos oficiais aos alunos correspondentes. O MVP não possui frontend, PostgreSQL ou autenticação de professores integrados; os dados das rotas da API ficam em memória e são perdidos quando o processo reinicia.",
    tags: [
      "Python",
      "FastAPI",
      "Google Gemini",
      "google-genai",
      "Node.js",
      "Baileys",
      "WhatsApp",
      "Axios",
      "OpenAPI",
      "Hackathon",
    ],
    repoUrl: "https://github.com/imlucsz/hackathon-fatec-2026",
    features: [
      "Consulta de aulas do dia seguinte, provas, eventos e comunicados pelo WhatsApp",
      "Modo de IA com Google Gemini para dúvidas gerais dos alunos",
      "Envio de sugestões de mudança pelos alunos",
      "Cadastro e consulta de comunicados acadêmicos pela API",
      "Distribuição periódica de comunicados oficiais aos alunos vinculados ao curso e semestre",
      "Documentação interativa da API disponível via OpenAPI/Swagger",
      "Sessão do WhatsApp vinculada por QR Code",
    ],
    architecture: [
      "API REST em Python 3.11+ com FastAPI e documentação OpenAPI em /docs",
      "Google Gemini integrado pelo SDK google-genai; modelo configurado por GEMINI_MODEL",
      "Bridge em Node.js com Baileys para conexão ao WhatsApp e Axios para chamadas à API",
      "Dados de alunos e controle de comunicados enviados persistidos localmente em arquivos JSON no bridge",
      "Rotas da API armazenam dados em memória, sem persistência após reinício",
      "MVP sem frontend, PostgreSQL ou autenticação de professores integrados",
    ],
  },
  {
    slug: "tela-livre",
    title: "Tela Livre",
    tagline:
      "Plataforma web full-stack desenvolvida em equipe como Projeto Integrador da FATEC, com controle de permissões por perfil.",
    role: "Desenvolvedor Back-End / Líder Técnico",
    period: "2026",
    color: "#2E5D7A",
    imageUrl: "/projects/tela-livre/app-home.jpg",
    gallery: [
      {
        url: "/projects/tela-livre/app-home.jpg",
        caption: "Página inicial com eventos, categorias e busca.",
      },
      {
        url: "/projects/tela-livre/app-home-2.jpg",
        caption: "Vitrine de eventos e sessões de cinema gratuitas.",
      },
      {
        url: "/projects/tela-livre/app-login.jpg",
        caption: "Tela de login com autenticação via NextAuth.",
      },
      {
        url: "/projects/tela-livre/app-register.jpg",
        caption: "Cadastro de usuário ou ONG.",
      },
      {
        url: "/projects/tela-livre/app-dashboard.jpg",
        caption: "Painel da ONG com métricas de impacto.",
      },
      {
        url: "/projects/tela-livre/app-profile.jpg",
        caption: "Perfil do usuário com histórico e preferências.",
      },
    ],
    description:
      "Plataforma web full-stack em Next.js e TypeScript, com autenticação via NextAuth v5 e persistência de dados em MongoDB.",
    fullDescription:
      "Projeto Integrador desenvolvido em equipe na FATEC Itaquera para democratizar o acesso ao cinema e à cultura. Atuei na construção das rotas de API RESTful, no controle de acesso por perfil (RBAC) e na modelagem de dados NoSQL no MongoDB, além de liderar tecnicamente o time e manter o versionamento de código estruturado via Git/GitHub.",
    tags: ["Next.js", "TypeScript", "NextAuth v5", "MongoDB", "RBAC"],
    repoUrl: "https://github.com/imlucsz/projeto-tela-livre",
    features: [
      "Autenticação e controle de acesso por perfil (RBAC)",
      "Modelagem de dados NoSQL no MongoDB",
      "Rotas de API RESTful",
      "Versionamento de código estruturado em equipe",
    ],
    architecture: [
      "Next.js com TypeScript no front-end e back-end integrados",
      "NextAuth v5 para autenticação",
      "MongoDB para persistência de dados",
      "Git/GitHub para controle de versão em equipe",
    ],
  },
  {
    slug: "sistema-agendamento-barbearia",
    title: "Sistema de Agendamento para Barbearia — Plataforma Web",
    tagline:
      "Sistema web completo de agendamento para barbearias com site público, portal do cliente, agenda do barbeiro e painel administrativo.",
    role: "Desenvolvedor Back-End em equipe",
    period: "2026",
    color: "#1A2733",
    imageUrl: "/projects/sistema-agendamento-barbearia/app-hero.jpg",
    gallery: [
      {
        url: "/projects/sistema-agendamento-barbearia/app-hero.jpg",
        caption: "Hero da página inicial com a apresentação da barbearia.",
      },
      {
        url: "/projects/sistema-agendamento-barbearia/app-servicos.jpg",
        caption: "Seção de serviços e diferenciais da barbearia.",
      },
      {
        url: "/projects/sistema-agendamento-barbearia/app-catalogo.jpg",
        caption: "Catálogo público de serviços e preços.",
      },
      {
        url: "/projects/sistema-agendamento-barbearia/app-login.jpg",
        caption: "Tela de login com autenticação JWT.",
      },
      {
        url: "/projects/sistema-agendamento-barbearia/app-dashboard.jpg",
        caption: "Painel do cliente com visão dos agendamentos.",
      },
      {
        url: "/projects/sistema-agendamento-barbearia/app-agendamentos.jpg",
        caption: "Lista de agendamentos com cancelamento e reagendamento.",
      },
    ],
    description:
      "Plataforma de agendamento com backend em FastAPI, banco PostgreSQL/SQLite, autenticação JWT e frontend web com animações.",
    fullDescription:
      "Projeto acadêmico em equipe da disciplina de Engenharia de Software II na FATEC Itaquera. O sistema reúne site público com catálogo de serviços, fluxo de agendamento para clientes e painel de gestão para a equipe da barbearia, com quatro perfis de acesso (visitante, cliente, barbeiro e administrador). Backend em Python com FastAPI, Pydantic e SQLAlchemy, migrações via Alembic, autenticação JWT com Argon2id e compatibilidade bcrypt, e frontend em HTML5, CSS3 e JavaScript ES Modules consumindo a API via fetch, com GSAP e Three.js em seções de apresentação. Inclui conformidade LGPD (exportação e anonimização de dados), auditoria e pipeline de CI com testes e Playwright no GitHub Actions.",
    tags: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "Alembic",
      "PostgreSQL",
      "SQLite",
      "JWT",
      "Argon2",
      "JavaScript",
      "GSAP",
      "LGPD",
      "Playwright",
    ],
    repoUrl: "https://github.com/imlucsz/barbearia-agendamento",
    features: [
      "Site público com catálogo de serviços, contatos e avaliações",
      "Agendamento com escolha de serviço, profissional, data e horário",
      "Portal do cliente com histórico, cancelamento e reagendamento",
      "Agenda do barbeiro e painel administrativo com relatórios e auditoria",
      "Autenticação JWT com senhas em Argon2id",
      "Conformidade LGPD com exportação e anonimização de dados",
      "Testes automatizados e CI com Playwright no GitHub Actions",
    ],
    architecture: [
      "Backend em FastAPI com Pydantic e SQLAlchemy, migrações com Alembic",
      "SQLite em desenvolvimento/testes e PostgreSQL em produção",
      "Autenticação JWT Bearer com Argon2id e rotação de refresh tokens",
      "Frontend em HTML5, CSS3 e JavaScript ES Modules sem build",
      "GSAP e Three.js em seções de apresentação da página inicial",
      "Documentação de requisitos, rastreabilidade e checklist de produção",
    ],
  },
  {
    slug: "sentinela-alimentos",
    title: "Sentinela Alimentos — Auditoria de Compras Públicas",
    color: "#16a34a",
    tagline:
      "MVP de hackathon que une PNCP, Compras.gov.br e Portal da Transparência em uma fila de revisão de compras públicas de alimentos, com análise assistida por IA.",
    role: "Desenvolvedor — OpenAI DevDay Hackathon",
    period: "2026",
    imageUrl: "/projects/sentinela-alimentos/inicio.jpg",
    liveUrl: "https://sentinela-alimentos.streamlit.app/",
    gallery: [
      {
        url: "/projects/sentinela-alimentos/inicio.jpg",
        caption: "Painel inicial com visão geral das movimentações analisadas.",
      },
      {
        url: "/projects/sentinela-alimentos/compras-publicas.jpg",
        caption: "Consulta de compras públicas integrada às APIs oficiais.",
      },
      {
        url: "/projects/sentinela-alimentos/ocorrencias.jpg",
        caption: "Fila de ocorrências com evidências para revisão humana.",
      },
      {
        url: "/projects/sentinela-alimentos/relatorios.jpg",
        caption: "Relatórios exportáveis das análises realizadas.",
      },
      {
        url: "/projects/sentinela-alimentos/analise-ia.jpg",
        caption: "Análise explicativa das regras e evidências via OpenAI API.",
      },
      {
        url: "/projects/sentinela-alimentos/sobre-fontes.jpg",
        caption: "Documentação das fontes oficiais utilizadas.",
      },
    ],
    description:
      "Aplicação Streamlit que consolida três fontes oficiais de compras públicas e sinaliza evidências de movimentações atípicas de alimentos para conferência humana.",
    fullDescription:
      "O Sentinela Alimentos é um MVP desenvolvido para o hackathon da OpenAI DevDay que reúne, em um modelo de leitura comum, três fontes oficiais: o PNCP (Portal Nacional de Contratações Públicas), o Compras.gov.br (catálogo CATMAT e preços praticados) e o Portal da Transparência (convênios e transferências federais). O sistema executa regras determinísticas para sinalizar evidências — duplicidades, valores fora da mediana dos comparáveis e informações obrigatórias ausentes — sempre como apoio à revisão humana, nunca como conclusão automática de irregularidade. Uma página de análise com IA, alimentada pela Responses API da OpenAI, explica as regras e evidências já calculadas, e os resultados podem ser exportados em PDF. O projeto inclui modo demonstração com dados fictícios e conectores reais para consulta às APIs oficiais.",
    tags: [
      "Python",
      "Streamlit",
      "APIs governamentais",
      "PNCP",
      "Compras.gov.br",
      "Portal da Transparência",
      "OpenAI API",
      "Análise de dados",
      "pytest",
    ],
    repoUrl: "https://github.com/galesTV/devday-hackaton-2026",
    features: [
      "Consolidação de PNCP, Compras.gov.br e Portal da Transparência em modelo comum",
      "Três regras de sinalização: duplicidade, valor atípico e dado obrigatório ausente",
      "Consulta real às APIs oficiais com filtros de alimento, UF e período",
      "Modo demonstração reproduzível com registros fictícios",
      "Análise explicativa com IA via OpenAI Responses API",
      "Exportação de relatórios em PDF",
      "Fila de revisão com status Pendente/Revisada",
    ],
    architecture: [
      "Aplicação Streamlit em Python com layout wide e CSS customizado",
      "Conectores HTTP dedicados às três APIs oficiais",
      "Regras determinísticas de detecção com explicação e proveniência",
      "Serviço de IA via OpenAI Responses API para interpretação assistida",
      "Gerador de relatórios PDF e testes automatizados com pytest",
    ],
  },
  {
    slug: "temaki-house",
    title: "Temaki House — Site Imersivo de Restaurante",
    color: "#ea580c",
    tagline:
      "Site estático para restaurante japonês com montagem de temaki em 3D via WebGL, tema claro/escuro e pedidos pelo WhatsApp. Primeira entrega do Vitrion Studio.",
    role: "Desenvolvedor Web — Vitrion Studio",
    period: "2026",
    imageUrl: "/projects/temaki-house/hero.jpg",
    gallery: [
      {
        url: "/projects/temaki-house/hero.jpg",
        caption: "Hero do site com a apresentação da Temaki House.",
      },
      {
        url: "/projects/temaki-house/montagem-3d.jpg",
        caption: "Montagem do temaki em 3D renderizada com WebGL.",
      },
      {
        url: "/projects/temaki-house/cardapio.jpg",
        caption: "Seção de cardápio com os pratos do restaurante.",
      },
      {
        url: "/projects/temaki-house/chapa.jpg",
        caption: "Seção 'Direto da chapa' com narrativa em scroll.",
      },
      {
        url: "/projects/temaki-house/avaliacoes.jpg",
        caption: "Carrossel de avaliações de clientes.",
      },
      {
        url: "/projects/temaki-house/contato.jpg",
        caption: "Chamada para pedido via WhatsApp e dados do restaurante.",
      },
      {
        url: "/projects/temaki-house/hero-mobile.jpg",
        caption: "Versão mobile da página inicial.",
      },
    ],
    description:
      "Site responsivo com animações interativas, montagem de temaki em 3D com WebGL/GLSL, modo claro e escuro e pedidos pelo WhatsApp.",
    fullDescription:
      "Site estático desenvolvido para a Temaki House, primeira entrega pública do Vitrion Studio. A página combina HTML5 semântico, CSS3 com temas claro e escuro e JavaScript nativo com renderização 3D do temaki via WebGL e shaders GLSL, efeitos em Canvas 2D, animações com requestAnimationFrame, galeria interativa e pedidos direcionados ao WhatsApp. O projeto não exige build nem dependências: é publicado diretamente na Vercel.",
    tags: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "WebGL",
      "GLSL",
      "Canvas 2D",
      "Site estático",
    ],
    repoUrl: "https://github.com/imlucsz/Temaki-House-Experi-ncia-Web-Interativa",
    liveUrl: "https://temaki-house.vercel.app/",
    features: [
      "Montagem de temaki em 3D com WebGL e shaders GLSL",
      "Tema claro e escuro com preferência salva em localStorage",
      "Animações interativas e galeria de pratos",
      "Pedidos direcionados ao WhatsApp do restaurante",
      "Layout 100% responsivo sem etapa de build",
      "Metadados SEO e dados estruturados JSON-LD",
    ],
    architecture: [
      "HTML5 semântico com navegação e diálogo de galeria",
      "CSS3 com variáveis de tema, Grid, Flexbox e responsividade",
      "JavaScript nativo com IntersectionObserver, Pointer Events e rAF",
      "WebGL/GLSL para a renderização 3D do temaki e Canvas 2D para efeitos",
      "Publicação estática na Vercel sem compilação",
    ],
  },
];

export const additionalProjects: Project[] = [
  {
    slug: "nomadflow",
    title: "NomadFlow — Planejamento de Viagens de Longa Duração",
    color: "#2563eb",
    tagline:
      "Plataforma de planejamento logístico para viagens longas, desenvolvida no Hack Brasil 2026 (Trilha Logística & Automação).",
    role: "Desenvolvedor em equipe — Hack Brasil 2026",
    period: "2026",
    imageUrl: "/projects/nomadflow/home.webp",
    gallery: [
      {
        url: "/projects/nomadflow/home.webp",
        caption: "Home do NomadFlow com o planejador de viagem.",
      },
      {
        url: "/projects/nomadflow/planejar.webp",
        caption: "Fluxo de planejamento de uma nova viagem.",
      },
      {
        url: "/projects/nomadflow/comparar.webp",
        caption: "Comparação entre propostas de itinerário.",
      },
      {
        url: "/projects/nomadflow/viagens.webp",
        caption: "Lista de viagens salvas.",
      },
      {
        url: "/projects/nomadflow/conta.webp",
        caption: "Área da conta e preferências do usuário.",
      },
      {
        url: "/projects/nomadflow/mobile-home.webp",
        caption: "Versão mobile da aplicação.",
      },
    ],
    description:
      "Aplicação Next.js para planejar roteiros de viagens longas com propostas de custo, hospedagens, reservas e integração opcional com Google Calendar.",
    fullDescription:
      "Projeto desenvolvido em equipe no Hack Brasil 2026, na trilha de Logística & Automação. O NomadFlow funciona como um planejador de viagem por texto (com parser determinístico e apoio opcional de voz) que gera propostas de itinerário com paradas, trechos e hospedagens, permite comparar e replanejar rotas e gerencia reservas locais com exportação ICS e integração opcional com Google Calendar. A persistência é local via IndexedDB/localStorage e o estado atual é um protótipo funcional em ambiente local, com cobertura E2E ainda parcial.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "MapLibre",
      "Playwright",
      "IndexedDB",
      "Hackathon",
    ],
    repoUrl: "https://github.com/imlucsz/Fatecudos-NomadFlow",
    features: [
      "Planejamento de viagem por texto com parser determinístico",
      "Propostas de itinerário economic, balanced, comfort e work",
      "Comparação de propostas, edição de paradas e replanejamento",
      "Reservas locais com exportação ICS e Google Calendar opcional",
      "Mapas interativos com MapLibre e persistência local",
      "Testes de domínio e smoke E2E com Playwright",
    ],
    architecture: [
      "Next.js 16 com React 19 e TypeScript estrito",
      "Motor de planejamento próprio em src/lib com testes node:test",
      "Mapas com MapLibre, d3-geo e world-atlas",
      "Persistência local via IndexedDB/localStorage com versionamento",
      "Smoke tests E2E com Playwright e CI no GitHub Actions",
    ],
  },
  {
    slug: "atlas-turismo",
    title: "Atlas Turismo — Gestão de Agência de Viagens",
    color: "#0369a1",
    tagline:
      "Sistema administrativo completo para agência de turismo fictícia, desenvolvido para a P2 de Desenvolvimento Web II da FATEC.",
    role: "Desenvolvedor em equipe",
    period: "2026",
    imageUrl: "/projects/atlas-turismo/app-dashboard.jpg",
    gallery: [
      {
        url: "/projects/atlas-turismo/app-dashboard.jpg",
        caption: "Painel com indicadores e próximas partidas.",
      },
      {
        url: "/projects/atlas-turismo/app-viagens.jpg",
        caption: "Gestão de viagens com itinerários e status.",
      },
      {
        url: "/projects/atlas-turismo/app-reservas.jpg",
        caption: "Reservas com controle de capacidade e pagamentos.",
      },
      {
        url: "/projects/atlas-turismo/app-pacotes.jpg",
        caption: "Catálogo de pacotes turísticos.",
      },
      {
        url: "/projects/atlas-turismo/app-destinos.jpg",
        caption: "Cadastro e consulta de destinos.",
      },
      {
        url: "/projects/atlas-turismo/app-relatorios.jpg",
        caption: "Relatórios com exportação CSV e indicadores.",
      },
      {
        url: "/projects/atlas-turismo/app-login.jpg",
        caption: "Tela de login com proteção CSRF.",
      },
    ],
    description:
      "Sistema web em PHP 8.2 + MySQL para gestão de viagens, reservas, pagamentos e relatórios de uma agência de turismo.",
    fullDescription:
      "Sistema administrativo desenvolvido para a P2 de Desenvolvimento Web II da FATEC Itaquera. Permite cadastrar clientes, destinos e pacotes, planejar e operar viagens, confirmar reservas com controle de capacidade, registrar pagamentos parciais ou integrais com comprovantes, e consultar indicadores, relatórios com exportação CSV e trilha de auditoria. O projeto não usa JavaScript e implementa autenticação, perfis de acesso, proteção CSRF e auditoria com PHP puro.",
    tags: ["PHP 8.2", "MySQL 8", "HTML5", "CSS3", "MVC"],
    repoUrl: "https://github.com/imlucsz/Atlas-Turismo",
    features: [
      "Cadastros de clientes, destinos e pacotes com pesquisa e inativação",
      "Viagens e reservas com controle de capacidade",
      "Pagamentos parciais ou integrais com comprovante imprimível",
      "Painel de indicadores, relatórios e exportação CSV",
      "Autenticação, perfis de acesso, proteção CSRF e auditoria",
    ],
    architecture: [
      "PHP 8.2 sem framework, organizado em config, core, controllers, models, services e views",
      "MySQL 8 com InnoDB e schema versionado em database/schema.sql",
      "PDO para acesso a dados e hashes de senha na criação de usuários",
      "Sessão, CSRF e validação centralizados em app/core",
      "Frontend em HTML e CSS locais, sem JavaScript",
    ],
  },
  {
    slug: "saldo-up",
    title: "SaldoUp — Finanças Pessoais com IA",
    color: "#65a30d",
    tagline:
      "Aplicação web full-stack de controle financeiro pessoal com análise financeira gerada por IA.",
    role: "Autor / Desenvolvedor Full-Stack",
    period: "2026",
    imageUrl: "/projects/saldo-up/app-dashboard.jpg",
    gallery: [
      {
        url: "/projects/saldo-up/app-dashboard.jpg",
        caption: "Dashboard com resumo de entradas, saídas e saldo.",
      },
      {
        url: "/projects/saldo-up/app-nova-transacao.jpg",
        caption: "Modal de novo lançamento com categorização.",
      },
      {
        url: "/projects/saldo-up/app-busca.jpg",
        caption: "Busca e filtro de transações.",
      },
      {
        url: "/projects/saldo-up/app-login.jpg",
        caption: "Tela de login com contas separadas por usuário.",
      },
    ],
    description:
      "Aplicação PHP + MySQL para registrar transações, acompanhar saldo e receber análise financeira via Google Gemini.",
    fullDescription:
      "Aplicação web full-stack de gerenciamento financeiro pessoal desenvolvida de forma autoral. O backend em PHP puro utiliza PDO para persistir usuários e transações no MySQL, com senhas armazenadas como hash e credenciais configuráveis por variáveis de ambiente. A interface em dark mode traz cards de resumo, categorização de lançamentos e um assistente visual. O módulo de análise envia as transações à API do Google Gemini (AI Studio) via cURL e é opcional: sem chave configurada, o controle financeiro continua funcionando.",
    tags: ["PHP", "MySQL", "PDO", "Google Gemini", "Dark Mode"],
    repoUrl: "https://github.com/imlucsz/SaldoUp",
    features: [
      "Cadastro e consulta de transações financeiras",
      "Resumo visual de entradas, saídas e saldo geral",
      "Classificação por categorias e exclusão de lançamentos",
      "Login com separação de dados por usuário",
      "Análise financeira opcional via Google Gemini",
      "Interface dark mode responsiva com assistente visual",
    ],
    architecture: [
      "Backend PHP sem framework com PDO/MySQL",
      "Tabelas de usuários e transações com schema.sql versionado",
      "Integração com Gemini via cURL no backend",
      "Configuração por variáveis de ambiente ou arquivo .env",
      "Interface com dark mode e componentes visuais customizados",
    ],
  },
  {
    slug: "you-vs-the-athlete",
    title: "YOU vs. The Athlete | Fan Pages Interativas",
    color: "#09e51b",
    tagline: "Projetos acadêmicos desenvolvidos como portais web imersivos para apresentar a trajetória, carreira e conquistas do ator Penn Badgley e do atleta Stephen Curry de forma interativa.",
    role: "Autor / Desenvolvedor Front-End",
    period: "2026",
    imageUrl: "/capa_penn_vs cury.jpg",
    description: "Portais web interativos que unem entretenimento e esportes, apresentando as biografias e marcos de Penn Badgley e Stephen Curry em uma experiência cinematográfica.",
    fullDescription: "Desenvolvidos para a disciplina de Desenvolvimento Web I do curso de DSM na FATEC Itaquera, os projetos SplitScreen unem as histórias de um artista e de um atleta em experiências de Single Page Application (SPA). O projeto conta com design system dark, componentes modulares, linha do tempo interativa com animações de scroll, quiz com pontuação em tempo real e um player multimídia com integração do YouTube.",
    tags: ["HTML5", "CSS3", "JavaScript", "Git"],
    frontendRepo: "https://github.com/imlucsz/Fan-Page",
    liveUrl: "https://fan-page-indol.vercel.app/",
    features: [
      "Perfil Hero imersivo com efeito tilt e vídeo de fundo interativo",
      "Navegação por abas (Sobre, Carreira, Prêmios) e linha do tempo expansível",
      "Carrosséis e modais dinâmicos no estilo plataformas de streaming",
      "Quiz interativo com embaralhamento e cálculo de pontuação ao vivo",
      "Player de vídeo customizado com playlist lateral dinâmica",
      "Cursor customizado em desktop e layout 100% responsivo"
    ],
    architecture: [
      "HTML5 Semântico focado em acessibilidade e marcas ARIA",
      "CSS3 avançado com CSS Grid, Flexbox e variáveis customizadas",
      "JavaScript Vanilla para manipulação avançada do DOM e Intersection Observer",
      "Estrutura otimizada em Single Page Application (SPA)"
    ],
    gallery: [
      { 
        url: "/lobby.png", 
        caption: "Lobby SplitScreen: escolha interativa entre o universo do entretenimento e dos esportes." 
      },
      { 
        url: "/inicial_penn.png", 
        caption: "Seção Hero de Penn Badgley com tipografia temática e citação marcante." 
      },
      { 
        url: "/conheca_peen.png", 
        caption: "Visão geral do artista com métricas de carreira e navegação por abas." 
      },
      { 
        url: "/timeline_penn.png", 
        caption: "Linha do tempo interativa destacando os principais marcos históricos e profissionais." 
      },
      { 
        url: "/netflix_penn.png", 
        caption: "Carrossel de obras no estilo plataforma de streaming com detalhes em modal." 
      },
      { 
        url: "/Quiz_penn.png", 
        caption: "Módulo de quiz interativo para testar o conhecimento do usuário." 
      },
      { 
        url: "/Player_de_Vídeos_penn.png", 
        caption: "Player de mídia customizado com integração ao YouTube e playlist lateral." 
      },
      { 
        url: "/galeria_penn.png", 
        caption: "Mural multimídia com exibição de fotos e momentos marcantes do ator." 
      },
      { 
        url: "/curry_inicio.png", 
        caption: "Seção Hero de Stephen Curry no estilo Spotify com estatísticas da NBA." 
      },
      { 
        url: "/conheca_curry.png", 
        caption: "Perfil detalhado do atleta com contadores de títulos, MVPs e arremessos." 
      },
      { 
        url: "/timeline_curry.png", 
        caption: "Linha do tempo interativa rastreando da NCAA ao topo do basquete mundial." 
      },
      { 
        url: "/estatisticas_curry.png", 
        caption: "Painel visual de métricas avançadas e histórico das melhores temporadas." 
      },
      { 
        url: "/spotify_curry.png", 
        caption: "Interface de jogos históricos inspirada no visual do Spotify." 
      },
      { 
        url: "/quiz_curry.png", 
        caption: "Quiz interativo temático sobre a trajetória de Stephen Curry." 
      },
    ],
  },
  {
    slug: "mini-kanban",
    title: "Mini Kanban",
    tagline:
      "Kanban web simples e visual, criado para ajudar a organizar rotinas do dia a dia.",
    imageUrl: "/projects/mini-kanban/board.jpg",
    role: "Autor / Desenvolvedor Front-End",
    period: "2026",
    color: "#b91c1c",
    description:
      "Aplicação de Kanban em HTML, CSS e JavaScript puro, com persistência local via LocalStorage.",
    fullDescription:
      "Projeto pessoal front-end, construído com HTML, CSS e JavaScript puro, sem frameworks, com persistência de dados via LocalStorage e inspiração visual no React Bits.",
    tags: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
    frontendRepo: "https://github.com/imlucsz/Mini-Kanban",
    liveUrl: "https://mini-kanban-umber.vercel.app/",
    features: [
      "Quadro Kanban com colunas e cartões organizáveis",
      "Persistência de dados local via LocalStorage",
      "Interface visual inspirada no React Bits",
    ],
  },
];

export const allProjects: Project[] = [...projects, ...additionalProjects];
