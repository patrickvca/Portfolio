import { FooterWordmark } from '@/components/ui/prestige-footer-wordmark';
import type { FooterGroup, SocialLink } from '@/components/ui/prestige-footer-wordmark';
import { contact, images, navLinks, services, whatsappLink } from '@/data';

const groups: FooterGroup[] = [
  { title: 'Navegação', links: navLinks.map((link) => ({ label: link.label, href: link.href })) },
  {
    title: 'Serviços',
    hideOnMobile: true,
    links: services.map((service) => ({ label: service.name, href: whatsappLink(service.subject), external: true })),
  },
  {
    title: 'Contato',
    links: [
      { label: 'WhatsApp', href: contact.whatsapp, external: true },
      { label: 'E-mail', href: contact.email },
      { label: 'LinkedIn', href: contact.linkedin, external: true },
      { label: 'GitHub', href: contact.github, external: true },
    ],
  },
];

const socials: SocialLink[] = [
  { name: 'WhatsApp', href: contact.whatsapp },
  { name: 'E-mail', href: contact.email },
  { name: 'LinkedIn', href: contact.linkedin },
  { name: 'GitHub', href: contact.github },
];

// Rodapé com a marca patrick.dev em letras grandes, sobre o mesmo fundo da página.
export default function Footer() {
  return (
    <FooterWordmark
      brand="patrick.dev"
      owner="Patrick Oliveira"
      tagline="Desenvolvedor de software em Vitória da Conquista (BA). Sites, lojas virtuais, sistemas e automações para todo o Brasil."
      logo={<img src={images.logo} alt="" width={320} height={248} className="h-7 w-auto" draggable={false} />}
      homeHref="#inicio"
      groups={groups}
      socials={socials}
      timeZone="America/Bahia"
      city="Vitória da Conquista"
      className="relative z-10 border-t-0 bg-transparent"
    />
  );
}
