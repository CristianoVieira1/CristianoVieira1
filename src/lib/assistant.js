import { SITE_PRICE } from '@/data/services';
import { PERSON } from '@/data/profile';
import { pick } from '@/i18n/LanguageContext';

/*
 * Assistente de pedidos: um roteiro por regras, sem servidor e sem modelo de
 * IA. Entende texto livre por palavras-chave, pula o que já foi respondido e
 * monta o resumo que o visitante envia pelo WhatsApp.
 */

const L = (pt, en) => ({ pt, en });

export const SLOTS = {
  type: {
    label: L('Projeto', 'Project'),
    ask: L('O que você quer criar?', 'What do you want to build?'),
    options: [
      { id: 'site', label: L('Site', 'Website') },
      { id: 'shop', label: L('Loja virtual', 'Online store') },
      { id: 'system', label: L('Aplicação ou sistema', 'Web app or system') },
      { id: 'app', label: L('Aplicativo de celular', 'Mobile app') },
      { id: 'unsure', label: L('Ainda não sei', 'Not sure yet') },
    ],
  },
  business: {
    label: L('Negócio', 'Business'),
    ask: L('Qual é o seu negócio?', 'What is your business?'),
    hint: L('Ex.: barbearia em Canela', 'E.g. barbershop in Canela'),
  },
  need: {
    label: L('Precisa resolver', 'Needs to solve'),
    ask: L(
      'O que ele precisa resolver? Pode escrever do seu jeito.',
      'What does it need to solve? Write it your own way.'
    ),
    hint: L('Ex.: receber agendamentos pelo celular', 'E.g. take bookings from phones'),
  },
  deadline: {
    label: L('Prazo', 'Timing'),
    ask: L('Para quando você precisa?', 'When do you need it?'),
    options: [
      { id: 'now', label: L('O quanto antes', 'As soon as possible') },
      { id: 'month', label: L('Neste mês', 'This month') },
      { id: 'quarter', label: L('Em até 3 meses', 'Within 3 months') },
      { id: 'open', label: L('Sem pressa', 'No rush') },
    ],
  },
  budget: {
    label: L('Investimento', 'Budget'),
    ask: L('Quanto você pensa em investir?', 'How much are you thinking of investing?'),
    options: [
      { id: 'low', label: L('Até R$ 1 mil', 'Up to R$ 1,000') },
      { id: 'mid', label: L('R$ 1 mil a R$ 3 mil', 'R$ 1,000 to R$ 3,000') },
      { id: 'high', label: L('Acima de R$ 3 mil', 'Over R$ 3,000') },
      { id: 'unsure', label: L('Quero uma sugestão', 'I would like a suggestion') },
    ],
  },
  name: {
    label: L('Nome', 'Name'),
    ask: L('Para fechar: qual é o seu nome?', 'Last one: what is your name?'),
    hint: L('Seu nome', 'Your name'),
  },
};

export const SLOT_ORDER = Object.keys(SLOTS);

const normalize = text =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

const TYPE_RULES = [
  ['app', /\b(app|apps|aplicativo|android|ios|iphone|play store|app store)\b/],
  ['shop', /(loja (virtual|online)|e-?commerce|vender (online|pela internet)|online store)/],
  ['site', /\b(site|sites|website|landing|pagina|cardapio|portfolio|blog)\b/],
  [
    'system',
    /\b(sistema|painel|dashboard|agendamento|agenda|controle|planilha|crm|aplicacao|system|web app)\b/,
  ],
];

const BUSINESS_RULE =
  /\b(barbearia|salao|estetica|restaurante|pizzaria|lanchonete|hamburgueria|cafeteria|padaria|confeitaria|clinica|consultorio|dentista|psicolog[ao]|nutricionista|fisioterapeuta|advogad[ao]|advocacia|contabilidade|contador[a]?|imobiliaria|corretor[a]?|academia|personal|pousada|hotel|escola|oficina|pet ?shop|construtora|arquitet[ao]|fotograf[ao]|barbershop|salon|restaurant|clinic|gym|hostel|school|law firm)\b/;

