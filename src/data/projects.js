const L = (pt, en) => ({ pt, en });
const GH = 'https://github.com/CristianoVieira1';

export const projects = [
  {
    id: 'jobtto',
    title: 'Jobtto',
    description: L(
      'Marketplace de serviços com aplicativo e web: cadastro, contratação e a mesma lógica de produto nos dois canais.',
      'Services marketplace with an app and a website: sign-up, hiring and the same product logic on both channels.'
    ),
    longDescription: L(
      'Plataforma para conectar demanda e profissionais. Atuei no aplicativo React Native e na interface web em React — navegação, integração com APIs e consistência das jornadas principais. O mobile cobre o uso no dia a dia; a web cobre consultas e fluxos que pedem tela maior, sem divergir a regra de negócio.',
      'A platform that connects demand and professionals. I worked on the React Native app and the React web interface — navigation, API integration and consistency of the main journeys. Mobile covers day-to-day use; the web covers lookups and flows that need a larger screen, without splitting the business rules.'
    ),
    image: 'images/projects/jobtto.png',
    fallbackImage: 'images/projects/jobtto-web.webp',
    imageAlt: L('Telas do aplicativo Jobtto', 'Screens from the Jobtto app'),
    technologies: ['React Native', 'React', 'TypeScript', 'REST APIs'],
    githubUrl: GH,
    liveUrl: null,
    featured: true,
    category: 'mobile',
    date: '',
    features: [
      L('Cadastro e contratação nos dois lados do marketplace', 'Sign-up and hiring on both sides of the marketplace'),
      L('Aplicativo e web com a mesma regra de negócio', 'App and web sharing the same business rules'),
      L('Estados de carregamento e erro visíveis', 'Visible loading and error states'),
      L('Componentes reutilizáveis entre os canais', 'Reusable components across channels'),
    ],
  },
  {
    id: 'vibra',
    title: 'Mais Negócio Vibra',
    description: L(
      'Evolução de um aplicativo corporativo de larga escala para operação em campo: estabilidade, performance e integrações internas.',
      'Evolution of a large-scale corporate app for field operations: stability, performance and internal integrations.'
    ),
    longDescription: L(
      'Produto mobile usado na operação da Vibra Energia. Como desenvolvedor React Native sênior (BRQ), atuo na evolução do produto: jornadas, arquitetura, performance e APIs internas. O critério é o app continuar utilizável enquanto o roadmap anda. Detalhes internos e métricas não públicas ficam de fora.',
      'A mobile product used in Vibra Energia operations. As a senior React Native developer (BRQ), I work on product evolution: journeys, architecture, performance and internal APIs. The criterion is that the app stays usable while the roadmap moves. Internal details and non-public metrics stay out.'
    ),
    image: 'images/projects/vibra.webp',
    fallbackImage: 'images/projects/vibra.png',
    imageAlt: L('Telas do aplicativo Mais Negócio Vibra', 'Screens from the Mais Negócio Vibra app'),
    technologies: ['React Native', 'TypeScript', 'REST APIs', 'CI/CD'],
    githubUrl: GH,
    liveUrl: null,
    featured: true,
    category: 'mobile',
    date: '2024',
    features: [
      L('Evolução contínua de um app em produção', 'Continuous evolution of a production app'),
      L('Performance e tratamento de falhas nas jornadas mais usadas', 'Performance and failure handling on the most used journeys'),
      L('Integração com serviços internos', 'Integration with internal services'),
    ],
  },
  {
    id: 'colombo',
    title: 'Colombo Bank',
    description: L(
      'Produto financeiro mobile: jornadas de cartão, limite e faturas, com interface clara e integrações.',
      'Mobile financial product: card, limit and statement journeys, with a clear interface and integrations.'
    ),
    longDescription: L(
      'Aplicativo bancário para acompanhar cartão, limite e faturas. Desenvolvi autenticação, consultas e os fluxos principais em React Native, com estado organizado e componentes reutilizáveis. A interface prioriza leitura e confirmação. Sem números de carteira ou volume de transações.',
      'A banking app for tracking cards, limits and statements. I built authentication, inquiries and the core journeys in React Native, with structured state and reusable components. The interface prioritizes reading and confirmation. No portfolio figures or transaction volume.'
    ),
    image: 'images/projects/colombo.webp',
    fallbackImage: 'images/projects/colombo.png',
    imageAlt: L('Telas do aplicativo Colombo Bank', 'Screens from the Colombo Bank app'),
    technologies: ['React Native', 'Styled Components', 'APIs'],
    githubUrl: GH,
    liveUrl: null,
    featured: true,
    category: 'mobile',
    date: '2022',
    features: [
      L('Jornadas de autenticação, consulta e operação', 'Authentication, inquiry and operation journeys'),
      L('Tratamento centralizado de erros', 'Centralized error handling'),
      L('Telas críticas com leitura e confirmação claras', 'Critical screens with clear reading and confirmation'),
    ],
  },
  {
    id: 'gazin',
    title: 'Gazin Bank',
    description: L(
      'App financeiro com fluxos transacionais, PIX e integrações de API.',
      'Financial app with transactional flows, PIX and API integrations.'
    ),
    longDescription: L(
      'Aplicativo financeiro em que as operações dependem de APIs e de um feedback claro. Implementei fluxos transacionais, telas de operação e integrações em React Native. PIX e as demais operações seguem o mesmo critério: estado visível, falha tratada, próximo passo claro. Volume de PIX e base de clientes não são publicados.',
      'A financial app where operations depend on APIs and clear feedback. I implemented transactional flows, operation screens and integrations in React Native. PIX and other operations follow the same criterion: visible state, handled failure, clear next step. PIX volume and customer base are not published.'
    ),
    image: 'images/projects/gazin.webp',
    fallbackImage: 'images/projects/gazin.png',
    imageAlt: L('Telas do aplicativo Gazin Bank', 'Screens from the Gazin Bank app'),
    technologies: ['React Native', 'PIX', 'APIs'],
    githubUrl: GH,
    liveUrl: null,
    featured: true,
    category: 'mobile',
    date: '2022',
    features: [
      L('Fluxos transacionais com feedback de erro consistente', 'Transactional flows with consistent error feedback'),
      L('Integração de PIX e demais operações', 'PIX and other operation integrations'),
      L('Camada de integração separada da interface', 'Integration layer separated from the interface'),
    ],
  },
  {
    id: 'pontotel',
    title: 'Bateponto Pontotel',
    description: L(
      'App de ponto digital com biometria, geolocalização e suporte offline para marcações confiáveis.',
      'Digital time-tracking app with biometrics, geolocation and offline support for reliable check-ins.'
    ),
    longDescription: L(
      'Aplicativo de ponto usado no dia a dia, em que a marcação precisa funcionar mesmo com conexão ruim. Cuidei de manutenção e evolução das marcações, autenticação e jornadas críticas, incluindo correção de falhas e suporte offline. O critério era a marcação chegar certa.',
      'A time-tracking app used every day, where check-in has to work even with a poor connection. I maintained and evolved check-ins, authentication and critical journeys, including fixes and offline support. The criterion was a correct check-in.'
    ),
    image: 'images/projects/pontotel.webp',
    fallbackImage: 'images/projects/pontotel.png',
    imageAlt: L('Telas do aplicativo de ponto Pontotel', 'Screens from the Pontotel time-tracking app'),
    technologies: ['React Native', 'Biometria', 'Geolocalização', 'Offline-first'],
    githubUrl: GH,
    liveUrl: null,
    featured: false,
    category: 'mobile',
    date: '2024',
    features: [
      L('Marcação com suporte offline', 'Check-in with offline support'),
      L('Biometria e geolocalização no fluxo principal', 'Biometrics and geolocation in the main flow'),
      L('Correção de falhas críticas em produção', 'Critical production fixes'),
    ],
  },
  {
    id: 'parceiro',
    title: 'Parceiro da Construção',
    description: L(
      'Plataforma educacional mobile, da concepção à entrega, com trilhas, cursos e Firebase.',
      'Educational mobile platform, from concept to delivery, with learning paths, courses and Firebase.'
    ),
    longDescription: L(
      'Aplicativo para profissionais da construção. Desenvolvi a plataforma como freelancer, da concepção à entrega: navegação, conteúdo e uma base modular em React Native com Firebase, pensada para uso recorrente e para ganhar módulos depois.',
      'An app for construction professionals. I built the platform as a freelancer, from concept to delivery: navigation, content and a modular React Native and Firebase foundation, designed for recurring use and later modules.'
    ),
    image: 'images/projects/pdc.webp',
    fallbackImage: 'images/projects/pdc.png',
    imageAlt: L('Telas do app Parceiro da Construção', 'Screens from the Parceiro da Construção app'),
    technologies: ['React Native', 'Firebase', 'UX'],
    githubUrl: GH,
    liveUrl: null,
    featured: false,
    category: 'mobile',
    date: '2023',
    features: [
      L('Produto mobile da concepção à entrega', 'Mobile product from concept to delivery'),
      L('Conteúdo e jornadas de aprendizado', 'Content and learning journeys'),
      L('Arquitetura modular com Firebase', 'Modular architecture with Firebase'),
    ],
  },
  {
    id: 'topotronics',
    title: 'Topotronics',
    description: L(
      'App de cálculos de engenharia publicado nas lojas, com Firebase e assinatura recorrente via Asaas.',
      'Engineering calculation app published on the stores, with Firebase and recurring billing via Asaas.'
    ),
    longDescription: L(
      'Produto próprio para cálculos de engenharia de estradas, com conta, publicação e assinatura. Desenvolvimento ponta a ponta: aplicativo, Firebase, cobrança recorrente com Asaas e publicação nas lojas. Não informo faturamento nem número de assinantes.',
      'An independent app for road engineering calculations, with accounts, store release and subscriptions. End-to-end work: the app, Firebase, Asaas recurring billing and store publishing. I do not disclose revenue or subscriber counts.'
    ),
    image: 'images/projects/topotronics.webp',
    fallbackImage: 'images/projects/topotronics.png',
    imageAlt: L('Aplicativo Topotronics', 'Topotronics app'),
    technologies: ['React Native', 'Firebase', 'Asaas'],
    githubUrl: GH,
    liveUrl: null,
    featured: false,
    category: 'mobile',
    date: '',
    features: [
      L('Cálculos de engenharia no aplicativo', 'Engineering calculations in the app'),
      L('Assinatura recorrente com Asaas', 'Recurring subscription with Asaas'),
      L('Publicação e manutenção nas lojas', 'Store publishing and maintenance'),
    ],
  },
  {
    id: 'siga',
    title: 'Sistema SIGA',
    description: L(
      'Sistema com interfaces mobile e web para a operação do negócio, com coerência entre os canais.',
      'A system with mobile and web interfaces for business operations, with consistency across channels.'
    ),
    longDescription: L(
      'Sistema usado na operação, com aplicativo e web. Desenvolvi as duas interfaces e a estrutura para elas evoluírem juntas: React Native e React, componentes compartilhados onde faziam sentido. Não há métricas públicas de uso neste case.',
      'A system used in operations, with an app and a website. I built both interfaces and the structure for them to evolve together: React Native and React, shared components where they made sense. There are no public usage metrics in this case.'
    ),
    image: 'images/projects/siga.webp',
    fallbackImage: 'images/projects/siga.png',
    imageAlt: L('Interface do Sistema SIGA', 'SIGA system interface'),
    technologies: ['React Native', 'React', 'Web'],
    githubUrl: GH,
    liveUrl: null,
    featured: false,
    category: 'web',
    date: '2022',
    features: [
      L('Presença mobile e web no mesmo produto', 'Mobile and web presence in the same product'),
      L('Componentes compartilhados onde faziam sentido', 'Shared components where they made sense'),
      L('Base preparada para novas funções', 'A foundation ready for new functions'),
    ],
  },
  {
    id: 'otica',
    title: 'Ótica House',
    description: L(
      'Loja online em VTEX, com catálogo, navegação e a jornada de compra.',
      'Online store on VTEX, with catalog, browsing and the purchase journey.'
    ),
    longDescription: L(
      'E-commerce web na VTEX. Trabalhei no frontend e na evolução dos fluxos de navegação e compra, com organização de componentes e atenção ao funil. A taxa de conversão não é publicada aqui.',
      'Web e-commerce on VTEX. I worked on the frontend and on browsing and purchase flows, with component organization and attention to the funnel. Conversion rate is not published here.'
    ),
    image: 'images/projects/house.webp',
    fallbackImage: 'images/projects/house.png',
    imageAlt: L('Loja online Ótica House', 'Ótica House online store'),
    technologies: ['React', 'VTEX', 'E-commerce'],
    githubUrl: GH,
    liveUrl: null,
    featured: false,
    category: 'web',
    date: '2021',
    features: [
      L('Vitrine e navegação de catálogo', 'Storefront and catalog browsing'),
      L('Fluxos de compra na VTEX', 'Purchase flows on VTEX'),
      L('Componentes organizados para evolução da loja', 'Components organized so the store can evolve'),
    ],
  },
  {
    id: 'apotiguar',
    title: 'Apotiguar',
    description: L(
      'E-commerce na Tray Corp, com vitrine, checkout e a jornada de compra da loja.',
      'E-commerce on Tray Corp, with storefront, checkout and the store purchase journey.'
    ),
    longDescription: L(
      'Loja online Apotiguar na plataforma Tray Corp. O trabalho cobriu a vitrine e o checkout, para a jornada de compra ficar clara dentro da plataforma. Indicadores internos da loja não são publicados.',
      'The Apotiguar online store on Tray Corp. The work covered the storefront and checkout, so the purchase journey stayed clear inside the platform. Internal store indicators are not published.'
    ),
    image: 'images/projects/apotiguar.webp',
    fallbackImage: 'images/projects/apotiguar.png',
    imageAlt: L('Loja online Apotiguar', 'Apotiguar online store'),
    technologies: ['Tray Corp', 'E-commerce', 'Checkout'],
    githubUrl: GH,
    liveUrl: null,
    featured: false,
    category: 'web',
    date: '2021',
    features: [
      L('Vitrine na Tray Corp', 'Storefront on Tray Corp'),
      L('Checkout dentro da jornada da loja', 'Checkout inside the store journey'),
    ],
  },
  {
    id: 'fbv',
    title: 'FBV 2023',
    description: L(
      'Aplicativo do evento FBV 2023, em React Native, com atenção à experiência de uso.',
      'App for the FBV 2023 event, built in React Native, with attention to the user experience.'
    ),
    longDescription: L(
      'Aplicativo mobile feito para o FBV 2023. O recorte foi a interface em React Native e a experiência de quem usa o app durante o evento — navegação clara e telas diretas, sem tratar o visual como um extra no final.',
      'A mobile app built for FBV 2023. The slice was the React Native interface and the experience of people using the app during the event — clear navigation and direct screens, not a visual layer added at the end.'
    ),
    image: 'images/projects/fbv.webp',
    fallbackImage: 'images/projects/fbv.png',
    imageAlt: L('Telas do aplicativo FBV 2023', 'Screens from the FBV 2023 app'),
    technologies: ['React Native', 'UX'],
    githubUrl: GH,
    liveUrl: null,
    featured: false,
    category: 'mobile',
    date: '2023',
    features: [
      L('Aplicativo do evento em React Native', 'Event app in React Native'),
      L('Navegação pensada para o uso durante o FBV', 'Navigation designed for use during FBV'),
    ],
  },
];
