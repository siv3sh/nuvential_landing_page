import {
  Boxes,
  Brain,
  Smartphone,
  Palette,
  Server,
  Rocket,
  Lightbulb,
  PenTool,
  Code2,
  ShieldCheck,
  Sparkles,
  Layers,
  MessageSquare,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
] as const;

export const HERO = {
  badge: 'Product Engineering Studio',
  headline: ['We build the', 'products you', 'imagine.'],
  subheadline:
    'From idea to launch, Nuential designs and engineers AI-powered software products for ambitious businesses.',
  primaryCta: 'Start a Project',
  secondaryCta: 'View Our Work',
  liveLabel: 'Live products we built',
};

export const TECH_MARQUEE = [
  'React',
  'Next.js',
  'Python',
  'FastAPI',
  'MongoDB',
  'Supabase',
  'Azure',
  'LangChain',
  'OpenAI',
] as const;

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
  accent: 'primary' | 'secondary' | 'violet' | 'coral' | 'amber';
  span?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    icon: Boxes,
    title: 'Custom SaaS Development',
    description:
      'Multi-tenant SaaS platforms built for scale, with billing, auth, dashboards and the full product surface.',
    accent: 'primary',
    span: 'lg:col-span-2',
  },
  {
    icon: Brain,
    title: 'AI & LLM Applications',
    description: 'RAG pipelines, autonomous agents, and intelligent automation that make your product smarter.',
    accent: 'secondary',
  },
  {
    icon: Smartphone,
    title: 'Web & Mobile Apps',
    description: 'Responsive web apps and cross-platform mobile experiences with a native-grade feel.',
    accent: 'violet',
  },
  {
    icon: Palette,
    title: 'UI/UX & Motion Design',
    description: 'Interaction design, prototyping and motion that make a product clear and pleasant to use.',
    accent: 'coral',
  },
  {
    icon: Server,
    title: 'Backend & API Engineering',
    description: 'Robust, well-documented APIs and data architectures that won\'t buckle under growth.',
    accent: 'amber',
  },
  {
    icon: Rocket,
    title: 'MVP to Launch Support',
    description: 'From first prototype to production launch, we stay with you through every iteration.',
    accent: 'violet',
    span: 'lg:col-span-2',
  },
];

