const L = (pt, en) => ({ pt, en });

/** Faixa publicada para sites. Aparece na página de serviços e no assistente. */
export const SITE_PRICE = L('R$ 1 mil a R$ 3 mil', 'R$ 1,000 to R$ 3,000');
const QUOTE = L('Sob orçamento', 'Custom quote');

export const OFFERS = [
  {
    id: 'site',
    name: L('Sites profissionais', 'Professional websites'),
    price: SITE_PRICE,
    lead: L(
      'Para o cliente encontrar você, entender o que você faz e chamar no WhatsApp.',
      'So customers can find you, understand what you do and message you on WhatsApp.'
    ),
    items: [
      L('Site institucional, landing page ou cardápio', 'Company site, landing page or menu'),
      L(
        'Visual próprio, pensado primeiro para o celular',
        'Its own look, designed for phones first'
      ),
      L('Botão de WhatsApp e formulário de contato', 'WhatsApp button and contact form'),
      L('Estrutura preparada para o Google', 'Structured for Google search'),
    ],
    cta: L('Quero um site', 'I want a website'),
  },
  {
    id: 'system',
    name: L('Aplicações rápidas', 'Quick web apps'),
    price: QUOTE,
    lead: L(
      'Para tirar uma rotina da planilha ou do caderno e colocar numa tela simples.',
      'To move a routine out of a spreadsheet or notebook and into one simple screen.'
    ),
    items: [
      L('Agendamento, catálogo e pedidos', 'Booking, catalogue and orders'),
      L('Painel com login para você e sua equipe', 'Dashboard with login for you and your team'),
      L('Integração com ferramentas que você já usa', 'Integration with tools you already use'),
      L('Funciona no navegador, sem instalar nada', 'Runs in the browser, nothing to install'),
    ],
    cta: L('Quero uma aplicação', 'I want a web app'),
  },
  {
    id: 'app',
    name: L('Aplicativos Android e iOS', 'Android and iOS apps'),
    price: QUOTE,
    lead: L(
      'Minha especialidade: mais de 7 anos criando produtos web e mobile.',
      'My specialty: more than 7 years building web and mobile products.'
    ),
    items: [
      L(
        'Um projeto em React Native para os dois sistemas',
        'One React Native project for both systems'
      ),
      L(
        'Login, notificações, câmera e uso offline',
        'Login, notifications, camera and offline use'
      ),
      L('Publicação na App Store e no Google Play', 'App Store and Google Play publishing'),
      L('Projeto novo ou evolução de um app existente', 'New project or an existing app improved'),
    ],
    cta: L('Quero um aplicativo', 'I want a mobile app'),
  },
];

export const STEPS = [
  {
    title: L('Você conta', 'You tell me'),
    body: L(
      'O assistente organiza seu pedido em poucas perguntas e me entrega pronto no WhatsApp.',
      'The assistant sorts your request in a few questions and hands it to me on WhatsApp.'
    ),
  },
  {
    title: L('Eu fecho o escopo', 'I set the scope'),
    body: L(
      'Você recebe o que entra, o valor e o prazo antes de qualquer trabalho começar.',
      'You get what is included, the price and the deadline before any work starts.'
    ),
  },
  {
    title: L('Você vê nascer', 'You watch it grow'),
    body: L(
      'Mando uma prévia que abre no seu celular, e ajustamos em cima dela.',
      'I send a preview that opens on your phone, and we adjust from there.'
    ),
  },
  {
    title: L('Vai para o ar', 'It goes live'),
    body: L(
      'Publico no seu domínio e mostro como tudo funciona.',
      'I publish it on your domain and show you how everything works.'
    ),
  },
];

/** Negócios fictícios usados na demonstração do topo da página. */
export const DEMOS = [
  {
    id: 'barber',
    label: L('Barbearia', 'Barbershop'),
    brand: 'Do Porto',
    title: L('Corte bom começa na hora certa.', 'A good cut starts on time.'),
    action: L('Agendar horário', 'Book a slot'),
    items: ['09:00', '10:30', '11:15', '14:00', '15:45', '17:30'],
    toast: L('Novo horário: sábado, 10:30', 'New booking: Saturday, 10:30'),
  },
  {
    id: 'food',
    label: L('Restaurante', 'Restaurant'),
    brand: 'Cantina da Serra',
    title: L('Massa feita hoje, na sua mesa.', 'Pasta made today, on your table.'),
    action: L('Pedir agora', 'Order now'),
    items: [
      L('Nhoque ao sugo', 'Gnocchi al sugo'),
      L('Ravióli de moranga', 'Pumpkin ravioli'),
      L('Lasanha da casa', 'House lasagna'),
    ],
    prices: ['R$ 42', 'R$ 48', 'R$ 45'],
    toast: L('Novo pedido: 2 nhoques', 'New order: 2 gnocchi'),
  },
  {
    id: 'clinic',
    label: L('Clínica', 'Clinic'),
    brand: 'Clínica Aurora',
    title: L('Cuidado perto de você.', 'Care, close to you.'),
    action: L('Marcar consulta', 'Book a visit'),
    items: [
      L('Fisioterapia', 'Physiotherapy'),
      L('Nutrição', 'Nutrition'),
      L('Psicologia', 'Psychology'),
    ],
    toast: L('Nova consulta: terça, 14h', 'New visit: Tuesday, 2 pm'),
  },
  {
    id: 'shop',
    label: L('Loja', 'Shop'),
    brand: 'Ateliê Brisa',
    title: L('Cerâmica para usar todo dia.', 'Ceramics for every day.'),
    action: L('Ver coleção', 'See collection'),
    items: [L('Caneca', 'Mug'), L('Vaso', 'Vase'), L('Prato', 'Plate')],
    prices: ['R$ 69', 'R$ 129', 'R$ 84'],
    toast: L('Nova venda: vaso', 'New sale: vase'),
  },
];
