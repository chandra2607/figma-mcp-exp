// ─── Navigation ───────────────────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
  hasChevron?: boolean;
}

export const navigationLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products', hasChevron: true },
  { label: 'Resources', href: '/resources', hasChevron: true },
  { label: 'Pricing', href: '/pricing' },
];

// ─── Partner logos (LogoStripSection) ─────────────────────────────────────────

export interface PartnerLogo {
  name: string;
  markSrc: string;
  logotypeSrc: string;
  width: number;
  mobileWidth: number;
}

export const partnerLogos: PartnerLogo[] = [
  {
    name: 'Layers',
    markSrc: '/images/home/logos/layers-mark.svg',
    logotypeSrc: '/images/home/logos/layers-logotype.svg',
    width: 146,
    mobileWidth: 102,
  },
  {
    name: 'Sisyphus',
    markSrc: '/images/home/logos/sisyphus-mark.svg',
    logotypeSrc: '/images/home/logos/sisyphus-logotype.svg',
    width: 169,
    mobileWidth: 118,
  },
  {
    name: 'Circooles',
    markSrc: '/images/home/logos/circooles-mark.svg',
    logotypeSrc: '/images/home/logos/circooles-logotype.svg',
    width: 183,
    mobileWidth: 128,
  },
  {
    name: 'Catalog',
    markSrc: '/images/home/logos/catalog-mark.svg',
    logotypeSrc: '/images/home/logos/catalog-logotype.svg',
    width: 160,
    mobileWidth: 112,
  },
  {
    name: 'Quotient',
    markSrc: '/images/home/logos/quotient-mark.svg',
    logotypeSrc: '/images/home/logos/quotient-logotype.svg',
    width: 187,
    mobileWidth: 131,
  },
];

// ─── Features overview (FeaturesOverviewSection) ──────────────────────────────

export interface OverviewFeature {
  icon: string;
  title: string;
  description: string;
}

export const overviewFeatures: OverviewFeature[] = [
  {
    icon: 'mail',
    title: 'Share team inboxes',
    description:
      'Whether you have a team of 2 or 200, our shared team inboxes keep everyone on the same page and in the loop.',
  },
  {
    icon: 'zap',
    title: 'Deliver instant answers',
    description:
      'An all-in-one customer service platform that helps you balance everything your customers need to be happy.',
  },
  {
    icon: 'bar-chart-2',
    title: 'Manage your team with reports',
    description:
      "Measure what matters with Untitled's easy-to-use reports. You can filter, export, and drilldown on the data in a couple clicks.",
  },
  {
    icon: 'smile',
    title: 'Connect with customers',
    description:
      'Solve a problem or close a sale in real-time with chat. If no one is available, customers are seamlessly routed to email without confusion.',
  },
  {
    icon: 'command',
    title: 'Connect the tools you already use',
    description:
      'Explore 100+ integrations that make your day-to-day workflow more efficient and familiar. Plus, our extensive developer tools.',
  },
  {
    icon: 'message-circle',
    title: 'Our people make the difference',
    description:
      'We\'re an extension of your customer service team, and all of our resources are free. Chat to our friendly team 24/7 when you need help.',
  },
];

// ─── Advanced features (AdvancedFeaturesSection) ──────────────────────────────

export interface AdvancedFeature {
  icon: string;
  title: string;
  description: string;
  actionLabel: string;
  href?: string;
}

export const advancedFeatures: AdvancedFeature[] = [
  {
    icon: 'mail',
    title: 'Share team inboxes',
    description:
      'Whether you have a team of 2 or 200, our shared team inboxes keep everyone on the same page and in the loop.',
    actionLabel: 'Learn more',
  },
  {
    icon: 'zap',
    title: 'Deliver instant answers',
    description:
      'An all-in-one customer service platform that helps you balance everything your customers need to be happy.',
    actionLabel: 'Learn more',
  },
  {
    icon: 'bar-chart-2',
    title: 'Manage your team with reports',
    description:
      "Measure what matters with Untitled's easy-to-use reports. You can filter, export, and drilldown on the data in a couple clicks.",
    actionLabel: 'Learn more',
  },
];

// ─── Stats / Metrics (StatsSection) ───────────────────────────────────────────

export interface Metric {
  value: string;
  title: string;
  description: string;
}

export const metrics: Metric[] = [
  {
    value: '4,000+',
    title: 'Global customers',
    description: 'We\'ve helped over 4,000 amazing global companies.',
  },
  {
    value: '600%',
    title: 'Return on investment',
    description: 'Our customers have reported an average of ~600% ROI.',
  },
  {
    value: '10k',
    title: 'Global downloads',
    description: 'Our app has been downloaded over 10k times.',
  },
  {
    value: '200+',
    title: '5-star reviews',
    description: 'We\'re proud of our 5-star rating with over 200 reviews.',
  },
];

// ─── FAQ items (FAQSection) ────────────────────────────────────────────────────

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: 'Is there a free trial available?',
    answer:
      'Yes, you can try us for free for 30 days. If you want, we\'ll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.',
  },
  {
    question: 'Can I change my plan later?',
    answer:
      'Of course. Our pricing scales with your company. Chat to our friendly team to find a solution that works for you.',
  },
  {
    question: 'What is your cancellation policy?',
    answer:
      'We understand that things change. You can cancel your plan at any time and we\'ll refund you the difference already paid.',
  },
  {
    question: 'Can other info be added to an invoice?',
    answer:
      'Yes, you can try us for free for 30 days. If you want, we\'ll provide you with a free onboarding call to help you get started.',
  },
  {
    question: 'How does billing work?',
    answer:
      'Plans are per workspace, not per account. You can upgrade one workspace, and still have any number of free workspaces.',
  },
  {
    question: 'How do I change my account email?',
    answer:
      'You can change the email address associated with your account by going to untitled.com/account from a laptop or desktop.',
  },
];

// ─── Footer link groups (Footer) ──────────────────────────────────────────────

export interface FooterLink {
  label: string;
  href: string;
  badge?: string;
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLink[];
}

export const footerLinkGroups: FooterLinkGroup[] = [
  {
    title: 'Product',
    links: [
      { label: 'Overview', href: '#' },
      { label: 'Features', href: '#' },
      { label: 'Solutions', href: '#', badge: 'New' },
      { label: 'Tutorials', href: '#' },
      { label: 'Pricing', href: '#' },
      { label: 'Releases', href: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', href: '/about-us' },
      { label: 'Careers', href: '#' },
      { label: 'Press', href: '#' },
      { label: 'News', href: '#' },
      { label: 'Media kit', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '#' },
      { label: 'Newsletter', href: '#' },
      { label: 'Events', href: '#' },
      { label: 'Help centre', href: '#' },
      { label: 'Tutorials', href: '#' },
      { label: 'Support', href: '#' },
    ],
  },
  {
    title: 'Use cases',
    links: [
      { label: 'Startups', href: '#' },
      { label: 'Enterprise', href: '#' },
      { label: 'Government', href: '#' },
      { label: 'SaaS', href: '#' },
      { label: 'Marketplaces', href: '#' },
      { label: 'Ecommerce', href: '#' },
    ],
  },
  {
    title: 'Social',
    links: [
      { label: 'Twitter', href: '#' },
      { label: 'LinkedIn', href: '#' },
      { label: 'Facebook', href: '#' },
      { label: 'GitHub', href: '#' },
      { label: 'AngelList', href: '#' },
      { label: 'Dribbble', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms', href: '#' },
      { label: 'Privacy', href: '#' },
      { label: 'Cookies', href: '#' },
      { label: 'Licenses', href: '#' },
      { label: 'Settings', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
];
