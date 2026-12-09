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
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Contato', href: '#contato' },
];

// Frase de apresentação: cada área leva ao projeto de exemplo correspondente.
export const intro = {
  before: 'Crio',
  links: [
    { label: 'sites', href: '#projeto-psicologa' },
    { label: 'lojas virtuais', href: '#projeto-ellize' },
    { label: 'sistemas', href: '#projeto-finance' },
    { label: 'automações', href: '#projeto-chatbot' },
  ],
  after: 'para deixar o seu negócio mais prático.',
};

export const location = 'Vitória da Conquista (BA) · Atendimento em todo o Brasil';

export const about = {
  subtitle: 'Tecnologia que resolve problemas reais',
  paragraphs: [
    'Sou Patrick Oliveira, desenvolvedor de software em Vitória da Conquista, na Bahia. Ajudo empresas e profissionais a resolver problemas do dia a dia com tecnologia: sites que trazem clientes, lojas virtuais que vendem todos os dias, sistemas que organizam a rotina e automações que poupam tempo.',
    'Atendo todo o Brasil de forma online, com conversa direta pelo WhatsApp e explicações sem termos técnicos. Você me conta o que precisa e eu cuido da parte difícil.',
  ],
};

export type Service = {
  icon: 'site' | 'store' | 'system' | 'bot';
  name: string;
  description: string;
  subject: string;
  // id do projeto mostrado em Ver exemplos
  example: string;
};

export const services: Service[] = [
  {
    icon: 'site',
    name: 'Sites e landing pages',
    description: 'Site profissional para apresentar o seu trabalho, aparecer no Google e levar clientes direto para o seu WhatsApp.',
    subject: 'um site',
    example: 'psicologa',
  },
  {
    icon: 'store',
    name: 'Lojas virtuais',
    description: 'Loja online com catálogo, carrinho, cálculo de frete e pagamento por Pix, cartão ou boleto, pronta para vender todos os dias.',
    subject: 'uma loja virtual',
    example: 'ellize',
  },
  {
    icon: 'system',
    name: 'Sistemas e aplicativos',
    description: 'Sistemas e aplicativos para Android e Windows que organizam clientes, vendas, estoque ou finanças em um só lugar.',
    subject: 'um sistema ou aplicativo',
    example: 'finance',
  },
  {
    icon: 'bot',
    name: 'Chatbots e automações',
    description: 'Atendimento automático no WhatsApp e automação de tarefas repetitivas, para você ganhar tempo e não perder clientes.',
    subject: 'um chatbot ou automação',
    example: 'chatbot',
  },
];

export const benefits = [
  { name: 'Ajudo a solucionar problemas', description: 'Entendo o que atrapalha a sua rotina e proponho a solução certa, sem complicação.' },
  { name: 'Torno seu dia a dia mais prático', description: 'Tarefas repetitivas passam a ser feitas sozinhas, e você ganha tempo para o que importa.' },
  { name: 'Coloco seu negócio na internet', description: 'Um site ou loja bonita, rápida e fácil de encontrar, que funciona bem no celular.' },
  { name: 'Atendo seus clientes a qualquer hora', description: 'Um chatbot no WhatsApp responde dúvidas e recebe pedidos mesmo quando você não está disponível.' },
  { name: 'Organizo suas informações', description: 'Clientes, vendas, estoque e finanças reunidos em um só lugar, fáceis de consultar.' },
  { name: 'Falo a sua língua', description: 'Explico tudo de forma simples e mantenho você informado em cada etapa.' },
];

export const steps = [
  { name: 'Conversa', description: 'Você me conta pelo WhatsApp o que precisa e qual problema quer resolver.' },
  { name: 'Orçamento', description: 'Envio uma proposta clara, com o que será feito e o prazo, sem compromisso.' },
  { name: 'Desenvolvimento', description: 'Construo a solução e mostro o andamento para você acompanhar e opinar.' },
  { name: 'Entrega e suporte', description: 'Coloco tudo no ar, explico como usar e continuo disponível para ajustes.' },
];

