export interface DesignProcessPhase {
  step: string;
  title: 'Discover' | 'Define' | 'Design' | 'Validate';
  detail: string;
}

export type CaseStudyVisualType =
  | 'josal-customer'
  | 'josal-driver'
  | 'josal-merchant'
  | 'josal-landing'
  | 'fintech'
  | 'healthcare'
  | 'design-system';

export interface CaseStudy {
  id: string;
  category: string;
  title: string;
  description: string;
  timeline: string;
  deliverables: string;
  platform: 'Mobile App' | 'Web App' | 'Portal' | 'Design System' | 'Website';
  visualType: CaseStudyVisualType;
  heroImage?: string;
  heroImageAlt?: string;
  role: string;
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  designProcess: DesignProcessPhase[];
  userFlowSteps: string[];
  wireframeNotes: string[];
  finalOutcome: string;
  lessonsLearned: string;
  tools: string[];
}

export interface ExperienceHighlight {
  value?: string;
  label: string;
}

export interface ExperienceDetail {
  label: string;
  text: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: ExperienceHighlight[];
  tags: string[];
  details: ExperienceDetail[];
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
  bullets: string[];
  iconType: 'planning' | 'strategy' | 'onboarding';
}

export interface StackItem {
  id: string;
  name: string;
  category: string;
  description: string;
  iconType: 'figma' | 'photoshop' | 'illustrator' | 'xd' | 'systems';
}

export interface ProjectHifiSpec {
  typography: string;
  gridSpec: string;
  palette: { name: string; hex: string; lightText?: boolean }[];
  wireframeRegions: { header: string; primary: string; secondary: string; cta: string };
}

