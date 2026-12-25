const L = (pt, en) => ({ pt, en });

export const copy = {
  nav: {
    home: L('Início', 'Home'),
    quote: L('Pedir orçamento', 'Get a quote'),
    work: L('Projetos', 'Work'),
    about: L('Sobre', 'About'),
    contact: L('Contato', 'Contact'),
    resume: L('Currículo', 'Résumé'),
    menu: L('Abrir menu', 'Open menu'),
    lang: L('Mudar para inglês', 'Switch to Portuguese'),
  },
  resume: {
    eyebrow: L(
      'Desenvolvedor de Software Sênior — Atendimento remoto',
      'Senior Software Developer — Working remotely'
    ),
    resume: L('Baixar currículo', 'Download résumé'),
    contact: L('Contato', 'Contact'),
  },
  home: {
    allProjects: L('Todos os projetos', 'All projects'),
  },
  services: {
    titleA: L('Seu negócio no ar,', 'Your business online,'),
    titleB: L('pronto para receber clientes.', 'ready for customers.'),
    lead: L(
      'Crio sites, aplicações e apps sob medida. Você fala direto com quem desenvolve, do primeiro contato à publicação.',
      'I build custom websites, web apps and mobile apps. You talk directly to the developer, from first contact to launch.'
    ),
    promptLabel: L('Conte o que você precisa', 'Tell me what you need'),
    promptHint: L('Ex.: um site para minha barbearia', 'E.g. a website for my barbershop'),
    promptSend: L('Enviar para o assistente', 'Send to the assistant'),
    likeThis: L('Quero um site assim, para', 'I want a site like this for my'),
    pick: L('Escolha um ramo para ver o exemplo', 'Pick a business to see the example'),
    phases: [L('Estrutura', 'Structure'), L('Identidade', 'Identity'), L('No ar', 'Live')],
    demoUrl: L('seudominio.com.br', 'yourdomain.com'),
    demoNote: L('Negócios fictícios, só para demonstração.', 'Fictional businesses, for demonstration only.'),
    ideaA: L('Tudo começa com uma ideia.', 'It all starts with an idea.'),
    ideaB: L('A sua pode ser', 'Yours could be'),
    ideaC: L('a próxima.', 'next.'),
    ideaNote: L('Telas de projetos em que trabalhei', 'Screens from projects I have worked on'),
    offersTitle: L('O que eu posso criar para você', 'What I can build for you'),
    stepsTitle: L('Da conversa ao site no ar', 'From first chat to live site'),
    stepsLead: L(
      'Sem reunião longa e sem surpresa no valor.',
      'No long meetings and no surprises on price.'
    ),
    workTitle: L('Projetos em que já trabalhei', 'Projects I have worked on'),
  },
  assistant: {
    launch: L('Montar meu pedido', 'Start my request'),
    title: L('Assistente do Cristiano', "Cristiano's assistant"),
    subtitle: L('Automático. Quem responde o pedido é ele.', 'Automated. He answers the request himself.'),
    placeholder: L('Escreva sua mensagem', 'Write your message'),
    input: L('Mensagem para o assistente', 'Message to the assistant'),
    send: L('Enviar mensagem', 'Send message'),
    typing: L('Digitando', 'Typing'),
    restart: L('Recomeçar', 'Start over'),
    close: L('Fechar assistente', 'Close assistant'),
    edit: L('Corrigir', 'Edit'),
    whatsapp: L('Enviar pelo WhatsApp', 'Send on WhatsApp'),
    email: L('Enviar por e-mail', 'Send by email'),
    direct: L('Falar direto no WhatsApp', 'Chat directly on WhatsApp'),
  },
  projects: {
    eyebrow: L('Portfólio', 'Portfolio'),
    count: L('projetos', 'projects'),
    title: L('Trabalho', 'Selected'),
    titleEm: L('selecionado', 'work'),
    lead: L(
      'Aplicativos, lojas, sistemas e sites em que já trabalhei. Abra um projeto para ver o que foi feito e, se quiser algo parecido, peça o seu.',
      'Apps, stores, systems and websites I have worked on. Open a project to see what was done and, if you want something similar, ask for yours.'
    ),
    wantOne: L('Quero algo parecido', 'I want something similar'),
    search: L('Buscar projetos…', 'Search projects…'),
    empty: L('Nenhum projeto combina com esse filtro.', 'No projects match your filters.'),
    reset: L('Limpar filtros', 'Reset filters'),
    cats: {
      all: L('Todos', 'All'),
      mobile: L('Mobile', 'Mobile'),
      web: L('Web', 'Web'),
    },
    featured: L('Destaque', 'Featured'),
    open: L('Abrir', 'Open'),
    highlights: L('Destaques', 'Highlights'),
    close: L('Fechar', 'Close'),
    caseStudy: L('Estudo de caso', 'Case study'),
    present: L('Ver apresentação', 'View presentation'),
    live: L('Ver no ar', 'Live demo'),
    prev: L('Projeto anterior', 'Previous project'),
    next: L('Próximo projeto', 'Next project'),
    role: L('Participação', 'Role'),
  },
  about: {
    eyebrow: L('Sobre mim', 'About me'),
    role: L('DESENVOLVEDOR DE SOFTWARE SÊNIOR', 'SENIOR SOFTWARE DEVELOPER'),
    titleA: L('Código. Produto.', 'Code. Product.'),
    titleB: L('Resultado.', 'Results.'),
    titleC: L('', ''),
    portraitAlt: L('Avatar de Cristiano Borges, de braços cruzados', 'Avatar of Cristiano Borges with arms crossed'),
    featureIndex: L('Experiência em produção', 'Production experience'),
    featureTitle: L('Experiência que vai além do código.', 'Experience beyond the code.'),
    featureLead: L('Da arquitetura à produção.', 'From architecture to production.'),
    featureBody: L(
      'Na BRQ Digital Solutions, atuando no produto da Vibra Energia, fui responsável pela reformulação do frontend mobile: evolução da arquitetura, reconstrução das interfaces, implementação do design system e integração com APIs REST.',
      'At BRQ Digital Solutions, working on Vibra Energia’s product, I was responsible for the mobile frontend revamp: evolving the architecture, rebuilding interfaces, implementing the design system and integrating REST APIs.'
    ),
    skillsIndex: L('Capacidades', 'Capabilities'),
    skillsTitle: L('Especialidades técnicas', 'Technical specialties'),
    journeyIndex: L('Trajetória', 'Journey'),
    journeyTitle: L('Experiência', 'Experience'),
    eduIndex: L('Formação', 'Foundation'),
    eduTitle: L('Educação', 'Education'),
  },
  contact: {
    eyebrow: L('Contato', 'Contact'),
    titleA: L('Vamos tirar', "Let's make"),
    titleB: L('um projeto do papel.', 'something real.'),
    lead: L(
      'App, site, sistema ou reforço de time. WhatsApp para uma conversa rápida, ou o formulário se preferir escrever o briefing.',
      'An app, a website, a system or team support. WhatsApp for a quick conversation, or the form if you prefer a written brief.'
    ),
    email: L('E-mail', 'Email'),
    whatsapp: L('WhatsApp', 'WhatsApp'),
    based: L('Base', 'Based in'),
    location: L('Brasil', 'Brazil'),
    formTitle: L('Enviar uma mensagem', 'Send a message'),
    name: L('Nome', 'Name'),
    subject: L('Assunto', 'Subject'),
    message: L('Mensagem', 'Message'),
    send: L('Enviar mensagem', 'Send message'),
    sending: L('Enviando…', 'Sending…'),
    sentTitle: L('Mensagem pronta', 'Message ready'),
    sentBody: L(
      'Seu cliente de e-mail deve abrir agora. Respondo em seguida.',
      'Your mail client should be open. I will reply shortly.'
    ),
    another: L('Enviar outra', 'Send another'),
    subjectFallback: L('Pedido de orçamento', 'Quote request'),
  },
  footer: {
    eyebrow: L('Tem uma ideia?', 'Have an idea?'),
    titleA: L('Boas ideias merecem', 'Good ideas deserve'),
    titleB: L('ser bem construídas.', 'to be built well.'),
    colophon: L(
      'Desenvolvedor de software. Apps, sites e sistemas com React Native, React e Next.js — atendimento remoto em todo o Brasil.',
      'Software developer. Apps, websites and systems with React Native, React and Next.js — remote delivery across Brazil.'
    ),
  },
  notFound: {
    eyebrow: L('Erro 404', 'Error 404'),
    title: L('Essa página saiu', 'This page drifted'),
    titleEm: L('de órbita.', 'off orbit.'),
    body: L(
      'não existe neste site. O conteúdo está nos caminhos abaixo.',
      "doesn't exist on this site. The useful pages are this way."
    ),
    home: L('Voltar ao início', 'Back home'),
    work: L('Ver projetos', 'See the work'),
    contact: L('Falar comigo', 'Say hello'),
  },
};