export type ProjectKind = 'tally' | 'leadscore' | 'store' | 'parcel';

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  kind: ProjectKind;
  name: string;
  category: string;
  headline: string;
  description: string;
  features: string[];
  metrics: ProjectMetric[];
  tags: string[];
  /** Address of the live product. Leave it out while the product is launching soon. */
  domain?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    kind: 'parcel',
    name: 'Parcel Desk',
    category: 'Apartment societies',
    headline: 'Your parcels, at the hour *you choose.*',
    description:
      'Couriers come while you’re out. The desk at your society takes the parcel in, you pick the hour you’re home, and a runner brings it up to your door.',
    features: [
      'A message when your parcel reaches the desk',
      'Pick the hour, or collect it from the desk yourself',
      'Handed over with a door code only the resident sees',
      'One app for residents, the desk, runners and the manager',
    ],
    metrics: [
      { value: '1 hour', label: 'Delivery window you pick' },
      { value: '4-digit', label: 'Code to hand it over' },
      { value: 'UPI', label: 'Links to pay the society' },
    ],
    tags: ['Residents', 'Parcel desk', 'Runners', 'Managers'],
  },
  {
    kind: 'tally',
    name: 'Tally',
    category: 'Personal finance · India',
    headline: 'The UPI/SMS ledger that *doesn’t lie.*',
    description:
      'Your phone already gets “Rs 500 spent…” alerts. Tally forwards those bank SMS to a private link, parses every rupee, and turns them into a Dashboard, Spending and Transactions view. No bank password, ever.',
    features: [
      'Parses SMS from HDFC, ICICI, SBI, Axis, Kotak, Federal & SIB',
      'Auto-categorised spending that remembers your corrections',
      'Monthly debit/credit charts and top merchants',
      'iPhone Shortcuts & Android MacroDroid capture, no net-banking login',
    ],
    metrics: [
      { value: '7', label: 'Indian banks parsed' },
      { value: '0', label: 'Bank passwords needed' },
      { value: '₹299', label: 'Pro plan / month' },
    ],
    tags: ['React 19', 'FastAPI', 'Supabase Postgres', 'Recharts', 'Render'],
    domain: 'tally.nuential.com',
  },
  {
    kind: 'leadscore',
    name: 'LeadScore',
    category: 'Sales AI · Indian SMBs',
    headline: 'Stop guessing who to *call first.*',
    description:
      'Not another CRM. Add the enquiries you already keep in Excel or Google Sheets and get a short daily WhatsApp and call list, ranked by what sold for your business before.',
    features: [
      'Import from Excel, CSV or a Google Sheet, columns auto-matched',
      'Ranked by a model that learns from your own past sales',
      'A plain reason beside each name, so you know why they’re listed',
      'One-tap WhatsApp with the message written, and follow-ups remembered',
    ],
    metrics: [
      { value: '30 days', label: 'Free trial, no card needed' },
      { value: '100', label: 'People included in the trial' },
      { value: '₹499', label: 'Plans from, for 30 days' },
    ],
    tags: ['React', 'TypeScript', 'Hono', 'MongoDB', 'Razorpay'],
    domain: 'leadscore.nuential.com',
  },
  {
    kind: 'store',
    name: 'Nuential Store',
    category: 'D2C e-commerce · Home decor',
    headline: 'A room you *want to stay in.*',
    description:
      'An editorial home-decor storefront for Indian rooms: curated wall art, lighting and decor priced in INR, with pan-India delivery and a Shopify admin simple enough for a solo founder.',
    features: [
      'Shop by room: Wall, Lighting, Decor, Soft & floor',
      'Multi-image galleries, variants and INR pricing from Shopify',
      'Secure checkout with UPI & cards, 7-day easy returns',
      'Pinterest catalog feeds for every category',
    ],
    metrics: [
      { value: '21', label: 'Curated products at launch' },
      { value: 'UPI', label: 'And cards at checkout' },
      { value: '7-day', label: 'Easy returns' },
    ],
    tags: ['Next.js Commerce', 'Shopify Storefront API', 'Tailwind', 'Motion', 'Vercel'],
    domain: 'store.nuential.com',
  },
];

export const LIVE_PROJECTS = PROJECTS.filter(
  (project): project is ProjectItem & { domain: string } => Boolean(project.domain),
);

export interface ProcessStep {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    icon: Lightbulb,
    title: 'Discover',
    description: 'We dig into your goals, users, and constraints to define the right product scope.',
  },
  {
    number: '02',
    icon: PenTool,
    title: 'Design',
    description: 'Wireframes, prototypes, and a design system that makes the product feel real.',
  },
  {
    number: '03',
    icon: Code2,
    title: 'Build',
    description: 'Engineering with modern stacks, clean architecture, and weekly demos you can see.',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Launch & Support',
    description: 'We ship to production and stay on for maintenance, iteration, and growth.',
  },
];