export const PROJECT_HIFI_SPECS: Record<string, ProjectHifiSpec> = {
  'josal-customer': {
    typography: 'Plus Jakarta Sans · Bold / Medium / Regular',
    gridSpec: '4-pt Mobile Grid · 16px Safe Margin · Thumb-Zone Bottom Sheet',
    palette: [
      { name: 'Josal Red', hex: '#FF1A1A', lightText: true },
      { name: 'Charcoal', hex: '#12141A', lightText: true },
      { name: 'Slate', hex: '#64748B', lightText: true },
      { name: 'Pure White', hex: '#FFFFFF', lightText: false },
    ],
    wireframeRegions: {
      header: 'Location Pin & Saved Addresses',
      primary: '4-Service Grid (Ride · Delivery · Travel · Food)',
      secondary: 'Live Map Viewport & Route Preview',
      cta: 'Persistent Bottom Sheet · Confirm Pickup',
    },
  },
  'josal-driver': {
    typography: 'Plus Jakarta Sans · High-Contrast Road Legibility',
    gridSpec: '4-pt Mobile Grid · 48px+ Touch Targets · Sunlight Contrast',
    palette: [
      { name: 'Josal Red', hex: '#FF1A1A', lightText: true },
      { name: 'Road Dark', hex: '#12141A', lightText: true },
      { name: 'Active Green', hex: '#16A34A', lightText: true },
      { name: 'Surface White', hex: '#FFFFFF', lightText: false },
    ],
    wireframeRegions: {
      header: 'Online Status & Daily Earnings Strip',
      primary: 'Onboarding Checklist / Incoming Order Card',
      secondary: 'Turn-by-Turn Map & Pickup Route',
      cta: 'Full-Width Swipe / Accept Trip Action',
    },
  },
  'josal-merchant': {
    typography: 'Plus Jakarta Sans · Clear Order Queue Hierarchy',
    gridSpec: '4-pt Mobile Grid · Status-Coded Queue Tabs · Fast Stock Toggle',
    palette: [
      { name: 'Josal Red', hex: '#FF1A1A', lightText: true },
      { name: 'Charcoal', hex: '#12141A', lightText: true },
      { name: 'Order Amber', hex: '#F59E0B', lightText: false },
      { name: 'Clean White', hex: '#FFFFFF', lightText: false },
    ],
    wireframeRegions: {
      header: 'Store Open/Closed Toggle & Branch Name',
      primary: 'Order Tabs (New · Preparing · Ready)',
      secondary: 'Itemized Order Card & Driver ETA',
      cta: 'Confirm Order / Handover to Driver',
    },
  },
  'josal-landing': {
    typography: 'Plus Jakarta Sans · Editorial Web Display',
    gridSpec: '12-Col Desktop Grid · Responsive Tablet & Mobile Breakpoints',
    palette: [
      { name: 'Josal Red', hex: '#FF1A1A', lightText: true },
      { name: 'Charcoal', hex: '#12141A', lightText: true },
      { name: 'Soft Grey', hex: '#F4F4F5', lightText: false },
      { name: 'Pure White', hex: '#FFFFFF', lightText: false },
    ],
    wireframeRegions: {
      header: 'Sticky Brand Nav & Partner Entry',
      primary: 'Company Profile Hero & 3-App Ecosystem',
      secondary: 'Service Pillars (Ride · Delivery · Food · Travel)',
      cta: 'App Store & Play Store Download Banner',
    },
  },
  'skincaredoc-pwa': {
    typography: 'Inter & Clean Clinical Sans · Scannable Dosage Hierarchy',
    gridSpec: 'Mobile-First PWA · 16px Gutter · Lightweight Asset Budget',
    palette: [
      { name: 'Clinical Sage', hex: '#2E5A44', lightText: true },
      { name: 'Deep Charcoal', hex: '#171814', lightText: true },
      { name: 'Mint Tint', hex: '#E6EFEA', lightText: false },
      { name: 'Clinical White', hex: '#FAFBF9', lightText: false },
    ],
    wireframeRegions: {
      header: 'Skin Concern Search & Filter Bar',
      primary: 'Doctor-Backed Product Match Cards',
      secondary: 'Ingredients & Usage Guidance Fold',
      cta: 'Regimen Cart & PWA Quick Checkout',
    },
  },
  'pustaka-ecommerce': {
    typography: 'Editorial Sans · Clean Catalog & Metadata Hierarchy',
    gridSpec: '12-Col Web Portal · Flattened 2-Level Category IA',
    palette: [
      { name: 'Editorial Navy', hex: '#1B2A4A', lightText: true },
      { name: 'Warm Amber', hex: '#D97706', lightText: true },
      { name: 'Warm Paper', hex: '#FAF8F5', lightText: false },
      { name: 'Ink Black', hex: '#111827', lightText: true },
    ],
    wireframeRegions: {
      header: 'Global Book Search & Category Drawer',
      primary: 'Genre Grid & Book Detail Preview',
      secondary: 'Format, Author & Price Summary',
      cta: 'Streamlined 2-Step Digital Checkout',
    },
  },
  'andalas-web': {
    typography: 'Inter & Swiss Modular Scale · Multi-Client Web System',
    gridSpec: '12-Col Desktop / 8-Col Tablet / 4-Col Mobile Breakpoints',
    palette: [
      { name: 'Carbon Ink', hex: '#000000', lightText: true },
      { name: 'Lime Accent', hex: '#B8FF34', lightText: false },
      { name: 'Dark Surface', hex: '#141414', lightText: true },
      { name: 'Crisp White', hex: '#FFFFFF', lightText: false },
    ],
    wireframeRegions: {
      header: 'Modular Topbar & Agency/Gov Navigation',
      primary: 'Organization Hero & Public Mandate',
      secondary: 'Reusable Service & Information Blocks',
      cta: 'Responsive Contact & Inquiry Footer',
    },
  },
};

