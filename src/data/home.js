const L = (pt, en) => ({ pt, en });

export const MANIFESTO = L(
  'Seu cliente procura no celular antes de ligar. Se ele não te encontra, encontra outro. Eu construo o lugar onde ele chega, entende e chama.',
  'Your customer searches on their phone before calling. If they do not find you, they find someone else. I build the place where they arrive, understand and reach out.'
);

export const TIDY = {
  before: L('Hoje: tudo espalhado.', 'Today: everything scattered.'),
  after: L('Depois: tudo num lugar só.', 'After: everything in one place.'),
  note: L('Exemplo ilustrativo.', 'Illustrative example.'),
  columns: [L('Agenda', 'Calendar'), L('Pedidos', 'Orders'), L('Clientes', 'Customers')],
  // coluna, linha e a posição solta (em px no quadro de 900 x 460, com o giro)
  chips: [
    {
      kind: 'msg',
      col: 0,
      row: 0,
      at: [40, 20, -9],
      text: L('“Tem horário sábado?”', '“Any slot on Saturday?”'),
    },
    {
      kind: 'note',
      col: 1,
      row: 0,
      at: [350, 6, 7],
      text: L('Encomenda da Dona Lia', 'Order for Mrs. Lia'),
    },
    { kind: 'sheet', col: 2, row: 0, at: [650, 60, -5], text: L('João · pedido', 'John · order') },
    {
      kind: 'sheet',
      col: 1,
      row: 1,
      at: [90, 190, 11],
      text: L('2x bolo · pago?', '2x cake · paid?'),
    },
    {
      kind: 'msg',
      col: 2,
      row: 1,
      at: [430, 150, -12],
      text: L('“Qual o valor mesmo?”', '“How much again?”'),
    },
    {
      kind: 'note',
      col: 0,
      row: 1,
      at: [630, 250, 8],
      text: L('Ligar para o Marcos', 'Call Mark'),
    },
    {
      kind: 'note',
      col: 2,
      row: 2,
      at: [20, 340, -6],
      text: L('Cliente nova: Bia', 'New customer: Bia'),
    },
    {
      kind: 'msg',
      col: 0,
      row: 2,
      at: [300, 300, 6],
      text: L('“Pode remarcar?”', '“Can we reschedule?”'),
    },
    {
      kind: 'sheet',
      col: 1,
      row: 2,
      at: [560, 370, -10],
      text: L('Entrega sexta', 'Friday delivery'),
    },
  ],
};

export const DEMO_SITES = {
  title: L('Teste você mesmo', 'Try it yourself'),
  lead: L(
    'Demonstrações que eu fiz. Abra, peça uma pizza, marque um horário, encha a sacola. A sua pode ser assim, com a sua marca.',
    'Demos I built. Open them, order a pizza, book a time, fill the bag. Yours can look like this, with your brand.'
  ),
  badge: L('demonstrações para testar agora', 'demos to try right now'),
  open: L('Abrir demonstração', 'Open demo'),
  cta: L('Quero um assim', 'I want one like this'),
  message: L(
    'Olá, Cristiano! Vi as demonstrações no seu site e quero um site assim.',
    'Hi Cristiano! I saw the demos on your website and I want one like these.'
  ),
  previous: L('Demonstração anterior', 'Previous demo'),
  next: L('Próxima demonstração', 'Next demo'),
  back: L('Voltar ao site', 'Back to site'),
  loading: L('Carregando demonstração…', 'Loading demo…'),
  note: L(
    'Marcas e produtos fictícios. Os textos das demonstrações estão em português.',
    'Fictional brands and products. Demo content is in Portuguese.'
  ),
  items: [
    {
      id: 'avatar',
      // Export do Next.js: abre pela pasta.
      src: '/demos/avatar/',
      name: 'Avatar vivo',
      text: L(
        'Página de abertura com o meu avatar: ele segue o mouse, pisca, faz caretas e estica quando você puxa.',
        'Opening page with my avatar: it follows the mouse, blinks, makes faces and stretches when you pull it.'
      ),
    },
    {
      id: 'academia',
      // Export do Next.js: abre pela pasta, como a de advocacia.
      src: '/demos/academia/',
      name: 'Copperline Gym',
      text: L(
        'Academia em que a rolagem leva você pelo espaço, mostra os planos e termina na vista de cima.',
        'Gym website where scrolling takes you through the space, shows the plans and ends with a top view.'
      ),
    },
    {
      id: 'advocacia',
      // Site de várias páginas: abre pela pasta, não pelo index.html.
      src: '/demos/advocacia/',
      name: 'Peristilo Advocacia',
      text: L(
        'Site para escritório de advocacia, com entrada cinematográfica, balança em 3D e contato.',
        'Law firm website with a cinematic opening, a 3D scale and contact.'
      ),
    },
    {
      id: 'fornalha',
      name: 'Fornalha Pizzaria',
      text: L(
        'Pizzaria animada com cardápio completo, meio a meio e pedido.',
        'Animated pizzeria with full menu, half-and-half and ordering.'
      ),
    },
    {
      id: 'dombento',
      name: 'Dom Bento Barbearia',
      text: L(
        'Barbearia com serviços, galeria e agendamento de horário.',
        'Barbershop with services, gallery and time booking.'
      ),
    },
    {
      id: 'uruca',
      name: 'Urucá',
      text: L(
        'Loja de maquiagem com produtos em 3D, busca, sacola e pedido.',
        'Makeup store with 3D products, search, bag and order.'
      ),
    },
    {
      id: 'jabu',
      name: 'Jabu',
      text: L(
        'Página de bebida com a lata em 3D, troca de sabor e pedido.',
        'Drink page with a 3D can, flavour switching and ordering.'
      ),
    },
  ],
};