export type Project = {
  id: string;
  tag: string;
  name: string;
  description: string;
  image: string;
  alt: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: 'chatbot',
    tag: 'Chatbot',
    name: 'Chatbot para WhatsApp',
    description: 'Atendimento automático no WhatsApp que responde clientes e organiza os contatos, podendo ser usado por qualquer pessoa ou empresa.',
    image: asset('Projetos/ChatBot.jpg'),
    alt: 'Prévia visual do chatbot para WhatsApp',
    links: [{ label: 'Ver projeto no YouTube', href: 'https://youtu.be/wBjbv9S2FhU' }],
  },
  {
    id: 'finance',
    tag: 'Aplicativo',
    name: 'App Finanças',
    description:
      'Aplicativo para controle financeiro pessoal no Android (em breve na Play Store) e no Windows, com organização de dados e leitura clara de entradas e despesas.',
    image: asset('Projetos/AppFinancas.jpg'),
    alt: 'Tela de login do aplicativo Finance',
    links: [
      { label: 'Ver projeto no YouTube', href: 'https://youtu.be/Bfk0SqZ5htw' },
      { label: 'Ver no GitHub', href: 'https://github.com/patrickvca/app-PlanejamentoFinanceiro' },
    ],
  },
  {
    id: 'crm',
    tag: 'Sistema',
    name: 'CRM',
    description:
      'CRM para equipes de vendas, com funil de negócios, contatos e empresas, agenda de atividades, catálogo de produtos, relatórios com previsão de receita, metas da equipe e conversas abertas direto no WhatsApp Web.',
    image: asset('Projetos/CRM.jpg'),
    alt: 'Painel de vendas do CRM',
    links: [{ label: 'Ver projeto no YouTube', href: 'https://youtu.be/qnz6DbZeXzc' }],
  },
  {
    id: 'psicologa',
    tag: 'Site',
    name: 'Site para psicóloga',
    description: 'Site profissional para psicóloga, com apresentação, dúvidas frequentes e agendamento direto pelo WhatsApp, preparado para ser encontrado no Google.',
    image: asset('Projetos/SitePsicologia.jpg'),
    alt: 'Previa visual do projeto Site Psicologia',
    links: [
      { label: 'Ir ao site', href: 'https://psithaisecristinne.com.br' },
      { label: 'Ver no GitHub', href: 'https://github.com/patrickvca/SitePsicologia' },
    ],
  },
  {
    id: 'finance-site',
    tag: 'Landing page',
    name: 'Landing page do Finance',
    description:
      'Landing page do aplicativo Finance, que apresenta os recursos, os planos, a segurança e as dúvidas frequentes e leva o visitante direto para baixar o app.',
    image: asset('Projetos/FinanceSite.jpg'),
    alt: 'Página inicial do site do aplicativo Finance',
    links: [{ label: 'Ir ao site', href: 'https://soufinance.com.br' }],
  },
  {
    id: 'ellize',
    tag: 'Loja virtual',
    name: 'Ellize Collection',
    description:
      'Loja virtual de moda com catálogo, carrinho, frete calculado pelo CEP, pagamento por Pix, cartão e boleto e um painel para a loja controlar estoque, pedidos e relatórios.',
    image: asset('Projetos/EllizeCollection.jpg'),
    alt: 'Prévia visual do e-commerce Ellize Collection',
    links: [
      { label: 'Ir ao site', href: 'https://ellizecollection.com.br' },
      { label: 'Ver no GitHub', href: 'https://github.com/patrickvca/ellize-collection' },
    ],
  },
  {
    id: 'rotina',
    tag: 'Produtividade',
    name: 'Rotina Pessoal',
    description: 'Aplicação para organizar hábitos, atividades e prioridades do dia a dia, com envio da rotina pelo WhatsApp.',
    image: asset('Projetos/RotinaPessoal.jpg'),
    alt: 'Previa visual do projeto Rotina Pessoal',
    links: [{ label: 'Ver no GitHub', href: 'https://github.com/patrickvca/app-RotinaPessoal' }],
  },
  {
    id: 'automacao',
    tag: 'Automação',
    name: 'Automação de atendimentos',
    description: 'Automação que captura dados de atendimentos em um sistema web e preenche sozinha um formulário em outro portal, acabando com a digitação repetida.',
    image: asset('Projetos/Automacao.jpg'),
    alt: 'Prévia visual da automação de atendimentos',
    links: [{ label: 'Ver no GitHub', href: 'https://github.com/patrickvca/AutomacaoEstagio' }],
  },
];

export const certificateFilters = [
  { id: 'todos', label: 'Todos' },
  { id: 'programacao', label: 'Programação' },
  { id: 'dados', label: 'Dados' },
  { id: 'redes', label: 'Redes' },
  { id: 'idiomas', label: 'Idiomas' },
];

export const certificates = [
  { name: 'Python', category: 'programacao', image: asset('Certificados/CertificadoPython.jpg'), alt: 'Certificado de Python' },
  { name: 'Machine Learning', category: 'dados', image: asset('Certificados/CertificadoMachineLearning.jpg'), alt: 'Certificado de Machine Learning' },
  { name: 'Inglês avançado', category: 'idiomas', image: asset('Certificados/CertificadoIngles.jpg'), alt: 'Certificado de Inglês' },
  { name: 'C/C++', category: 'programacao', image: asset('Certificados/CertificadoC.jpg'), alt: 'Certificado de C' },
  { name: 'Chatbot', category: 'programacao', image: asset('Certificados/ChatBot.jpg'), alt: 'Certificado de Chatbot' },
  { name: 'Banco de dados', category: 'dados', image: asset('Certificados/CertificadoBD.jpg'), alt: 'Certificado de banco de dados' },
  { name: 'Redes de computadores', category: 'redes', image: asset('Certificados/CertificadoRedes.jpg'), alt: 'Certificado de redes de computadores' },
];

export const certificatesPage = asset('certificados.html');
export const homePage = asset('');

export const contact = {
  heading: 'Vamos tirar sua ideia do papel?',
  text: 'Conte o que você precisa e receba um orçamento sem compromisso pelo WhatsApp.',
  linkedin: 'https://www.linkedin.com/in/patrick-oliveirag/',
  github: 'https://github.com/patrickvca',
  email: 'mailto:paatrickolv19@gmail.com',
};

export const images = {
  portrait: asset('images/caricatura.webp'),
  logo: asset('logo-po.png'),
  objects: {
    code: asset('images/objeto-codigo.webp'),
    terminal: asset('images/objeto-terminal.webp'),
    database: asset('images/objeto-banco.webp'),
    robot: asset('images/objeto-robo.svg'),
  },
};