export const NAV_LINKS = [
  { label: '( WORK )', href: '#work' },
  { label: '( ABOUT )', href: '#about' },
  { label: '( EXPERIENCE )', href: '#experience' },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'josal-customer',
    category: 'PT. Josal Ojek Ekspres · Ride-Hailing App',
    title: 'Aplikasi Customer Josal',
    description:
      'End-to-end UX design for the Josal Customer App uniting ride-hailing, instant delivery, intercity travel, and food ordering under one design system.',
    timeline: '4 Months',
    deliverables: 'Customer App UI, Design System',
    platform: 'Mobile App',
    visualType: 'josal-customer',
    heroImage: '/images/josal-customer-hero.jpg',
    heroImageAlt: 'JOSAL Brand Identity & UI/UX Case Study mockup for Customer App',
    role: 'UI/UX Designer / Product Manager',
    summary:
      'Designed the Customer App for PT. Josal Ojek Ekspres as an integrated ride-hailing and daily-service app—uniting Ride-Hailing, Instant Delivery, Intercity Travel, and Food Ordering into one cohesive mobile interface synchronized with the Josal Driver and Merchant apps.',
    problem:
      'Josal customers switching between daily rides, instant delivery, intercity travel, and food orders needed consistent navigation, accurate pickup pin placement, and clear live order-tracking states.',
    approach:
      'Designed a unified home-grid, bottom-sheet map booking flow, and multi-stop ride experience (up to 5 addresses: 4 passenger destinations and 1 stopover, with fares calculated from accumulated point-to-point distance) based on competitor analysis, validated through user research and usability testing under one reusable Figma design system.',
    outcome:
      'Helped drive growth to 11,000+ downloads across the App Store and Play Store, accelerated design-to-developer handoff, and delivered a consistent booking experience across all four Josal services.',
    designProcess: [
      {
        step: '01',
        title: 'Discover',
        detail:
          'Conducted user research and usability testing with Josal customer segments to map pain points in pickup accuracy, fare clarity, and multi-service discovery.',
      },
      {
        step: '02',
        title: 'Define',
        detail:
          'Defined the Josal Customer App information architecture and prioritized the feature roadmap with developers, operations, and marketing to streamline ride booking into fewer taps.',
      },
      {
        step: '03',
        title: 'Design',
        detail:
          'Crafted bottom-sheet map booking flows, unified service icons, live Josal driver tracking screens, and reusable design system components.',
      },
      {
        step: '04',
        title: 'Validate',
        detail:
          'Executed usability testing on interactive prototypes with Josal users to refine address search, fare breakdown, and post-order tracking clarity.',
      },
    ],
    userFlowSteps: [
      'Josal Home (Ride / Delivery / Travel / Food)',
      'Map Pin & Pickup Address Selection',
      'Fare Estimate & Order Confirmation',
      'Live Josal Driver Tracking & Arrival',
    ],
    wireframeNotes: [
      'Placed all 4 Josal services (Ride-Hailing, Instant Delivery, Intercity Travel, Food Ordering) in a thumb-friendly top grid.',
      'Used a persistent bottom-sheet pattern over the live map so Josal riders adjust pickup and drop-off points without leaving map context.',
      'Standardized order status cards and driver-contact triggers across every Josal service flow.',
    ],
    finalOutcome:
      'Shipped a unified Josal Customer App experience across Ride-Hailing, Instant Delivery, Intercity Travel, and Food Ordering, contributing to 11,000+ downloads on the App Store and Play Store.',
    lessonsLearned:
      'In a multi-service ride-hailing app like Josal, reducing cognitive load at the home screen and keeping map-booking interactions consistent across every service keeps users confident from pickup to drop-off.',
    tools: ['Figma & FigJam', 'Product Management', 'Design System', 'User Research', 'Usability Testing'],
  },
  {
    id: 'josal-driver',
    category: 'PT. Josal Ojek Ekspres · Mobile App',
    title: 'Aplikasi Driver Josal',
    description:
      'Redesigned driver onboarding, navigation, order acceptance, trip management, and transaction reports, speeding up activation for 10,000+ driver partners.',
    timeline: '4 Months',
    deliverables: 'Driver App UI, Onboarding Flow',
    platform: 'Mobile App',
    visualType: 'josal-driver',
    heroImage: '/images/josal-driver-hero.jpg',
    heroImageAlt: 'Josal Driver App UI/UX Case Study mockup showing onboarding and live trip navigation',
    role: 'UI/UX Designer / Product Manager',
    summary:
      'Led UX design and onboarding redesign for the Josal Driver App, covering partner registration, live navigation, order acceptance, trip management, and daily transaction reports.',
    problem:
      'Driver onboarding friction slowed down partner activation, while active drivers needed fast, legible controls for order acceptance, navigation, and transaction tracking on the road.',
    approach:
      'Redesigned the driver onboarding experience with intuitive user flows, wireframes, and interactive prototypes, validated through usability testing with driver partners.',
    outcome:
      'Sped up maximum driver activation from 7x24 hours to 2x24 hours (~71% faster) for 10,000+ driver partners while maintaining visual consistency across the 3-app design system.',
    designProcess: [
      {
        step: '01',
        title: 'Discover',
        detail:
          'Studied driver partner pain points during onboarding, order acceptance, and trip completion.',
      },
      {
        step: '02',
        title: 'Define',
        detail:
          'Streamlined registration steps and structured trip-management states with operations and engineering.',
      },
      {
        step: '03',
        title: 'Design',
        detail:
          'Created intuitive onboarding user flows, high-contrast driver trip screens, and transaction report layouts.',
      },
      {
        step: '04',
        title: 'Validate',
        detail:
          'Conducted usability testing with driver partners to verify readability and speed under real trip conditions.',
      },
    ],
    userFlowSteps: [
      'Driver Onboarding & Verification',
      'Incoming Order Acceptance',
      'Turn-by-Turn Trip Navigation',
      'Trip Completion & Transaction Report',
    ],
    wireframeNotes: [
      'Reduced friction in driver onboarding with clear step-by-step document prompts.',
      'Prioritized large, unmistakable order-acceptance and trip-status actions.',
    ],
    finalOutcome:
      'Cut maximum driver activation time from 7x24h to 2x24h (~71% faster) for 10,000+ driver partners while unifying Driver App UI with the Customer and Merchant apps.',
    lessonsLearned:
      'Testing prototypes directly with drivers uncovered real-world legibility needs that desktop reviews alone would miss.',
    tools: ['Figma & FigJam', 'User Research', 'Usability Testing', 'Design System', 'Product Management'],
  },
  {
    id: 'josal-merchant',
    category: 'PT. Josal Ojek Ekspres · Mobile App',
    title: 'Aplikasi Merchant Josal',
    description:
      'End-to-end UX design for MSME partners to manage menus, incoming food/delivery orders, and store operations within the Josal ecosystem.',
    timeline: '4 Months',
    deliverables: 'Merchant App UI, Design System',
    platform: 'Mobile App',
    visualType: 'josal-merchant',
    heroImage: '/images/josal-merchant-hero.jpg',
    heroImageAlt: 'Josal Merchant App UI/UX Case Study mockup showing incoming order queue and menu catalog',
    role: 'UI/UX Designer / Product Manager',
    summary:
      'Designed the Merchant App for MSME partners of PT. Josal Ojek Ekspres, enabling local businesses to receive orders, manage catalogs, and coordinate with drivers seamlessly.',
    problem:
      'MSME merchant partners needed a straightforward mobile workflow to accept incoming orders quickly and manage store availability without complex back-office steps.',
    approach:
      'Conducted user research and usability testing with merchant partners, applied the unified 3-platform design system, and prioritized merchant roadmap features with operations and engineering.',
    outcome:
      'Completed the 3-platform Josal ecosystem with consistent UI components and faster design-to-developer handoff.',
    designProcess: [
      {
        step: '01',
        title: 'Discover',
        detail:
          'Gathered insights from MSME merchant partners on daily order handling and menu updates.',
      },
      {
        step: '02',
        title: 'Define',
        detail:
          'Mapped order-acceptance states and catalog management workflows aligned with Customer and Driver apps.',
      },
      {
        step: '03',
        title: 'Design',
        detail:
          'Applied unified design system components to merchant order queues, item toggles, and store status controls.',
      },
      {
        step: '04',
        title: 'Validate',
        detail:
          'Validated merchant workflows via usability testing to eliminate bottlenecks during peak order hours.',
      },
    ],
    userFlowSteps: [
      'Incoming Order Alert',
      'Order Preparation & Status',
      'Driver Pickup Handover',
      'Daily Sales Summary',
    ],
    wireframeNotes: [
      'Designed clear order-status tabs so MSME staff can track new, preparing, and ready orders at a glance.',
      'Reused core tokens from the Customer and Driver design system to accelerate engineering.',
    ],
    finalOutcome:
      'Delivered a consistent, easy-to-learn Merchant App for MSME partners as part of the 3-platform Josal ecosystem.',
    lessonsLearned:
      'Designing for busy MSME counters requires minimal taps per order and unmistakable status hierarchy.',
    tools: ['Figma & FigJam', 'Design System', 'User Research', 'Usability Testing', 'Product Management'],
  },
  {
    id: 'josal-landing',
    category: 'PT. Josal Ojek Ekspres · Website',
    title: 'Landing Page Josal',
    description:
      'Designed and launched a responsive company profile website for PT. Josal Ojek Ekspres that strengthened brand credibility and business communication.',
    timeline: 'Jun 2023 - Present',
    deliverables: 'Company Profile Web, Responsive UI',
    platform: 'Website',
    visualType: 'josal-landing',
    heroImage: '/images/josal-landing-hero.jpg',
    heroImageAlt: 'Landing Page Josal UI/UX Case Study mockup showing responsive laptop and mobile views',
    role: 'UI/UX Designer / Product Manager',
    summary:
      'Designed and launched the responsive company profile website for PT. Josal Ojek Ekspres to present its ride-hailing, delivery, food, and travel services clearly to customers, partners, and stakeholders.',
    problem:
      'PT. Josal Ojek Ekspres needed an official web presence that communicated brand credibility, explained all three apps, and guided visitors to download or partner.',
    approach:
      'Aligned messaging with business stakeholders, operations, and marketing, then designed responsive layouts across desktop, tablet, and mobile.',
    outcome:
      'Launched a responsive company profile website that strengthened brand credibility and supported business communication.',
    designProcess: [
      {
        step: '01',
        title: 'Discover',
        detail:
          'Aligned with business stakeholders, operations, and marketing on key brand messages and partner audiences.',
      },
      {
        step: '02',
        title: 'Define',
        detail:
          'Structured landing page sections covering service overview, Customer/Driver/Merchant highlights, and app download links.',
      },
      {
        step: '03',
        title: 'Design',
        detail:
          'Crafted responsive desktop, tablet, and mobile web layouts consistent with the Josal brand identity.',
      },
      {
        step: '04',
        title: 'Validate',
        detail:
          'Reviewed visual hierarchy and responsive behavior with stakeholders and developers prior to launch.',
      },
    ],
    userFlowSteps: [
      'Brand Hero & Value Proposition',
      'Service Ecosystem Overview',
      'Partner & Driver Information',
      'App Store & Play Store Download CTA',
    ],
    wireframeNotes: [
      'Balanced editorial hierarchy with clear entry points for customers, drivers, and MSME merchants.',
      'Ensured responsive layout consistency across desktop, tablet, and mobile viewports.',
    ],
    finalOutcome:
      'Successfully launched the responsive company profile website, strengthening brand credibility and business communication.',
    lessonsLearned:
      'A clear company profile landing page serves as the front door that unifies app downloads and partner trust.',
    tools: ['Figma & FigJam', 'Responsive Design', 'Company Profile', 'Landing Page'],
  },
  {
    id: 'skincaredoc-pwa',
    category: 'Healthcare & Beauty / PWA',
    title: 'Skincaredoc PWA',
    description:
      'Designed a Progressive Web App for buying skincare products, mapping the end-to-end user journey from skin-need discovery to checkout.',
    timeline: 'Jan 2023 - Mar 2023',
    deliverables: 'User Journey, Design System',
    platform: 'Web App',
    visualType: 'healthcare',
    heroImage: '/images/skincaredoc-hero.jpg',
    heroImageAlt: 'Skincaredoc PWA UI/UX Case Study mockup showing skin concern discovery and regimen checkout',
    role: 'UI/UX Designer (Freelance)',
    summary:
      'Designed the interface of a Progressive Web App (PWA) for purchasing skincare products, covering end-to-end user journey mapping, a design system built from scratch, and interactive prototyping.',
    problem:
      'Users needed an intuitive path to find skincare products suited to their specific skin needs while balancing medical product education with a smooth mobile-first purchase flow.',
    approach:
      'Mapped the end-to-end user journey from exploration to purchase, built a design system and interactive prototype from scratch, and iterated closely with doctor and marketing teams.',
    outcome:
      'Delivered a cohesive skincare PWA shopping interface from product exploration to checkout and accelerated cross-team design validation with doctors and marketing.',
    designProcess: [
      {
        step: '01',
        title: 'Discover',
        detail:
          'Collaborated with doctor and marketing teams to align clinical skincare education with commercial product discovery.',
      },
      {
        step: '02',
        title: 'Define',
        detail:
          'Mapped the end-to-end user journey to guide shoppers from skin-concern exploration to product selection.',
      },
      {
        step: '03',
        title: 'Design',
        detail:
          'Built a dedicated PWA design system and reusable mobile-first UI components from scratch.',
      },
      {
        step: '04',
        title: 'Validate',
        detail:
          'Used interactive prototypes to speed up stakeholder reviews and refine copy and product flows.',
      },
    ],
    userFlowSteps: [
      'Skin Concern Exploration',
      'Product Education & Match',
      'Cart & Regimen Summary',
      'PWA Checkout Confirmation',
    ],
    wireframeNotes: [
      'Structured product detail views to highlight doctor-backed usage notes above the fold.',
      'Designed lightweight PWA navigation patterns optimized for mobile thumb reach.',
    ],
    finalOutcome:
      'Shipped a cohesive skincare PWA interface from scratch that streamlined product discovery to checkout and sped up cross-team validation.',
    lessonsLearned:
      'Building a lean design system early allowed rapid iteration when balancing medical accuracy from doctors with conversion goals from marketing.',
    tools: ['Figma & FigJam', 'PWA', 'User Journey', 'Design System', 'Prototyping'],
  },
  {
    id: 'pustaka-ecommerce',
    category: 'E-Commerce / Web Platform',
    title: 'Teknologi Pustaka',
    description:
      'Designed a digital book e-commerce platform with restructured information architecture across categories, book details, and checkout flow.',
    timeline: 'Dec 2022 - Feb 2023',
    deliverables: 'IA, UI Kit, Usability Testing',
    platform: 'Portal',
    visualType: 'fintech',
    heroImage: '/images/pustaka-hero.jpg',
    heroImageAlt: 'Teknologi Pustaka Digital Book E-Commerce UI/UX Case Study mockup',
    role: 'UI/UX Designer (Freelance)',
    summary:
      'Designed a digital book e-commerce platform for PT. Teknologi Pustaka Indonesia focused on simplifying how readers search for, evaluate, and purchase digital books.',
    problem:
      'Users encountered navigation friction when browsing book categories, inspecting book details, and completing the checkout flow.',
    approach:
      'Restructured the product information architecture across categories, book details, and checkout, built a reusable design system, and led direct design reviews and usability testing.',
    outcome:
      'Created a more intuitive search and purchase experience, reduced checkout friction, and sped up design-to-developer handoff.',
    designProcess: [
      {
        step: '01',
        title: 'Discover',
        detail:
          'Reviewed existing catalog structure and led client discovery sessions to pinpoint where readers dropped off.',
      },
      {
        step: '02',
        title: 'Define',
        detail:
          'Restructured information architecture across book categories, detail pages, and checkout steps.',
      },
      {
        step: '03',
        title: 'Design',
        detail:
          'Created a reusable UI component library and clean e-commerce interface patterns.',
      },
      {
        step: '04',
        title: 'Validate',
        detail:
          'Conducted usability testing to uncover user pain points and apply improvements prior to development.',
      },
    ],
    userFlowSteps: [
      'Category & Keyword Search',
      'Book Detail & Preview',
      'Cart Review',
      'Streamlined Checkout',
    ],
    wireframeNotes: [
      'Flattened category depth so readers reach relevant book genres in fewer clicks.',
      'Grouped price, format, and purchase CTA cleanly on book detail pages.',
    ],
    finalOutcome:
      'Delivered a restructured digital book e-commerce UI with reusable components and usability-tested checkout flows.',
    lessonsLearned:
      'Fixing information architecture before visual styling resolves most e-commerce friction at the root rather than masking it with UI polish.',
    tools: ['Figma & FigJam', 'Information Architecture', 'Design System', 'Usability Testing'],
  },
  {
    id: 'andalas-web',
    category: 'Web & Brand / Agency',
    title: 'Andalas Media Web Suite',
    description:
      'Designed responsive company profile websites, landing pages, and information pages for 18+ MSME and government clients within one year.',
    timeline: 'Nov 2021 - Oct 2022',
    deliverables: 'Wireframes, Design System',
    platform: 'Design System',
    visualType: 'design-system',
    heroImage: '/images/andalas-hero.jpg',
    heroImageAlt: 'Andalas Media Web Suite UI/UX Case Study mockup across desktop, tablet, and mobile',
    role: 'UI/UX Designer',
    summary:
      'Designed company profile websites, landing pages, and public information portals for 18+ MSME and government clients at CV. Andalas Media Teknoindo within one year.',
    problem:
      'Diverse MSME and government clients needed credible, responsive websites on tight delivery schedules without compromising clarity across devices.',
    approach:
      'Translated client business goals into wireframes, mockups, and interactive prototypes backed by a reusable design system, validated via user interviews and usability testing.',
    outcome:
      'Delivered responsive desktop, tablet, and mobile websites for 18+ clients in one year, strengthening their digital credibility and accelerating developer handoff.',
    designProcess: [
      {
        step: '01',
        title: 'Discover',
        detail:
          'Conducted client stakeholder briefings and user interviews to understand audience needs for each MSME or agency.',
      },
      {
        step: '02',
        title: 'Define',
        detail:
          'Structured page hierarchies and content sections into clear wireframes tailored to each organization.',
      },
      {
        step: '03',
        title: 'Design',
        detail:
          'Produced high-fidelity mockups, interactive prototypes, and a shared design system for rapid multi-client delivery.',
      },
      {
        step: '04',
        title: 'Validate',
        detail:
          'Ran usability testing and partnered with developers to verify responsive behavior across desktop, tablet, and mobile.',
      },
    ],
    userFlowSteps: [
      'Organization Overview Hero',
      'Core Services & Programs',
      'Information & Portfolio Pages',
      'Responsive Contact & Inquiry',
    ],
    wireframeNotes: [
      'Standardized grid breakpoints (desktop, tablet, mobile) to keep developer handoff predictable.',
      'Modularized header, hero, and service-block components for fast customization across 18+ client sites.',
    ],
    finalOutcome:
      'Successfully designed and launched responsive web experiences for 18+ MSME and government clients within a single year.',
    lessonsLearned:
      'A disciplined component system lets a designer maintain high visual quality and responsive consistency even under high-volume agency timelines.',
    tools: ['Figma & FigJam', 'Adobe XD', 'Adobe Photoshop', 'Adobe Illustrator', 'Responsive Design'],
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'exp-josal',
    company: 'PT. Josal Ojek Ekspres',
    role: 'UI/UX Designer / Product Manager',
    period: 'Jun 2023 - Present',
    summary:
      'Leading end-to-end UX design across 3 apps (Customer, Driver, Merchant) while setting feature roadmap priorities as Product Manager.',
    highlights: [
      { value: '11,000+', label: 'Downloads' },
      { value: '10,000+', label: 'Driver Partners' },
      { value: '~71%', label: 'Faster Activation (7x24h to 2x24h)' },
    ],
    tags: [
      'Ride-hailing',
      'Product Management',
      'Multi-Stop Flow',
      'Design System',
      'User Research',
      'Usability Testing',
    ],
    details: [
      {
        label: '3-App Product UX',
        text: 'Led end-to-end UX design for 3 apps: Customer App (ride-hailing, instant delivery, intercity travel, food ordering), Driver App (navigation, orders, trips, transaction reports), and Merchant App for MSME partners, reaching 11,000+ downloads on App Store and Play Store.',
      },
      {
        label: 'Driver Onboarding (~71% Faster)',
        text: 'Redesigned driver onboarding (user flows, wireframes, interactive prototypes) for 10,000+ driver partners; maximum activation time dropped from 7x24 hours to 2x24 hours (~71% faster).',
      },
      {
        label: 'Product Roadmap',
        text: 'Defined feature roadmap priorities as Product Manager alongside developers, business stakeholders, operations, and marketing teams.',
      },
      {
        label: 'Multi-Stop Feature',
        text: 'Prioritized the multi-stop feature based on competitor analysis and designed its end-to-end flow (up to 5 addresses: 4 passenger destinations and 1 stopover), with fares calculated from accumulated point-to-point distance.',
      },
      {
        label: 'Research & Usability',
        text: 'Led user research and usability testing across 3 user segments (customers, drivers, merchants) as the basis for design recommendations.',
      },
      {
        label: 'Unified Design System',
        text: 'Built a unified design system across 3 apps to maintain visual consistency and accelerate developer handoff.',
      },
      {
        label: 'Company Profile Web',
        text: 'Designed and launched a responsive company profile website to strengthen brand credibility.',
      },
    ],
  },
  {
    id: 'exp-skincaredoc',
    company: 'PT. Skincaredoc Telederma Indonesia',
    role: 'UI/UX Designer (Freelance)',
    period: 'Jan 2023 - Mar 2023',
    summary:
      'Designed a Progressive Web App (PWA) interface for purchasing skincare products, from product exploration to transaction.',
    highlights: [{ label: 'Design system & prototype built from scratch' }],
    tags: ['Healthcare/Beauty', 'PWA', 'User Journey', 'Design System', 'Prototyping'],
    details: [
      {
        label: 'PWA Shopping Interface',
        text: 'Designed a Progressive Web App (PWA) interface for purchasing skincare products, covering the full flow from product exploration to transaction.',
      },
      {
        label: 'End-to-End User Journey',
        text: 'Mapped the end-to-end user journey so users can more easily find products suited to their skin needs.',
      },
      {
        label: 'Design System & Prototype',
        text: 'Built a design system and interactive prototype from scratch to accelerate cross-team design validation.',
      },
      {
        label: 'Cross-Team Alignment',
        text: 'Aligned business needs, product education, and user experience with the doctor and marketing teams.',
      },
    ],
  },
  {
    id: 'exp-pustaka',
    company: 'PT. Teknologi Pustaka Indonesia',
    role: 'UI/UX Designer (Freelance)',
    period: 'Dec 2022 - Feb 2023',
    summary:
      'Designed a digital book e-commerce interface that simplified search and purchasing.',
    highlights: [{ label: 'Restructured information architecture & checkout flow' }],
    tags: ['E-commerce', 'Information Architecture', 'Design System', 'Usability Testing'],
    details: [
      {
        label: 'Digital Book Storefront',
        text: 'Designed a digital book e-commerce interface that simplified product discovery and purchasing.',
      },
      {
        label: 'Information Architecture',
        text: 'Restructured information architecture from book categories and details to checkout to reduce purchase friction.',
      },
      {
        label: 'Reusable Design System',
        text: 'Built a design system and reusable UI components to accelerate design delivery and developer handoff.',
      },
      {
        label: 'Testing & Client Review',
        text: 'Conducted usability testing and led design review sessions with clients prior to development.',
      },
    ],
  },
  {
    id: 'exp-andalas',
    company: 'CV. Andalas Media Teknoindo',
    role: 'UI/UX Designer',
    period: 'Nov 2021 - Oct 2022',
    summary:
      'Designed company profile websites, landing pages, and information pages for MSME and government clients.',
    highlights: [{ value: '18+', label: 'Clients in one year' }],
    tags: ['Web Design', 'Company Profile', 'Landing Page', 'Responsive Design'],
    details: [
      {
        label: '18+ Client Websites',
        text: 'Designed company profile websites, landing pages, and information portals for 18+ MSME and government clients within one year.',
      },
      {
        label: 'Wireframes & Prototypes',
        text: 'Translated business requirements into wireframes, high-fidelity mockups, and interactive prototypes backed by a reusable design system.',
      },
      {
        label: 'User Validation',
        text: 'Conducted user interviews and usability testing to validate requirements and refine final interface quality prior to launch.',
      },
      {
        label: 'Responsive Delivery',
        text: 'Partnered with developers to ensure consistent responsive execution across desktop, tablet, and mobile viewports.',
      },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'planning',
    number: '[ 01 ]',
    title: 'PLANNING & RESEARCH',
    description:
      'Align business goals, user needs, and technical scope before opening a canvas.',
    bullets: [
      'User interviews & stakeholder alignment',
      'Information architecture & user journey mapping',
      'Roadmap prioritization across product & operations',
    ],
    iconType: 'planning',
  },
  {
    id: 'strategy',
    number: '[ 02 ]',
    title: 'CONCEPT & DESIGN SYSTEMS',
    description:
      'Turn insights into structured wireframes, unified component libraries, and interactive flows.',
    bullets: [
      'Wireframes & high-fidelity UI design',
      'Reusable design systems & component tokens',
      'Interactive prototypes for rapid validation',
    ],
    iconType: 'strategy',
  },
  {
    id: 'onboarding',
    number: '[ 03 ]',
    title: 'TESTING & DEV HANDOFF',
    description:
      'Validate usability early and collaborate directly with engineers through responsive launch.',
    bullets: [
      'Usability testing across real user segments',
      'Clean Figma-to-developer handoff specs',
      'Responsive QA across desktop, tablet & mobile',
    ],
    iconType: 'onboarding',
  },
];

