const L = (pt, en) => ({ pt, en });
const faq = (q, a) => ({ q, a });

const REMOTE = faq(
  L('Você atende a minha cidade?', 'Do you work with my city?'),
  L(
    'Sim. O trabalho é remoto, para todo o Brasil.',
    'Yes. The work is remote, anywhere in Brazil.'
  )
);
const PRICE = faq(
  L('Quanto custa e quanto tempo leva?', 'How much does it cost and how long does it take?'),
  L(
    'Depende do que entra no projeto. Você recebe o escopo, o valor e o prazo antes de qualquer trabalho começar.',
    'It depends on what goes into the project. You get the scope, the price and the deadline before any work starts.'
  )
);

/** Uma página por serviço. `offer` é o id em OFFERS; os endereços já eram conhecidos pelo Google. */
export const LANDINGS = [
  {
    slug: 'criacao-de-sites',
    offer: 'site',
    name: L('Criação de sites', 'Website creation'),
    title: L(
      'Criação de sites profissionais para o seu negócio | Cristiano Borges',
      'Professional websites for your business | Cristiano Borges'
    ),
    description: L(
      'Criação de sites, landing pages e cardápios pensados para o celular, com WhatsApp e estrutura para o Google. Atendimento em todo o Brasil.',
      'Websites, landing pages and menus designed for phones, with WhatsApp and a structure for Google. Remote across Brazil.'
    ),
    intro: L(
      'Um site para o cliente encontrar você no Google, entender o que você faz e chamar no WhatsApp. Você fala direto com quem desenvolve.',
      'A website so customers find you on Google, understand what you do and message you on WhatsApp. You talk directly to the developer.'
    ),
    faq: [
      faq(
        L('O site funciona bem no celular?', 'Does the site work well on phones?'),
        L(
          'Sim, o visual é pensado primeiro para o celular, e você aprova uma prévia no seu próprio aparelho.',
          'Yes, it is designed for phones first, and you approve a preview on your own phone.'
        )
      ),
      PRICE,
      REMOTE,
    ],
  },
  {
    slug: 'desenvolvimento-de-sistemas',
    offer: 'system',
    name: L('Sistemas e aplicações web', 'Web systems and apps'),
    title: L(
      'Desenvolvimento de sistemas e aplicações web sob medida | Cristiano Borges',
      'Custom web systems and applications | Cristiano Borges'
    ),
    description: L(
      'Sistemas web sob medida: agendamento, catálogo, pedidos, painel com login e integrações. Tire sua rotina da planilha. Atendimento em todo o Brasil.',
      'Custom web systems: booking, catalogue, orders, dashboards and integrations. Move your routine out of spreadsheets.'
    ),
    intro: L(
      'Para tirar uma rotina da planilha ou do caderno e colocar em uma tela simples, que abre no navegador.',
      'To move a routine out of a spreadsheet or notebook into one simple screen that runs in the browser.'
    ),
    faq: [
      faq(
        L('Preciso instalar alguma coisa?', 'Do I need to install anything?'),
        L(
          'Não. A aplicação abre no navegador do computador ou do celular.',
          'No. It runs in the browser on your computer or phone.'
        )
      ),
      PRICE,
      REMOTE,
    ],
  },
  {
    slug: 'desenvolvimento-de-aplicativos',
    offer: 'app',
    name: L('Aplicativos Android e iOS', 'Android and iOS apps'),
    title: L(
      'Desenvolvimento de aplicativos Android e iOS em React Native | Cristiano Borges',
      'Android and iOS app development with React Native | Cristiano Borges'
    ),
    description: L(
      'Desenvolvimento de aplicativos para Android e iPhone em React Native, com login, notificações e publicação nas lojas. Mais de 7 anos de experiência.',
      'Android and iPhone apps with React Native, including login, notifications and store publishing. More than 7 years of experience.'
    ),
    intro: L(
      'Um projeto em React Native para os dois sistemas, novo ou a evolução do app que você já tem.',
      'One React Native project for both systems, new or an improvement of the app you already have.'
    ),
    faq: [
      faq(
        L('O aplicativo vai para as lojas?', 'Is the app published to the stores?'),
        L(
          'Sim, a publicação na App Store e no Google Play faz parte do serviço.',
          'Yes, App Store and Google Play publishing is part of the service.'
        )
      ),
      PRICE,
      REMOTE,
    ],
  },
  {
    slug: 'site-para-advogados',
    offer: 'site',
    name: L('Site para advogados', 'Law firm websites'),
    title: L(
      'Criação de site para advogados e escritórios de advocacia | Cristiano Borges',
      'Website design for lawyers and law firms | Cristiano Borges'
    ),
    description: L(
      'Site para advogado e escritório de advocacia com visual elegante, áreas de atuação, equipe e contato fácil. Veja a demonstração e peça o seu.',
      'Elegant websites for lawyers and law firms with practice areas, team and easy contact. Try the demo.'
    ),
    intro: L(
      'Um site sóbrio e elegante para quem pesquisa o seu nome entender em que você atua e saber como falar com o escritório.',
      'A sober, elegant site so people who search your name understand your practice and how to reach you.'
    ),
    items: [
      L('Uma página para cada área de atuação', 'One page for each practice area'),
      L('Apresentação da equipe e do escritório', 'Team and office presentation'),
      L('Textos informativos e discretos, sem promessa de resultado', 'Informative, discreet copy with no promises of results'),
      L('Formulário de contato com aviso de privacidade', 'Contact form with a privacy notice'),
    ],
    demo: 'advocacia',
    faq: [
      faq(
        L('O site respeita as regras da OAB?', 'Does the site follow the Brazilian Bar rules?'),
        L(
          'O texto é informativo, sem captação agressiva nem promessa de resultado. A aprovação final do conteúdo é do advogado responsável, conforme o Provimento 205/2021 da OAB.',
          'The copy is informative, with no aggressive solicitation or promised results. Final approval belongs to the responsible lawyer.'
        )
      ),
      faq(
        L('Dá para publicar artigos?', 'Can we publish articles?'),
        L(
          'Sim. Posso publicar os artigos para você ou criar um painel com login para o próprio escritório escrever.',
          'Yes. I can publish them for you or build a login panel so the firm can write them.'
        )
      ),
      PRICE,
      REMOTE,
    ],
  },
  {
    slug: 'site-para-barbearia',
    offer: 'site',
    name: L('Site para barbearia', 'Barbershop websites'),
    title: L(
      'Site para barbearia com agendamento de horário | Cristiano Borges',
      'Barbershop website with booking | Cristiano Borges'
    ),
    description: L(
      'Site para barbearia com serviços, galeria de cortes e pedido de horário pelo celular. Veja a demonstração funcionando e peça o seu.',
      'Barbershop website with services, gallery and booking from the phone. Try the demo.'
    ),
    intro: L(
      'O cliente vê os serviços, olha os cortes e pede o horário sem precisar perguntar tudo por mensagem.',
      'Customers see services and cuts and book a time without asking everything by message.'
    ),
    items: [
      L('Lista de serviços da sua barbearia', 'Your list of services'),
      L('Galeria de cortes e do ambiente', 'Gallery of cuts and the shop'),
      L('Escolha de horário pensada para o celular', 'Time picking designed for phones'),
      L('Botão de WhatsApp e endereço', 'WhatsApp button and address'),
    ],
    demo: 'dombento',
    faq: [
      faq(
        L('O agendamento funciona de verdade?', 'Does booking really work?'),
        L(
          'Na demonstração ele é simulado. No seu site, o pedido chega no WhatsApp ou em uma agenda com painel, como você preferir.',
          'In the demo it is simulated. On your site it reaches WhatsApp or a calendar with a panel, as you prefer.'
        )
      ),
      PRICE,
      REMOTE,
    ],
  },
  {
    slug: 'site-para-pizzaria',
    offer: 'site',
    name: L('Cardápio digital para pizzaria', 'Pizzeria menus'),
    title: L(
      'Site e cardápio digital para pizzaria com pedido | Cristiano Borges',
      'Pizzeria website and digital menu with ordering | Cristiano Borges'
    ),
    description: L(
      'Cardápio digital para pizzaria com fotos, meio a meio e pedido pelo celular. Veja a demonstração funcionando e peça o seu.',
      'Digital pizzeria menu with photos, half-and-half and ordering from the phone. Try the demo.'
    ),
    intro: L(
      'Um cardápio bonito, com o seu nome, em que o cliente monta o pedido e você recebe tudo organizado.',
      'A good-looking menu with your name, where customers build the order and you receive it organised.'
    ),
    items: [
      L('Cardápio completo com fotos', 'Full menu with photos'),
      L('Pizza meio a meio', 'Half-and-half pizzas'),
      L('Pedido organizado para o WhatsApp', 'Organised order to WhatsApp'),
      L('Link próprio para a bio e o balcão', 'Your own link for bio and counter'),
    ],
    demo: 'fornalha',
    faq: [
      faq(
        L('Preciso pagar comissão por pedido?', 'Is there a commission per order?'),
        L(
          'O site é seu e eu não cobro comissão por pedido. Se houver pagamento on-line, a operadora cobra as taxas dela.',
          'The site is yours and I charge no commission per order. Online payment providers charge their own fees.'
        )
      ),
      PRICE,
      REMOTE,
    ],
  },
  {
    slug: 'loja-virtual',
    offer: 'site',
    name: L('Loja virtual', 'Online stores'),
    title: L(
      'Criação de loja virtual sob medida para o seu negócio | Cristiano Borges',
      'Custom online store development | Cristiano Borges'
    ),
    description: L(
      'Loja virtual com a sua marca: vitrine, busca, sacola e pedido pelo celular. Veja a demonstração com produtos em 3D e peça a sua.',
      'Online store with your brand: showcase, search, bag and ordering. Try the 3D demo.'
    ),
    intro: L(
      'Sua vitrine aberta o dia todo, com a sua marca e os seus produtos, para o cliente escolher e pedir.',
      'Your showcase open all day, with your brand and products, so customers can choose and order.'
    ),
    items: [
      L('Vitrine com busca, categorias e favoritos', 'Showcase with search, categories and favourites'),
      L('Sacola e pedido organizado', 'Bag and organised order'),
      L('Visual próprio, pensado primeiro para o celular', 'Its own look, designed for phones first'),
      L('Pagamento on-line quando o projeto pedir', 'Online payment when the project needs it'),
    ],
    demo: 'uruca',
    faq: [
      faq(
        L('O cliente paga pelo site?', 'Can customers pay on the site?'),
        L(
          'Pode. A loja começa com o pedido pelo WhatsApp, e o pagamento on-line entra no escopo se você quiser.',
          'They can. The store can start with WhatsApp orders, and online payment can be added to the scope.'
        )
      ),
      PRICE,
      REMOTE,
    ],
  },
];

export const landingPath = item => `/servicos/${item.slug}`;
