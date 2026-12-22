const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

const WHATSAPP_NUMBER = '5577988559768';

// Todo pedido de orçamento abre o WhatsApp com uma mensagem pronta.
export function whatsappLink(subject?: string) {
  const text = subject
    ? `Olá, Patrick! Vim pelo seu portfólio e gostaria de um orçamento de ${subject}.`
    : 'Olá, Patrick! Vim pelo seu portfólio e gostaria de solicitar um orçamento.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const navLinks = [
  { label: 'Projetos', href: '#projetos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
];

export const hero = {
  eyebrow: 'Desenvolvedor web · Vitória da Conquista (BA) · Atendo todo o Brasil',
  title: 'Sites, lojas virtuais e sistemas que ajudam o seu negócio a vender mais e trabalhar menos.',
  text: 'Eu crio a sua presença na internet e as ferramentas do dia a dia, do primeiro rascunho ao suporte depois da entrega. Conversa direta pelo WhatsApp, sem termos técnicos.',
};

export const location = 'Vitória da Conquista (BA) · Atendimento online em todo o Brasil';

export const about = {
  heading: 'Quem vai cuidar do seu projeto',
  text: 'Sou Patrick Oliveira, desenvolvedor em Vitória da Conquista (BA). Trabalho com empresas e profissionais que querem vender pela internet e organizar a rotina sem precisar entender de tecnologia. Você fala direto comigo do começo ao fim: explico cada etapa de forma simples, entrego tudo funcionando e continuo por perto depois da entrega.',
  highlights: ['Atendimento direto, sem intermediários', 'Entrega com guia de uso', 'Suporte depois da entrega'],
};

export type Service = {
  icon: 'site' | 'store' | 'system' | 'bot';
  name: string;
  audience: string;
  includes: string;
  subject: string;
};

export const services: Service[] = [
  {
    icon: 'site',
    name: 'Sites e landing pages',
    audience: 'Para quem precisa ser encontrado no Google e receber contatos pelo WhatsApp.',
    includes: 'layout pensado para o celular e computador, textos organizados, botão de WhatsApp e configuração para o Google.',
    subject: 'um site',
  },
  {
    icon: 'store',
    name: 'Lojas virtuais',
    audience: 'Para quem quer vender todos os dias sem depender só das redes sociais.',
    includes: 'catálogo, carrinho, frete pelo CEP, Pix, cartão e boleto, painel de gestão e guia de uso.',
    subject: 'uma loja virtual',
  },
  {
    icon: 'system',
    name: 'Sistemas e CRM',
    audience: 'Para quem perde informações em planilhas e conversas soltas.',
    includes: 'clientes, vendas, estoque ou finanças em um só lugar, relatórios e acesso para a equipe.',
    subject: 'um sistema ou CRM',
  },
  {
    icon: 'bot',
    name: 'Chatbots e automações',
    audience: 'Para quem passa horas respondendo as mesmas perguntas ou digitando os mesmos dados.',
    includes: 'atendimento automático no WhatsApp e automação de tarefas repetitivas.',
    subject: 'um chatbot ou automação',
  },
];

export const steps = [
  { name: 'Conversa', description: 'Você me conta pelo WhatsApp o que precisa e qual problema quer resolver.' },
  { name: 'Orçamento', description: 'Envio uma proposta clara, com o que será feito e o prazo, sem compromisso.' },
  { name: 'Desenvolvimento', description: 'Construo a solução e mostro o andamento para você acompanhar e opinar.' },
  { name: 'Entrega e suporte', description: 'Coloco tudo no ar, entrego um guia de uso e continuo disponível para ajustes.' },
];

type Link = { label: string; href: string };

// Projetos em destaque: trabalhos de clientes e sistemas próprios, como estudos de caso.
export type ClientProject = {
  id: string;
  tag: string;
  name: string;
  challenge?: string;
  delivered: string;
  result?: string;
  image: string;
  alt: string;
  // Artes quadradas aparecem inteiras; capturas de tela usam o formato 16:10.
  square?: boolean;
  link: Link;
};

export const clientProjects: ClientProject[] = [
  {
    id: 'psicologa',
    tag: 'Site profissional · Saúde',
    name: 'Site para psicóloga',
    delivered: 'Site com apresentação, dúvidas frequentes e agendamento direto pelo WhatsApp, preparado para aparecer no Google.',
    result: 'Maior visibilidade para possíveis pacientes.',
    image: asset('Projetos/SitePsicologia.jpg'),
    alt: 'Página inicial do site da psicóloga',
    link: { label: 'Ver o site no ar', href: 'https://psithaisecristinne.com.br' },
  },
  {
    id: 'ellize',
    tag: 'Loja virtual · Moda',
    name: 'Ellize Collection',
    challenge: 'a loja vendia só presencial e queria vender online todos os dias.',
    delivered:
      'Loja com catálogo, carrinho, frete calculado pelo CEP e pagamento por Pix, cartão e boleto. Painel para a equipe cadastrar peças, acompanhar pedidos e ver relatórios, com guia de uso.',
    result: 'Site completamente personalizado e melhor visibilidade para clientes de fora da cidade e até mesmo da cidade.',
    image: asset('Projetos/EllizeCollection.jpg'),
    alt: 'Página inicial da loja virtual Ellize Collection',
    link: { label: 'Ver a loja no ar', href: 'https://ellizecollection.com.br' },
  },
  {
    id: 'crm',
    tag: 'Sistema · Vendas',
    name: 'CRM de vendas',
    delivered:
      'Funil de negócios, contatos e empresas, agenda da equipe, catálogo de produtos, metas e relatórios com previsão de receita, com conversas abertas direto no WhatsApp Web.',
    image: asset('Projetos/DestaqueCRM.webp'),
    alt: 'Arte do CRM sob medida: painel com funil de vendas, agenda da equipe e relatórios',
    square: true,
    link: { label: 'Assistir à demonstração', href: 'https://youtu.be/VWc2Mdt3Ra0' },
  },
  {
    id: 'chatbot',
    tag: 'Automação · WhatsApp',
    name: 'Chatbot para WhatsApp',
    delivered: 'Atendimento automático com IA, 24 horas: responde clientes na hora, agenda horários e organiza os contatos, com painel para gerenciar os assistentes.',
    image: asset('Projetos/DestaqueChatbot.webp'),
    alt: 'Arte do chatbot para WhatsApp: painel de assistentes com IA',
    square: true,
    link: { label: 'Assistir à demonstração', href: 'https://youtu.be/-SzZYPWcShQ' },
  },
];

// Catálogo: os demais projetos, filtráveis por categoria.
export type CatalogCategory = 'sites' | 'sistemas' | 'automacoes';

export const catalogFilters: { id: 'todos' | CatalogCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'sites', label: 'Sites' },
  { id: 'sistemas', label: 'Sistemas e apps' },
  { id: 'automacoes', label: 'Automações' },
];

