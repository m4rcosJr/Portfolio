export type Idioma = 'pt-BR' | 'en';

const pt = {
  meta: {
    titulo: 'Marcos Junior | Desenvolvedor Full Stack',
    descricao:
      'Portfólio de Marcos Junior: sistemas e sites com C#, ASP.NET Core e Angular, no ar para clientes reais.',
  },
  idioma: {
    grupo: 'Idioma',
  },
  nav: {
    rotulo: 'Seções',
<<<<<<< HEAD
=======
    abrirMenu: 'Abrir menu',
    fecharMenu: 'Fechar menu',
>>>>>>> 3a3ed751a477235ac211a0c11b46ce61385c3325
    sobre: 'Sobre',
    tecnologias: 'Tecnologias',
    projetos: 'Projetos',
    contato: 'Contato',
  },
  novaAba: ' (abre em nova aba)',
  hero: {
    titulo: 'Transformo problemas reais em software que funciona',
    subtitulo: 'Sites e sistemas que já estão no ar para clientes reais, do banco de dados à interface',
    verProjetos: 'Ver projetos',
    contato: 'Contato',
    altFoto: 'Retrato de Marcos Junior, de camisa preta e braços cruzados, em um hexágono azul',
  },
  sobre: {
    titulo: 'Sobre',
    paragrafos: [
      'Desenvolvo sistemas completos, do banco de dados à interface: back-end em C# com ASP.NET Core e Entity Framework Core, e front-end em Angular.',
      'Já coloquei no ar um sistema de agendamento para a barbearia do meu irmão, uma landing page para uma loja de autopeças e um site para uma confeitaria.',
      'Na faculdade, montei um sistema completo para uma ONG fictícia de adoção de animais, com API de 25 endpoints, SQL Server e um recomendador em Python. Curso Análise e Desenvolvimento de Sistemas na UNIP e trabalho como estagiário de desenvolvimento.',
    ],
  },
  tecnologias: {
    titulo: 'Tecnologias',
    grupos: [
      { titulo: 'Back-end', itens: ['C#', '.NET', 'ASP.NET Core', 'Entity Framework Core', 'REST', 'Swagger'] },
      { titulo: 'Front-end', itens: ['Angular', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'] },
      { titulo: 'Bancos de dados', itens: ['SQL Server', 'MySQL', 'Supabase'] },
      { titulo: 'Ferramentas', itens: ['Git', 'GitHub', 'Docker'] },
      { titulo: 'Fundamentos', itens: ['POO', 'SOLID', 'Scrum'] },
      { titulo: 'Estudando', itens: ['NoSQL', 'Kubernetes'] },
    ],
  },
  projetos: {
    titulo: 'Projetos',
    intro: 'Clique em um projeto para ver o site inteiro sem sair daqui.',
    verCompleto: 'Ver site completo',
    abrirAoVivo: 'Abrir ao vivo',
    itens: {
      'shark-parts': {
        contexto: 'Cliente real',
        descricao:
          'Landing page de peças premium para veículos importados. Tem catálogo, marcas atendidas, diferenciais, depoimentos e um formulário que envia a mensagem pelo WhatsApp. Foi migrada de SSR para SPA para rodar numa hospedagem mais simples.',
      },
      freitasz: {
        contexto: 'Para a barbearia do meu irmão',
        descricao:
          'Agendamento online para uma barbearia sem horários fixos: ele cadastra a disponibilidade dia a dia e a agenda pública atualiza. Cada agendamento confirmado vira um evento no Google Agenda dele. Tem painel administrativo com controle financeiro.',
      },
      'coracao-animal': {
        contexto: 'PIM III, UNIP',
        descricao:
          'Sistema web de uma ONG fictícia de adoção de cães e gatos. Tem portal de adoção com filtros, cadastro de animais, painel de adoções e doações com dados simulados e área administrativa. A API em ASP.NET Core tem 25 endpoints documentados no Swagger, e um recomendador em Python sugere animais.',
      },
      'pietra-doces': {
        contexto: 'Freelance',
        descricao:
          'Site de uma confeitaria artesanal, com catálogo de brownies, fotos de cada produto, a história da marca e botões de compra.',
      },
    } as Record<string, { contexto: string; descricao: string }>,
    viewer: {
      abrirSite: 'Abrir site ao vivo',
      fechar: 'Fechar visualização',
      regiao: 'Captura da página inteira, role para ver tudo',
      altCaptura: (nome: string) => `Captura da página inteira do site ${nome}`,
      aviso: 'Captura de tela. O site ao vivo pode ter mudado desde então.',
    },
  },
  contato: {
    titulo: 'Contato',
    intro: 'Tem um site ou um sistema em mente? Conte o que você precisa e eu respondo no e-mail que você deixar aqui.',
    isca: 'Não preencha este campo',
    campos: { nome: 'Nome', email: 'E-mail', mensagem: 'Mensagem' },
    erros: {
      nome: 'Como posso te chamar?',
      email: 'Esse e-mail parece incompleto. Confira o @ e o final, como .com.',
      mensagem: 'Escreva ao menos uma frase para eu entender o que você precisa.',
    },
    enviar: 'Enviar mensagem',
    enviando: 'Enviando…',
    falha: 'Não consegui enviar agora. Tente de novo ou escreva direto para',
    enviado: {
      titulo: 'Mensagem enviada.',
      texto: 'Chegou na minha caixa de entrada. Respondo no e-mail que você informou.',
      outra: 'Escrever outra mensagem',
    },
    direto: 'Prefere escrever direto?',
  },
};

export type Textos = typeof pt;

// O tipo Textos obriga o inglês a ter exatamente as mesmas chaves do português.
// Se faltar uma tradução, a build quebra em vez de aparecer um buraco na tela.
const en: Textos = {
  meta: {
    titulo: 'Marcos Junior | Full Stack Developer',
    descricao:
      'Portfolio of Marcos Junior: systems and websites built with C#, ASP.NET Core and Angular, live for real clients.',
  },
  idioma: {
    grupo: 'Language',
  },
  nav: {
    rotulo: 'Sections',
<<<<<<< HEAD
=======
    abrirMenu: 'Open menu',
    fecharMenu: 'Close menu',
>>>>>>> 3a3ed751a477235ac211a0c11b46ce61385c3325
    sobre: 'About',
    tecnologias: 'Stack',
    projetos: 'Projects',
    contato: 'Contact',
  },
  novaAba: ' (opens in a new tab)',
  hero: {
    titulo: 'I turn real problems into software that works',
    subtitulo: 'Websites and systems already live for real clients, from the database to the interface',
    verProjetos: 'See projects',
    contato: 'Contact',
    altFoto: 'Portrait of Marcos Junior in a black shirt with arms crossed, inside a blue hexagon',
  },
  sobre: {
    titulo: 'About',
    paragrafos: [
      'I build complete systems, from the database to the interface: back end in C# with ASP.NET Core and Entity Framework Core, and front end in Angular.',
      "I've shipped a booking system for my brother's barbershop, a landing page for an auto parts store and a website for a bakery.",
      "In college I built a complete system for a fictional animal adoption NGO, with a 25-endpoint API, SQL Server and a recommender written in Python. I'm studying Systems Analysis and Development at UNIP and work as a software development intern.",
    ],
  },
  tecnologias: {
    titulo: 'Stack',
    grupos: [
      { titulo: 'Back end', itens: ['C#', '.NET', 'ASP.NET Core', 'Entity Framework Core', 'REST', 'Swagger'] },
      { titulo: 'Front end', itens: ['Angular', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'] },
      { titulo: 'Databases', itens: ['SQL Server', 'MySQL', 'Supabase'] },
      { titulo: 'Tools', itens: ['Git', 'GitHub', 'Docker'] },
      { titulo: 'Fundamentals', itens: ['OOP', 'SOLID', 'Scrum'] },
      { titulo: 'Learning', itens: ['NoSQL', 'Kubernetes'] },
    ],
  },
  projetos: {
    titulo: 'Projects',
    intro: 'Click a project to see the whole site without leaving this page.',
    verCompleto: 'View full site',
    abrirAoVivo: 'Open live',
    itens: {
      'shark-parts': {
        contexto: 'Real client',
        descricao:
          'Landing page for premium parts for imported vehicles. It has a catalog, the brands it covers, what sets the store apart, testimonials and a form that sends the message through WhatsApp. It was moved from SSR to a SPA so it could run on simpler hosting.',
      },
      freitasz: {
        contexto: "For my brother's barbershop",
        descricao:
          "Online booking for a barbershop with no fixed hours: he sets his availability day by day and the public schedule updates. Every confirmed booking becomes an event in his Google Calendar. There's an admin panel with financial tracking.",
      },
      'coracao-animal': {
        contexto: 'College project (PIM III), UNIP',
        descricao:
          'Web system for a fictional dog and cat adoption NGO. It has an adoption portal with filters, animal registration, an adoptions and donations dashboard with simulated data, and an admin area. The ASP.NET Core API has 25 endpoints documented in Swagger, and a Python recommender suggests animals.',
      },
      'pietra-doces': {
        contexto: 'Freelance',
        descricao:
          "Website for an artisan bakery, with a brownie catalog, photos of each product, the brand's story and buy buttons.",
      },
    },
    viewer: {
      abrirSite: 'Open live site',
      fechar: 'Close preview',
      regiao: 'Full-page screenshot, scroll to see everything',
      altCaptura: (nome: string) => `Full-page screenshot of the ${nome} website`,
      aviso: 'Screenshot. The live site may have changed since it was taken.',
    },
  },
  contato: {
    titulo: 'Contact',
    intro: "Have a website or system in mind? Tell me what you need and I'll reply to the email you leave here.",
    isca: 'Leave this field empty',
    campos: { nome: 'Name', email: 'Email', mensagem: 'Message' },
    erros: {
      nome: 'What should I call you?',
      email: 'That email looks incomplete. Check the @ and the ending, like .com.',
      mensagem: 'Write at least one sentence so I know what you need.',
    },
    enviar: 'Send message',
    enviando: 'Sending…',
    falha: "I couldn't send it right now. Try again or write straight to",
    enviado: {
      titulo: 'Message sent.',
      texto: "It's in my inbox. I'll reply to the email you gave.",
      outra: 'Write another message',
    },
    direto: 'Rather send an email?',
  },
};

export const TEXTOS: Record<Idioma, Textos> = { 'pt-BR': pt, en };
