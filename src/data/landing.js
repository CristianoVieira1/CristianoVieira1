const L = (pt, en) => ({ pt, en });
const faq = (q, a) => ({ q, a });

const REMOTE = faq(
  L('Você atende a minha cidade?', 'Do you work with my city?'),
  L(
    'Sim. O trabalho é remoto, para todo o Brasil, com destaque para Canela, Gramado e Porto Alegre, no Rio Grande do Sul.',
    'Yes. The work is remote, anywhere in Brazil, including Canela, Gramado and Porto Alegre in Rio Grande do Sul.'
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
      'Criação de sites, landing pages e cardápios pensados para o celular, com WhatsApp e estrutura para o Google. Canela, Gramado, Porto Alegre e todo o Brasil.',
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
];

export const landingPath = item => `/servicos/${item.slug}`;