const DEADLINE_RULES = [
  [
    'now',
    /(urgente|urgent|o quanto antes|para ontem|pra ontem|(esta|essa|nesta|nessa) semana|this week|asap)/,
  ],
  ['month', /((este|esse|neste|nesse) mes|this month)/],
  ['open', /(sem pressa|no rush)/],
];

/** Tira do texto livre o que der para reconhecer com segurança. */
export function detect(text) {
  const plain = normalize(text);
  const found = {};

  const type = TYPE_RULES.find(([, rule]) => rule.test(plain));
  if (type) found.type = type[0];

  const business = plain.match(BUSINESS_RULE);
  if (business) {
    // normalize() preserva o tamanho das letras acentuadas pré-compostas,
    // então o trecho original mantém a grafia do visitante.
    const source = text.trim().normalize('NFC');
    found.business =
      source.length === plain.length
        ? source.slice(business.index, business.index + business[0].length).toLowerCase()
        : business[0];
  }

  const deadline = DEADLINE_RULES.find(([, rule]) => rule.test(plain));
  if (deadline) found.deadline = deadline[0];

  return found;
}

const FAQ = [
  {
    rule: /(quanto (custa|fica|sai|cobra|e)|preco|valor|how much|price|cost)/,
    answer: L(
      `Sites ficam na faixa de ${SITE_PRICE.pt}. Aplicações e apps dependem do que entra no projeto, e o Cristiano fecha o valor antes de começar.`,
      `Websites are in the ${SITE_PRICE.en} range. Web and mobile apps depend on what is included, and Cristiano sets the price before starting.`
    ),
  },
  {
    rule: /(quanto tempo|quantos dias|demora|prazo|how long|deadline)/,
    answer: L(
      'O prazo depende do tamanho do projeto. Ele vem definido na proposta, antes de começar.',
      'Timing depends on the size of the project. It is set in the proposal, before work starts.'
    ),
  },
  {
    rule: /(hospedagem|dominio|hosting|domain)/,
    answer: L(
      'O site é publicado no seu domínio. Se você ainda não tem domínio ou hospedagem, o Cristiano orienta a escolha.',
      'The site is published on your domain. If you do not have a domain or hosting yet, Cristiano helps you choose.'
    ),
  },
  {
    rule: /(manutencao|suporte|depois de pronto|maintenance|support)/,
    answer: L(
      'Dá para combinar manutenção depois da entrega. Se for importante para você, conte aqui que vai no pedido.',
      'Maintenance after delivery can be arranged. If it matters to you, mention it here and it goes in the request.'
    ),
  },
  {
    rule: /(robo|\bbot\b|humano|voce e (uma )?ia\b|quem e voce|voce e quem|human|who are you|are you (an )?ai\b)/,
    answer: L(
      'Sou um assistente automático do site. Organizo seu pedido, e quem lê e responde é o Cristiano.',
      'I am an automated assistant for this site. I organise your request, and Cristiano reads and answers it.'
    ),
  },
];

const QUESTION =
  /(\?|^(quanto|qual|quais|como|quem|voce|tem |da para|how|what|who|do you|can you))/;
const HANDOFF =
  /(falar (direto )?com (o )?(cristiano|humano|alguem|atendente)|talk to (cristiano|a human|someone))/;