export const REEL_IDS = ['jobtto', 'vibra', 'colombo', 'gazin', 'pontotel', 'parceiro'];

export const FAQ = {
  title: L('Antes de você perguntar', 'Before you ask'),
  items: [
    {
      q: L('Quanto custa?', 'How much does it cost?'),
      a: L(
        'Depende do que entra. Você recebe o escopo, o valor e o prazo antes de qualquer trabalho começar.',
        'It depends on the scope. You get what is included, the price and the deadline before any work starts.'
      ),
    },
    {
      q: L('Preciso entender de tecnologia?', 'Do I need to understand technology?'),
      a: L(
        'Não. Você conta como o seu negócio funciona e eu traduzo isso em telas.',
        'No. You tell me how your business works and I turn that into screens.'
      ),
    },
    {
      q: L('Já tenho um site. Dá para melhorar?', 'I already have a website. Can it be improved?'),
      a: L(
        'Dá. Olho o que você tem e digo se vale ajustar ou refazer.',
        'Yes. I look at what you have and tell you whether to adjust or rebuild.'
      ),
    },
    {
      q: L('Funciona no celular?', 'Does it work on phones?'),
      a: L(
        'Sim. O desenho começa pela tela do celular e depois cresce para o computador.',
        'Yes. The design starts on the phone screen and then grows to desktop.'
      ),
    },
    {
      q: L('Como acompanho o andamento?', 'How do I follow the progress?'),
      a: L(
        'Mando uma prévia que abre no seu celular, e ajustamos em cima dela.',
        'I send a preview that opens on your phone, and we adjust from there.'
      ),
    },
  ],
};

export const FINALE = {
  title: L('Sua ideia já esperou demais.', 'Your idea has waited long enough.'),
  body: L(
    'Conte em poucas frases o que você precisa. O pedido chega pronto no meu WhatsApp.',
    'Tell me in a few sentences what you need. The request lands on my WhatsApp.'
  ),
  cta: L('Começar meu projeto', 'Start my project'),
  reel: L('Trabalhos em que atuei', 'Work I have been part of'),
  all: L('Ver todos os projetos', 'See all projects'),
};

export const HINTS = [
  L('um site para minha barbearia', 'a website for my barbershop'),
  L('um cardápio com pedido pelo WhatsApp', 'a menu that takes orders on WhatsApp'),
  L('um sistema de agendamento para a clínica', 'a booking system for my clinic'),
  L('um aplicativo para minha loja', 'an app for my shop'),
];
