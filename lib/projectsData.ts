export interface Project {
  id: number;
  title: string;
  role: string;
  image: string;
  images?: string[]; // Multiple images for gallery
  /** Gallery made of 16:10 screens: shown whole instead of cropped to a fixed height. */
  screenGallery?: boolean;
  link?: string;
  size: 'small' | 'medium' | 'large' | 'xlarge';
  problem: string;
  solution: string;
  results?: string;
  isDemo?: boolean;
  tags?: string[];
}

/** Projects shown before the "Show all" button. */
export const FEATURED_COUNT = 9;

/** The Amazon card is its own component; it goes right after this project. */
export const AMAZON_AFTER_ID = 16;

// Order matters: on desktop the grid has 3 columns (small = 1, medium = 2) and
// every row has to add up to 3. The Amazon card takes 2.
export const projects: Project[] = [
  {
    id: 7,
    title: 'PayPal EMEA – UI Standardization & Localization',
    role: 'UI/UX Designer & Localization Specialist',
    image: '/images/paypal-project.webp',
    images: [
      '/images/paypal-project-1.webp',
      '/images/paypal-project-2.webp',
      '/images/paypal-project-3.webp',
      '/images/paypal-project-4-w.webp',
    ],
    link: '#',
    size: 'medium',
    tags: ['Figma', 'Design Systems', 'Localization', 'Multi-region'],
    problem:
      'PayPal required a unified user experience across its global markets while respecting unique regional requirements. The main challenge was to standardize the visual interface for the EMEA region (UK, France, Spain) without breaking the Global Design System, while simultaneously adapting content for local currencies, regional products (e.g., "Pay in 3" in UK vs. "Paiement en 4X" in France), and legal compliance such as FCA mandates in the UK.',
    solution:
      'I led UI adaptation using Figma, leveraging Master Components to maintain brand integrity across all localized pages. Ensured typography, color palettes (PayPal Blue & Gold), and iconography remained consistent with global guidelines. Using Auto Layout, I managed text expansion challenges across languages to prevent layout breakage. Collaborated closely with engineering teams to ensure pixel-perfect implementation.',
    results:
      'Successfully launched fully localized landing pages maintaining 100% visual consistency with the US global brand while meeting all local legal and commercial requirements across UK, France, Spain, and Mexico.',
  },
  {
    id: 19,
    title: 'VonoaWeb – Design System in Figma and Code',
    role: 'Product Designer & Design Systems',
    image: '/images/design-system/ds-01-home.webp',
    images: [
      '/images/design-system/ds-02-foundations.webp',
      '/images/design-system/ds-03-controls.webp',
      '/images/design-system/ds-04-molecules.webp',
      '/images/design-system/ds-05-quote.webp',
      '/images/design-system/ds-01-home.webp',
      '/images/design-system/ds-06-alt-home.webp',
      '/images/design-system/ds-07-alt-controls.webp',
      '/images/design-system/ds-08-alt-work.webp',
    ],
    screenGallery: true,
    link: '#',
    size: 'small',
    tags: ['Design Systems', 'Figma', 'Atomic Design', 'Accessibility', 'HTML/CSS'],
    problem:
      'My studio site grew one section at a time. An audit found seven nearly identical dark blues doing the same job, labels set at 9 to 11 px, form borders too faint to see and sliders that showed no focus when used from a keyboard. Each new page meant deciding the same things again.',
    solution:
      'I organized the site with atomic design: tokens, atoms, molecules, organisms, templates and pages. Components are built from named values, so changing a color in one place changes every piece that uses it. In Figma, a button is a single component with 45 variants (type, size and state), including keyboard focus, loading and disabled. The same pieces exist in HTML and CSS under matching names, and each has a note on when to use it and what to avoid. I then designed an alternative look for the same product, with its own type, color and layout, and kept both side by side in one Figma file.',
    results:
      'The original has 44 documented components and the alternative has 53. The audit also led to five readability and keyboard fixes that are already live on vonoaweb.com. The alternative is a design proposal and has not replaced the current site.',
  },
  {
    id: 21,
    title: 'Cuota Clara – Accounts for Gated Communities',
    role: 'Product Designer & Developer · VonoaWeb product',
    image: '/images/cuota-clara/cover.webp',
    images: [
      '/images/cuota-clara/01-overview.webp',
      '/images/cuota-clara/02-overdue.webp',
      '/images/cuota-clara/03-signed-receipts.webp',
      '/images/cuota-clara/04-folios.webp',
      '/images/cuota-clara/05-messages.webp',
      '/images/cuota-clara/06-phone.webp',
    ],
    screenGallery: true,
    link: 'https://vonoaweb.github.io/cuota-clara/',
    size: 'small',
    tags: ['Product Design', 'UX Research', 'Desktop App', 'Accounting'],
    problem:
      'In a gated community, a neighbor or a small office collects a monthly fee from every house and has to answer for each peso. The person doing it is rarely an accountant. The questions are always the same: who has not paid, where did the money go, and how do we know nobody altered a receipt.',
    solution:
      'I worked from recorded meetings with the people who run the community, and turned their questions into the structure of the product. The home screen starts with six tasks in plain words, like "register a payment" or "tell those who owe". Overdue houses are listed from the oldest debt, each with its message already written. Trust is handled in the interface: every receipt gets a consecutive number nobody can choose, nothing is deleted, and a canceled document stays visible with its reason. When cash is handed over, for example to the gardener, the receipt is signed with a finger on the screen.',
    results:
      'The desktop edition was delivered to a community of 105 homes, and its administrators’ feedback drives each release. The public demo uses a made-up community of 120 homes, so no resident’s data is shown.',
  },
  {
    id: 20,
    title: 'Contraste – Jewelry Store System, Priced by Weight',
    role: 'Product Designer & Developer · VonoaWeb product',
    image: '/images/contraste/cover.webp',
    images: [
      '/images/contraste/01-today.webp',
      '/images/contraste/04-sale.webp',
      '/images/contraste/03-metal-price.webp',
      '/images/contraste/02-pieces.webp',
      '/images/contraste/05-labels.webp',
      '/images/contraste/06-workshop.webp',
      '/images/contraste/07-legal.webp',
      '/images/contraste/08-phone.webp',
    ],
    screenGallery: true,
    link: 'https://joyeria.vonoaweb.com/',
    size: 'medium',
    tags: ['Product Design', 'Dashboard', 'Inventory', 'Mobile'],
    problem:
      'A jewelry store does not sell units, it sells grams. The price of gold moves, so a printed price tag goes out of date. Pieces leave on consignment, metal goes out to artisans and comes back lighter, and large sales trigger legal notices. Common inventory software counts pieces and leaves all of that to a notebook.',
    solution:
      'I designed the system around the number that moves everything: the price of a gram of fine gold. The owner types it once, sees how much the whole store goes up or down, and only then applies it. That decision shaped the rest. Labels carry the piece number, karat and weight, but no price. Selling, layaway, consignment and quotes share one screen, because at the counter they are the same gesture. The workshop screen compares the metal that left with the metal that came back and flags any loss above the agreed limit. The home screen opens with what needs attention today, such as an overdue consignment or a late repair, before any chart. On a phone, selling sits in the middle of the bottom bar.',
    results:
      'A working product you can open and try, with a guided tour, on desktop and mobile. It covers pieces, stock counts, labels, purchases, sales, layaway, consignment, workshop, cash close and reports. Pieces, customers and sales are sample data: it has not been rolled out in a store yet, and cloud accounts are the next step.',
  },
  {
    id: 2,
    title: 'Urrea Online – E-commerce for 10,000+ SKUs',
    role: 'Digital Platforms Administrator & UX Designer',
    image: '/images/urrea-online-cover.webp',
    images: [
      '/images/urr_1.webp',
      '/images/urr_2.webp',
      '/images/urr_5.webp',
      '/images/urr_6.webp',
      '/images/urr_6.png',
    ],
    link: '#',
    size: 'medium',
    isDemo: false,
    tags: ['WooCommerce', 'E-commerce', 'UX Design', 'WordPress'],
    problem:
      'Grupo Urrea needed a unified e-commerce platform to manage 10,000+ SKUs across three tool brands (Urrea, Surtek, Lock). The existing platform had a low conversion rate (1.2%), users struggled to find products, and the design was outdated and not responsive — creating friction on mobile and slowing down bulk ordering for distributors.',
    solution:
      'Redesigned the complete e-commerce experience with a mobile-first approach on WooCommerce. Implemented advanced filtering and smart search across 10K+ products, tiered pricing for distributors, bulk ordering capabilities, and an internal operations dashboard. Optimized visual hierarchy and calls-to-action to better guide purchase decisions.',
    results:
      'Conversion rate increased from 1.2% to 3.8%. Time on site +45%, bounce rate -30%. Mobile sales increased by 120%. Order processing time reduced by 60%.',
  },
  {
    id: 1,
    title: 'Insurance Transformation – Legacy to Modern UX Redesign',
    role: 'UX/UI Designer & Product Designer',
    image: '/images/seguros_header.jpg',
    images: [
      '/images/Seguros_wireframe_v1.webp',
      '/images/Seguros_wireframe_v3.webp',
      '/images/Seguros_wireframe_v4.webp',
      '/images/seguros_after.webp',
    ],
    link: '#',
    size: 'small',
    tags: ['UX Research', 'Wireframing', 'Figma', 'Responsive Design'],
    problem:
      'The legacy insurance website (K&K) suffered from outdated design, poor user experience, and low conversion rates. Users struggled with complex forms, unclear navigation, and a lack of transparency in policy information. The platform failed to meet modern user expectations and was losing potential customers to competitors.',
    solution:
      'I conducted comprehensive UX research including user interviews, persona development, and competitive analysis. Redesigned the entire platform with a modern, user-centered approach focusing on clarity, transparency, and ease of use. Implemented simplified forms, clear policy information, and improved mobile responsiveness. Created a visual comparison system to showcase the transformation.',
    results:
      'Dramatic improvement in user experience with increased engagement, higher conversion rates, and positive user feedback. Successfully modernized the platform while maintaining trust and credibility.',
  },
  {
    id: 16,
    title: 'LuBlend – Gourmet Drink Mixes E-commerce',
    role: 'Web Designer & E-commerce Developer · VonoaWeb',
    image: '/images/sites/lublend.webp',
    images: [
      '/images/sites/lublend-tienda.webp',
      '/images/sites/lublend-product.webp',
      '/images/sites/lublend-recetas.webp',
    ],
    link: 'https://lublend.com/',
    size: 'small',
    tags: ['WooCommerce', 'E-commerce', 'Branding', 'WordPress'],
    problem:
      'LuBlend sells powdered gourmet drink mixes — matcha, chai, taro, cacao, cappuccino — but the brand is about the ritual of taking a moment for yourself, not about powder. A generic storefront would have sold the commodity and lost the reason customers come back. They also needed to sell direct, without a marketplace taking a cut of every order.',
    solution:
      'Built a WooCommerce storefront where product photography leads and the brand voice carries the page. Every mix ships in two formats — 1.3 kg tubs and boxes of twelve single-serve sachets — with the yield stated up front ("makes up to 52 drinks") so price reads as cost per cup instead of sticker price. A recipes section gives buyers a reason to return, and live chat plus WhatsApp catch pre-purchase questions before they become abandoned carts.',
    results:
      'A complete owned sales channel with no intermediaries: catalogue, cart, checkout, customer accounts and a recipe library feeding repeat purchase, with the free-shipping threshold surfaced site-wide to lift average order value.',
  },
  {
    id: 18,
    title: 'Kampo – WhatsApp-Native Ordering & Payments',
    role: 'Product Designer & Full-stack Developer · VonoaWeb',
    image: '/images/sites/kampo.webp',
    images: [
      '/images/sites/kampo-hero.webp',
      '/images/sites/kampo-flujo.webp',
      '/images/sites/kampo-cotizar.webp',
    ],
    link: 'https://verduleriapp.vercel.app/',
    size: 'medium',
    tags: ['Mobile', 'Conversational UI', 'Payments', 'Product Design'],
    problem:
      'A produce supplier delivering into gated communities in Guadalajara was running the whole business by hand in WhatsApp. Customers are phone-only and already live in that thread, so shipping an app they had to install was the fastest way to lose them — but the owner was rebuilding the same weekly delivery route out of scattered chats, could not tell which baskets were actually paid, and was preparing produce for orders that never got paid for. Producers had no way to change a price without going through him.',
    solution:
      'I designed the product so the customer interface is WhatsApp itself — no install, no account, no password. A conversational assistant takes the order in plain Spanish, and the native WhatsApp catalogue hands its cart into the same flow, so browsing and chatting are one path instead of two. Three decisions shaped it. First, the delivery date is computed by the system and never by the assistant — Thursday 9–13, cutoff Wednesday 7pm — because a hallucinated date reads to a customer as a broken promise. Second, nothing is prepared until it is paid: the owner is notified only on payment, and an unpaid basket gets exactly one checkout reminder, 45 minutes later, once. Third, producers change prices by writing a sentence — "cambia el precio de la piña a 18 pesos kilo" — and the system reads the change back for a yes/no confirmation before it touches the catalogue. The owner runs the operation from that same thread with pedidos, ruta and pagos, while the web panel groups orders by tower with stable colour chips, a next-delivery banner and a QR per order for the doorstep.',
    results:
      'Live across 17 towers in Puerta de Hierro / Andares on a single weekly route, with the paid-versus-unpaid state machine driving what gets prepared, what gets reminded and what counts as revenue — the PDF sales report counts only collected sales and keeps unpaid baskets in a separate section so income is never overstated. Stripe Checkout is wired end to end and runs in demo mode until the client completes its account. Because the assistant is a public endpoint, the order flow sanitises input, caps what a quote can contain and verifies the webhook signature.',
  },
  {
    id: 15,
    title: 'KROL Edificación Estructural – Construction Firm Site',
    role: 'Web Designer & Front-end Developer · VonoaWeb',
    image: '/images/sites/krol.webp',
    images: [
      '/images/sites/krol-home2.webp',
      '/images/sites/krol-servicios.webp',
      '/images/sites/krol-proyectos.webp',
      '/images/sites/krol-nosotros.webp',
    ],
    link: 'https://vonoaweb.github.io/krol-web/',
    size: 'small',
    tags: ['Web Design', 'GSAP', 'Brand System', 'Front-end'],
    problem:
      'KROL is a Jalisco structural construction firm — foundations, concrete structures, retaining walls, industrial floors — with 13 years of work and coverage across 21 states, and no digital presence at all. Prospective industrial and commercial clients had no way to judge the scale or quality of the work before picking up the phone, so the firm kept losing ground to contractors with a weaker track record but a stronger online image.',
    solution:
      'Designed and built a six-page site in hand-written HTML, CSS and JavaScript with GSAP scroll animation — no CMS and no page builder, so it loads fast and costs nothing to host. Set a dark industrial art direction (orange on near-black) agreed with the client, structured the offer around the eight core specialities, and let the executed projects carry the credibility argument. Quote requests run through a serverless edge function that fans a single submission out to several inboxes.',
    results:
      'Live six-page site presenting 13 years of track record, 21 states of coverage and 100+ executed projects as one narrative, with a working quote pipeline that reaches both the client and the studio. Delivered alongside a brand book for the company.',
  },
  {
    id: 10,
    title: 'Fortius – Corporate Website & Brand Presence',
    role: 'Web Designer & Developer',
    image: '/images/fortius.jpg',
    images: [
      '/images/fortius.jpg',
    ],
    link: 'https://www.fortius.com.mx/',
    size: 'small',
    tags: ['WordPress', 'Web Design', 'Responsive', 'Corporate'],
    problem:
      'Fortius, a financial and investment company, needed a professional digital presence to establish credibility and attract high-value clients. Their existing website was outdated and did not reflect the company\'s positioning in the market.',
    solution:
      'Designed and developed a clean, modern corporate website on WordPress that communicates trust and professionalism. Created a responsive layout with clear value propositions, service breakdowns, and streamlined contact flows. Focused on a premium aesthetic with careful typography and whitespace.',
    results:
      'Delivered a polished, responsive website that strengthened Fortius\' digital brand presence and improved client acquisition through a professional online experience.',
  },
  {
    id: 8,
    title: 'Vytal – Healthcare E-commerce & Prescription Dashboard',
    role: 'Product Designer / UI Designer',
    image: '/images/header_vytal_healthcare.jpg',
    images: [
      '/images/XL - Ecom - Consumer - Orders – 1-w.webp',
      '/images/XL - Ecom - Consumer - Orders – 4.webp',
      '/images/XL - Ecom - Consumer - Orders – 5.webp',
      '/images/XL - Ecom - Consumer - Orders – 6.webp',
      '/images/XL - Ecom - Consumer - Orders – 7.webp',
      '/images/XL - Ecom - Consumer - Orders – 8.webp',
      '/images/XL - Ecom - Consumer - Orders.webp',
    ],
    link: '#',
    size: 'medium',
    tags: ['Product Design', 'Figma', 'Healthcare', 'Dashboard'],
    problem:
      'Healthcare interfaces are often cluttered and confusing, especially when dealing with insurance copays versus cash payments. Patients struggled with managing prescriptions, understanding payment structures, and tracking medication deliveries — leading to anxiety and confusion in an already stressful context.',
    solution:
      'Designed a healthcare delivery platform that transformed prescription management into a seamless, modern e-commerce experience. Created smart order tracking with visual timelines, flexible payment flows distinguishing "Insurance Copay" from "Cash Payments," simplified Rx refill features, and a calming visual language with friendly illustrations. Tools: Figma, Adobe Suite.',
    results:
      'Successfully transformed prescription management from a stressful experience into an intuitive, modern journey. Users gained clear visibility into order status and payment breakdowns, improving trust in the healthcare delivery process.',
  },
  {
    id: 9,
    title: 'Grupo Urrea – Operations & Client Dashboards',
    role: 'Digital Platforms Administrator',
    image: '/images/proyecto_cliente.webp',
    images: [
      '/images/dashboard_cliente_2.webp',
      '/images/dashboard_op.webp',
      '/images/dashboard_operaciones_.webp',
      '/images/tablet.webp',
    ],
    link: '#',
    size: 'medium',
    isDemo: false,
    tags: ['Dashboard', 'Data Visualization', 'UX Design', 'Real-time'],
    problem:
      'At Grupo Urrea, operations relied on isolated views and manual reports, causing delays in decision-making and limited visibility into the real status of clients, orders, and day-to-day operations. Report generation was entirely manual, consuming hours every week.',
    solution:
      'Designed and administered a real-time operations management system with consolidated operational and client dashboards, prioritizing critical KPIs, automated alerts, and clear workflows. Built a client portal for self-service tracking and automated reporting that replaced the manual report process.',
    results:
      'Digitized operations end to end, accelerated decision-making, and eliminated manual report hours each week. Cross-team coordination improved with a single unified view of operational status.',
  },
  {
    id: 11,
    title: 'Eres Mi Tipo – Blood Donation App',
    role: 'UX/UI Designer & Co-creator',
    image: '/images/eresmitipo2.jpg',
    images: [
      '/images/eresmitipo1.jpg',
      '/images/eresmitipo2.jpg',
    ],
    link: '#',
    size: 'small',
    tags: ['Mobile App', 'Social Impact', 'UX Research', 'Award Winner'],
    problem:
      'Mexico faces a critical blood donation shortage — fewer than 3% of donations are voluntary. There was no accessible platform connecting willing donors with blood banks in real time, making it difficult for people to find nearby donation centers or understand eligibility requirements.',
    solution:
      'Co-created "Eres Mi Tipo," a mobile app that connects blood donors with nearby blood banks in Guadalajara. Designed the complete UX/UI including donor profiles, real-time blood bank locations, donation scheduling, and educational content about blood donation. The app was developed at ITESO\'s Mobile Lab in partnership with Microsoft.',
    results:
      'Won the COECYTJAL 2015 award for innovation. Featured in ITESO news, Tec Review, and CONACYT Press. The app raised awareness and facilitated voluntary blood donations across the Guadalajara metropolitan area.',
  },
  {
    id: 12,
    title: 'Medical Practice – Doctor Website',
    role: 'Web Designer & Developer',
    image: '/images/dr_pagina.png',
    images: [
      '/images/dr_pagina.png',
    ],
    link: 'https://cirugiagdl.mx/',
    size: 'small',
    tags: ['WordPress', 'Healthcare', 'SEO', 'Responsive'],
    problem:
      'A medical professional in Guadalajara needed a trustworthy online presence to attract patients and provide clear information about surgical services, qualifications, and appointment booking.',
    solution:
      'Designed and built a professional medical website on WordPress with a focus on trust signals — clean design, clear credentials display, service descriptions, patient testimonials, and an easy appointment booking flow. Optimized for local SEO to increase visibility in Guadalajara search results.',
    results:
      'The website established a strong digital presence for the medical practice, driving new patient inquiries through organic search and a clear, professional online experience.',
  },
  {
    id: 3,
    title: 'Derevo – Web & Mobile UX for Multiple Clients',
    role: 'UX/UI Designer',
    image: '/images/1.jpg',
    images: [
      '/images/1.jpg',
      '/images/pantalla_2.webp',
      '/images/11.jpg',
      '/images/tuul_m1-w.webp',
    ],
    link: '#',
    size: 'medium',
    tags: ['UX Research', 'Wireframing', 'Mobile Design', 'Prototyping'],
    problem:
      'As a UX/UI Designer at Derevo, I worked across a rotating portfolio of client products — content and quiz platforms (DRed), web apps (Tuul), and mobile experiences — each with different audiences, goals, and technical constraints. The challenge was delivering consistent, research-backed design quickly across very different products.',
    solution:
      'Owned the end-to-end UX/UI process for multiple clients: ran user research, mapped flows, produced detailed wireframes, and built high-fidelity, interactive prototypes for both web and mobile. Established reusable patterns and component thinking so each new product could move from concept to handoff faster.',
    results:
      'Shipped web and mobile interfaces for several clients over a two-year span, with prototypes that streamlined developer handoff and design decisions grounded in user research.',
  },
  {
    id: 14,
    title: 'DEV Consultores – Enterprise Dashboards & Web Apps',
    role: 'UX/UI Designer',
    image: '/images/15.webp',
    images: [
      '/images/afo_2.webp',
      '/images/clo_1.webp',
      '/images/clo_2.webp',
      '/images/om31.webp',
    ],
    link: '#',
    size: 'small',
    tags: ['Enterprise', 'Dashboard', 'Figma', 'Web Apps'],
    problem:
      'DEV Consultores needed consistent, user-friendly interfaces for their enterprise consulting clients — including data dashboards, internal tools, and client-facing web applications with complex data requirements.',
    solution:
      'Designed intuitive enterprise dashboards and web applications focused on data clarity and ease of use. Created consistent UI component libraries, defined interaction patterns for complex data tables, and ensured responsive layouts for both desktop and tablet use cases.',
    results:
      'Delivered a suite of enterprise tools that improved client satisfaction and reduced support requests through clearer, more intuitive interfaces.',
  },
  {
    id: 17,
    title: 'Azul de Metileno México – Pharma-Grade E-commerce',
    role: 'Web Designer & E-commerce Developer · VonoaWeb',
    image: '/images/sites/azuldemetileno.webp',
    images: [
      '/images/sites/azul-shop.webp',
      '/images/sites/azul-dosis.webp',
      '/images/sites/azul-clinicas.webp',
    ],
    link: 'https://azuldemetileno.com.mx/',
    size: 'small',
    tags: ['WooCommerce', 'Content Design', 'E-commerce', 'SEO'],
    problem:
      'Selling a pharmaceutical-grade compound online is a trust problem before it is a commerce problem. Buyers arrive unsure what methylene blue is, what purity they are actually getting and how to dose it — and the category is crowded with sellers who answer none of that. The store had to move six different presentations while carrying enough documented information for a cautious buyer to commit.',
    solution:
      'Designed a WooCommerce store where the editorial layer does the selling. Clinical considerations, dosing guidance, a scientific references list, video explainers and a downloadable quality certificate all sit in the main navigation rather than buried in a blog. Product pages separate the formats — 30 ml drops, 50 ml and 100 ml at 1% concentration, 5 g powder and preparation kits — so buyers choose by use case instead of guessing.',
    results:
      'Six product presentations selling nationwide with the credibility layer built straight into the navigation: purity certificate, dosing, clinical notes and references are all one click from the storefront.',
  },
  {
    id: 4,
    title: 'Gusanito – Greeting Card Platform Redesign',
    role: 'UX/UI Designer',
    image: '/images/10.jpg',
    images: [
      '/images/10.jpg',
      '/images/4.webp',
    ],
    link: '#',
    size: 'small',
    tags: ['UX Design', 'Web', 'Mobile', 'Responsive'],
    problem:
      'Gusanito, one of Latin America\'s most popular greeting-card and entertainment platforms, had a dated, cluttered interface. With thousands of cards, characters, games, and seasonal content, users struggled to browse, find, and send cards — especially on mobile.',
    solution:
      'Redesigned the user experience across desktop and mobile, simplifying navigation around categories, characters, and seasonal events. Reworked the card-browsing and sending flows, cleaned up the visual hierarchy, and ensured the playful brand stayed front and center while making content far easier to discover.',
    results:
      'Delivered a clearer, more modern experience for a high-traffic consumer platform, improving content discovery and the card-sending flow on both desktop and mobile.',
  },
];