const UNSURE = /^(ainda )?(nao sei|nao tenho (certeza|ideia)|not sure|no idea|i don'?t know)/;
const GREETING = /^(oi+|ola|opa|e ai|bom dia|boa (tarde|noite)|hi|hello|hey)\b.{0,12}$/;

const nextSlot = answers => SLOT_ORDER.find(slot => !answers[slot]) ?? 'done';

export function answerLabel(slot, value, lang) {
  const option = SLOTS[slot].options?.find(item => item.id === value);
  return option ? pick(lang, option.label) : value;
}

function recommendation({ type, budget, name }, lang) {
  const hi = lang === 'en' ? `Done, ${name}. ` : `Pronto, ${name}. `;
  const smallBudget = budget === 'low' || budget === 'mid';
  let advice;

  if (type === 'site') {
    advice =
      budget === 'low'
        ? L(
            'Para essa faixa, eu começaria por uma página única: quem você é, o que oferece e um botão de WhatsApp. Dá para crescer depois.',
            'For that budget, I would start with a single page: who you are, what you offer and a WhatsApp button. It can grow later.'
          )
        : L(
            `Um site profissional atende bem. A faixa é de ${SITE_PRICE.pt}, conforme páginas e conteúdo.`,
            `A professional website fits well. The range is ${SITE_PRICE.en}, depending on pages and content.`
          );
  } else if (type === 'app' && smallBudget) {
    advice = L(
      'Aplicativo de loja costuma passar dessa faixa. Vale considerar primeiro uma aplicação web, que abre no celular sem instalar.',
      'A store app usually goes beyond that budget. Consider a web app first: it opens on phones with nothing to install.'
    );
  } else if (type === 'shop' && smallBudget) {
    advice = L(
      'Um bom começo é um catálogo com pedido pelo WhatsApp. Pagamento online pode entrar numa segunda etapa.',
      'A good start is a catalogue with orders through WhatsApp. Online payment can come in a second stage.'
    );
  } else if (type === 'system' && smallBudget) {
    advice = L(
      'Eu começaria pela rotina que mais toma seu tempo, numa versão enxuta, e deixaria o resto para depois.',
      'I would start with the routine that takes most of your time, in a lean version, and leave the rest for later.'
    );
  } else if (type === 'unsure') {
    advice = L(
      'Para a maioria dos negócios, um site com WhatsApp é o primeiro passo. O Cristiano confirma se é o seu caso.',
      'For most businesses, a website with WhatsApp is the first step. Cristiano will confirm whether that fits you.'
    );
  } else {
    advice = L(
      'Já dá para o Cristiano avaliar o escopo e responder com valor e prazo.',
      'Cristiano can now assess the scope and reply with a price and deadline.'
    );
  }
  return hi + pick(lang, advice);
}

function advance(answers, lang, lead = []) {
  const step = nextSlot(answers);
  if (step === 'done') {
    return {
      answers,
      step,
      replies: [
        ...lead,
        recommendation(answers, lang),
        lang === 'en'
          ? 'Check the summary. Nothing leaves here until you send it.'
          : 'Confira o resumo. Nada sai daqui até você enviar.',
      ],
    };
  }
  return { answers, step, replies: [...lead, pick(lang, SLOTS[step].ask)] };
}

export function start(preset = {}, lang = 'pt') {
  const intro =
    lang === 'en'
      ? 'Hi! I am the site assistant. A few questions and your request is ready for Cristiano.'
      : 'Oi! Sou o assistente do site. Com poucas perguntas seu pedido fica pronto para o Cristiano.';
  const known = SLOT_ORDER.filter(slot => preset[slot]).map(slot =>
    answerLabel(slot, preset[slot], lang)
  );
  const noted =
    lang === 'en' ? `Noted so far: ${known.join(', ')}.` : `Já anotei: ${known.join(', ')}.`;
  return advance({ ...preset }, lang, known.length ? [intro, noted] : [intro]);
}

function parseName(text) {
  return text
    .trim()
    .replace(/^(meu nome (é|e)|me chamo|eu sou (o |a )?|sou (o |a )?|my name is|i am|i'm)\s*/i, '')
    .replace(/[.!]+$/, '')
    .slice(0, 60);
}

/** Recebe o estado e uma mensagem; devolve respostas do assistente e próximo passo. */
export function respond({ answers, step }, input, lang = 'pt') {
  const text = input.trim().slice(0, 600);
  const plain = normalize(text);
  const stay = message => ({
    answers,
    step,
    replies: step === 'done' ? [message] : [message, pick(lang, SLOTS[step].ask)],
  });

  if (HANDOFF.test(plain)) {
    return {
      answers,
      step,
      handoff: true,
      replies: [
        lang === 'en'
          ? 'Of course. The button below opens WhatsApp with what you have told me so far.'
          : 'Claro. O botão abaixo abre o WhatsApp com o que você já me contou.',
      ],
    };
  }

  if (QUESTION.test(plain)) {
    const faq = FAQ.find(item => item.rule.test(plain));
    if (faq && step === 'done') return stay(pick(lang, faq.answer));
    if (faq) {
      // A pergunta pode trazer informação junto: "quanto custa um site?"
      const merged = { ...detect(text), ...answers };
      return advance(merged, lang, [pick(lang, faq.answer)]);
    }
  }

  if (step === 'done') {
    return stay(
      lang === 'en'
        ? 'Your request is ready. Use the buttons in the summary to change or send it.'
        : 'Seu pedido está pronto. Use os botões do resumo para corrigir ou enviar.'
    );
  }

  if (GREETING.test(plain) && step !== 'name') {
    return stay(lang === 'en' ? 'Hi! Good to have you here.' : 'Oi! Que bom ter você aqui.');
  }

  const slot = SLOTS[step];
  const next = { ...answers };

  if (slot.options) {
    const option = slot.options.find(
      item => normalize(item.label.pt) === plain || normalize(item.label.en) === plain
    );
    const found = detect(text);
    if (option) next[step] = option.id;
    else if (UNSURE.test(plain) && slot.options.some(item => item.id === 'unsure')) {
      next[step] = 'unsure';
    } else if (found[step]) Object.assign(next, { ...found, ...answers });
    else if (step === 'type') {
      // Descreveu o problema em vez de escolher um formato: aproveita o texto.
      if (text.length < 12) {
        return stay(
          lang === 'en'
            ? 'I did not catch that. Pick one of these:'
            : 'Não entendi. Escolha uma destas:'
        );
      }
      Object.assign(next, { ...found, ...answers, type: 'unsure', need: answers.need ?? text });
    } else next[step] = text;

    // Uma frase completa já responde "o que precisa resolver".
    if (step === 'type' && !option && !next.need && text.length > 45) next.need = text;
  } else {
    next[step] = step === 'name' ? parseName(text) : text;
    if (!next[step]) return stay(lang === 'en' ? 'I missed that.' : 'Não consegui ler.');
  }

  const learned = ['type', 'business']
    .filter(key => key !== step && next[key] && !answers[key])
    .map(key => answerLabel(key, next[key], lang));
  const lead = learned.length
    ? [lang === 'en' ? `Got it: ${learned.join(', ')}.` : `Anotei: ${learned.join(', ')}.`]
    : [];
  return advance(next, lang, lead);
}

export function requestText(answers, lang) {
  const lines = SLOT_ORDER.filter(slot => answers[slot]).map(
    slot => `*${pick(lang, SLOTS[slot].label)}:* ${answerLabel(slot, answers[slot], lang)}`
  );
  const hello =
    lang === 'en' ? 'Hi Cristiano! I came from your website.' : 'Oi, Cristiano! Vim pelo seu site.';
  return [hello, ...(lines.length ? ['', ...lines] : [])].join('\n');
}

export const whatsappLink = (answers, lang) =>
  `${PERSON.whatsappUrl}?text=${encodeURIComponent(requestText(answers, lang))}`;

export function emailLink(answers, lang) {
  const subject =
    lang === 'en' ? 'Project request from the website' : 'Pedido de projeto pelo site';
  const body = requestText(answers, lang).replace(/\*/g, '');
  return `mailto:${PERSON.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