export const FAVOURITE_STACK: StackItem[] = [
  {
    id: 'figma',
    name: 'FIGMA & FIGJAM',
    category: 'UI/UX & DESIGN SYSTEMS',
    description:
      'End-to-end interface design, multi-platform component libraries, interactive prototypes, and developer handoff specs.',
    iconType: 'figma',
  },
  {
    id: 'xd',
    name: 'ADOBE XD',
    category: 'WIREFRAMING & PROTOTYPING',
    description:
      'Structured wireframes, screen-flow prototypes, and stakeholder review decks for web and mobile launches.',
    iconType: 'xd',
  },
  {
    id: 'photoshop',
    name: 'ADOBE PHOTOSHOP',
    category: 'VISUAL & PHOTO COMPOSITING',
    description:
      'Product imagery retouching, marketing visuals, and web-optimized assets for landing pages and app stores.',
    iconType: 'photoshop',
  },
  {
    id: 'illustrator',
    name: 'ADOBE ILLUSTRATOR',
    category: 'VECTOR & ICONOGRAPHY',
    description:
      'Custom vector icons, brand marks, and scalable SVG assets built to stay crisp inside unified design systems.',
    iconType: 'illustrator',
  },
  {
    id: 'systems',
    name: 'DESIGN TOKENS & HANDOFF',
    category: 'USABILITY · ROADMAP · DEV SYNC',
    description:
      'Usability testing, information architecture, and clean developer handoff aligned with engineering and business priorities.',
    iconType: 'systems',
  },
];
