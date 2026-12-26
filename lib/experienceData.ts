export interface Experience {
  company: string;
  role: string;
  period: string;
  description?: string;
  current?: boolean;
}

export const experienceData: Experience[] = [
  {
    company: 'VonoaWeb',
    role: 'Co-Founder · UX/UI & Web Lead',
    period: 'Jun 2024 – Present',
    description: 'Leading digital strategy and delivering 20+ projects across web design, mobile apps, e-commerce, and custom platforms, plus the studio\'s own software products.',
    current: true,
  },
  {
    company: 'HCLTech',
    role: 'Senior UX Designer · PayPal account',
    period: 'Sep 2023 – May 2024',
    description: 'Kept PayPal\'s visual design consistent across its localized EMEA sites (UK, France, Spain), within the global design system and regional legal requirements.',
  },
  {
    company: 'KenisIT',
    role: 'UI Design Director',
    period: 'Mar 2021 – Sep 2023',
    description: 'Directed UI design for healthcare and medication-access platforms built for US clients, including Vytal Care\'s prescription dashboard.',
  },
  {
    company: 'Grupo Urrea',
    role: 'Digital Platforms Administrator',
    period: 'May 2020 – Dec 2020',
    description: 'Managed e-commerce for 10,000+ SKUs across 3 brands. Built operations dashboard and client portal.',
  },
  {
    company: 'Derevo',
    role: 'UX/UI Designer',
    period: 'Aug 2018 – Apr 2020',
    description: 'Designed web and mobile interfaces for various clients. Led user research and prototyping efforts.',
  },
  {
    company: '121 Corp',
    role: 'Digital Designer · Amazon account',
    period: 'Apr 2018 – Aug 2018',
    description: 'Designed promotional assets for Amazon\'s Magazine category during Prime Day and Black Friday campaigns.',
  },
  {
    company: 'DEV Consultores',
    role: 'UX/UI Designer',
    period: 'Aug 2016 – Feb 2018',
    description: 'Designed dashboards, web applications, and user flows for enterprise consulting projects.',
  },
  {
    company: 'Panther ONE',
    role: 'UX/UI Designer',
    period: 'Aug 2015 – Aug 2016',
    description: 'Owned UX/UI for veterinary clinic software: wireframes, application layouts and iconography.',
  },
  {
    company: 'Mobile Lab ITESO / Microsoft',
    role: 'UX/UI Design Intern',
    period: 'Jan 2015 – Aug 2015',
    description: 'Designed mobile apps in partnership with Microsoft. Won COECYTJAL 2015 award for "Eres Mi Tipo" blood donation app.',
  },
];