export type CatalogProject = {
  id: string;
  category: CatalogCategory;
  tag: string;
  name: string;
  description: string;
  image: string;
  alt: string;
  links: Link[];
};

export const catalog: CatalogProject[] = [
  {
    id: 'cardapio',
    category: 'sistemas',
    tag: 'Delivery · Restaurante',
    name: 'Cardápio digital',
    description:
      'Cardápio online com pedidos para entrega e retirada: produtos com opções e adicionais, sacola, frete pelo CEP, Pix e cartão, cartão fidelidade e painel da loja com pedidos em tempo real e relatórios.',
    image: asset('Projetos/CardapioDigital.jpg'),
    alt: 'Página inicial do cardápio digital da loja de exemplo Restaurante & Pizzaria',
    links: [
      { label: 'Ver o cardápio', href: 'https://cardapiodigital-demo.vercel.app' },
      { label: 'Assistir à demonstração', href: 'https://youtu.be/G1TkdAwXsXo' },
    ],
  },
  {
    id: 'agencia',
    category: 'sites',
    tag: 'Landing page · Conceito',
    name: 'Ramo Marketing Digital',
    description:
      'Landing page para uma agência de marketing digital, com fundo de árvores animado, serviços, cases, planos e perguntas frequentes. Projeto conceitual com dados fictícios.',
    image: asset('Projetos/AgenciaMarketing.jpg'),
    alt: 'Página inicial da landing page da agência fictícia Ramo Marketing Digital',
    links: [
      { label: 'Ver o site', href: 'https://patrickvca.github.io/AgenciaMarketing/' },
      { label: 'Código', href: 'https://github.com/patrickvca/AgenciaMarketing' },
    ],
  },
  {
    id: 'finance-site',
    category: 'sites',
    tag: 'Landing page · Produto',
    name: 'Site do Finance',
    description: 'Landing page do aplicativo Finance, com recursos, planos, segurança e dúvidas frequentes, levando o visitante direto para baixar o app.',
    image: asset('Projetos/FinanceSite.jpg'),
    alt: 'Página inicial do site do aplicativo Finance',
    links: [{ label: 'Ver o site', href: 'https://soufinance.com.br' }],
  },
  {
    id: 'finance-app',
    category: 'sistemas',
    tag: 'Aplicativo · Finanças',
    name: 'App Finance',
    description: 'Aplicativo de controle financeiro pessoal para Android e Windows, com entradas, despesas e relatórios fáceis de entender.',
    image: asset('Projetos/AppFinancas.jpg'),
    alt: 'App Finance em três celulares, no tema escuro: contas e cartões, saldo do mês e investimentos',
    links: [
      { label: 'Assistir à demonstração', href: 'https://youtu.be/m88eqnyhNPg' },
    ],
  },
  {
    id: 'rotina',
    category: 'sistemas',
    tag: 'Aplicativo · Produtividade',
    name: 'Rotina Pessoal',
    description: 'Aplicação para organizar hábitos, atividades e prioridades do dia a dia, com envio da rotina pelo WhatsApp.',
    image: asset('Projetos/RotinaPessoal.jpg'),
    alt: 'Tela do aplicativo Rotina Pessoal',
    links: [{ label: 'Código', href: 'https://github.com/patrickvca/app-RotinaPessoal' }],
  },
  {
    id: 'automacao',
    category: 'automacoes',
    tag: 'Automação · Atendimento',
    name: 'Automação de atendimentos',
    description: 'Captura os dados de atendimentos em um sistema web e preenche sozinha um formulário em outro portal, acabando com a digitação repetida.',
    image: asset('Projetos/Automacao.jpg'),
    alt: 'Tela da automação de atendimentos',
    links: [{ label: 'Código', href: 'https://github.com/patrickvca/AutomacaoEstagio' }],
  },
];

export const contact = {
  heading: 'Vamos conversar sobre o seu projeto?',
  text: 'Me conte em poucas palavras o que você precisa. Respondo pelo WhatsApp com os próximos passos e um orçamento sem compromisso.',
  linkedin: 'https://www.linkedin.com/in/patrick-oliveirag/',
  github: 'https://github.com/patrickvca',
  email: 'mailto:paatrickolv19@gmail.com',
  whatsapp: whatsappLink(),
};

export const images = {
  portrait: asset('images/caricatura.webp'),
  logo: asset('logo-po.png'),
};