export interface WhyCard {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const WHY_CARDS: WhyCard[] = [
  {
    icon: Layers,
    title: 'Idea to launch, one place',
    description: 'No hand-offs between agencies. Whoever designs your product also builds it.',
  },
  {
    icon: Brain,
    title: 'AI-first engineering',
    description: 'We build with AI at the core, not bolted on after the fact.',
  },
  {
    icon: MessageSquare,
    title: 'Transparent communication',
    description: 'Clear timelines, honest estimates, and weekly progress you can verify.',
  },
  {
    icon: TrendingUp,
    title: 'Built to scale',
    description: 'Architecture decisions made for your first 100K users, not just your first 10.',
  },
];

export interface CounterItem {
  label: string;
  value: number;
  suffix: string;
}

export const COUNTERS: CounterItem[] = [
  { label: 'Products live today', value: LIVE_PROJECTS.length, suffix: '' },
  { label: 'Indian banks Tally reads', value: 7, suffix: '' },
  { label: 'Free leads to try on LeadScore', value: 100, suffix: '' },
];

export const WHY_SECTION = {
  heading: 'Why *Nuential*',
  subheading: 'We earn your trust through work, not promises.',
};

export const QUESTIONS = [
  {
    question: 'What does Nuential build?',
    answer:
      'Nuential builds websites, web apps, mobile apps and AI tools for businesses, from the first idea to launch. We are based in India and also run our own products: Tally, LeadScore and Nuential Store are live today.',
  },
  {
    question: 'How much does an app or website cost?',
    answer:
      'It depends on what you need, so we give you an estimate to review before we build. The main things that raise the cost are the number of screens, sign-in and payments, separate phone apps, AI features, and connecting to software you already use. Starting with only the most important part keeps the first bill smaller.',
  },
  {
    question: 'How long does it take?',
    answer:
      'That depends on the size of the project. After a short call, we send you a clear scope and timeline. While we build, you see a working demo every week, so you always know how far along it is.',
  },
  {
    question: 'I only have an idea. Can I still start?',
    answer:
      'Yes. Tell us the problem you want to solve and who it is for. We help you decide what the first version needs and what can wait.',
  },
  {
    question: 'Can you add AI to software I already have?',
    answer:
      'Often, yes. Common examples are answering questions from your own documents, sorting enquiries and automating repeated work. We look at your software and data first, and tell you if AI is not the right answer.',
  },
  {
    question: 'What happens after launch?',
    answer:
      'We can stay on to fix problems, make changes and add features. What is included is agreed with you as part of the scope.',
  },
];

export const CONTACT = {
  heading: 'Have an idea?',
  subheading: "Let's build it.",
  description: 'Tell us about your project. We usually reply within two working days.',
  email: 'hello@nuential.com',
  /** From web3forms.com, created for the email above. Web3Forms keys are meant to be public. */
  web3formsKey: 'b105c957-e369-4cdd-b188-f92441bd7b0d',
  /** WhatsApp only (+91 94007 12298), shared by every Nuential product. */
  whatsappUrl: `https://wa.me/919400712298?text=${encodeURIComponent('Hi Nuential, I have a question')}`,
  nextSteps: [
    'A short call to understand your idea and your users',
    'A clear scope, timeline and estimate you can review',
    'Weekly demos from the first sprint until launch',
  ],
  projectTypes: [
    'SaaS Platform',
    'AI / LLM Application',
    'Web App',
    'Mobile App',
    'UI/UX Design',
    'Other',
  ],
};

export const FOOTER = {
  description:
    'Nuential is a product-engineering studio building AI-powered software products for ambitious businesses.',
  links: [
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Process', href: '#process' },
    { label: 'Questions', href: '#questions' },
    { label: 'Contact', href: '#contact' },
  ],
  products: [
    { label: 'Parcel Desk (soon)', href: '#parcel' },
    { label: 'Tally', href: 'https://tally.nuential.com' },
    { label: 'LeadScore', href: 'https://leadscore.nuential.com' },
    { label: 'Nuential Store', href: 'https://store.nuential.com' },
  ],
  socials: [
    { label: 'Founder on LinkedIn', href: 'https://linkedin.com/in/siv3sh', icon: 'linkedin' },
    { label: 'Founder on GitHub', href: 'https://github.com/siv3sh', icon: 'github' },
  ],
  copyright: '© Nuential. All rights reserved.',
};

export const SECTIONS = {
  services: {
    badge: 'What we do',
    heading: 'Services built for *product-minded* teams',
    subheading: 'Everything you need to go from a blank page to a launched product.',
  },
  work: {
    badge: 'Our Work',
    heading: 'Real products. *Live today.*',
    subheading:
      'We design, engineer and run our own products. Here’s what’s in production, and what’s launching next.',
  },
  process: {
    badge: 'How we work',
    heading: 'A process you *can follow*',
    subheading: 'Four phases, each with clear deliverables and visible progress.',
  },
  questions: {
    badge: 'Questions',
    heading: 'Before you *get in touch*',
    subheading: 'Short answers on cost, time and how to start.',
  },
} as const;

export { ShieldCheck, Sparkles };
