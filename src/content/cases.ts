/*
  Case studies. One object per client.

  Publishing rules, from the Brand Foundation:
  publish: false keeps a case off the site entirely.
  A metric shows only when verified is true. Fill period, baseline, end and source first.
  problem and approach stay hidden until written and approved.
  image: a screenshot or campaign file in src/assets, e.g. 'cases/parishi.jpg'.
  logo: a client logo file in public/clients, e.g. '/clients/parishi.svg'. Needs written permission.
*/

export type Pillar = 'strategy' | 'story' | 'scale';

export interface Metric {
  label: string;
  value: string;
  verified: boolean;
  period?: string;
  baseline?: string;
  end?: string;
  source?: string;
}

export interface CaseStudy {
  slug: string;
  client: string;
  group: 'client' | 'related';
  publish: boolean;
  awaiting?: string;
  sector: string;
  website: string;
  websiteLabel: string;
  summary: string;
  headline: string;
  company: string;
  disclosure?: string;
  responsibilities: string[];
  pillars: Pillar[];
  capabilities: string[];
  problem?: string;
  approach?: string[];
  metrics: Metric[];
  image?: string;
  imageAlt?: string;
  logo?: string;
  description: string;
}

export const cases: CaseStudy[] = [
  {
    slug: 'parishi',
    client: 'Parishi Capital',
    group: 'client',
    publish: true,
    sector: 'Venture capital',
    website: 'https://parishicapital.com',
    websiteLabel: 'parishicapital.com',
    summary: 'LinkedIn channel strategy, content and the founder’s voice.',
    headline: 'The LinkedIn channel and the founder’s voice, run in full.',
    company:
      'Parishi Capital is a venture capital firm based in Surat. It invests across stages, from pre seed to pre IPO.',
    responsibilities: [
      'LinkedIn channel strategy',
      'Content calendar and design system',
      'The founder’s voice on LinkedIn',
      'Community engagement',
    ],
    pillars: ['strategy', 'story'],
    capabilities: ['social', 'strategy'],
    metrics: [
      { label: 'Impressions', value: '1.4 billion', verified: false },
      { label: 'Tier 1 media features', value: '9', verified: false },
      { label: 'AUM growth', value: 'Up 62%', verified: false },
      { label: 'LinkedIn growth', value: '4.2×', verified: false },
      { label: 'LinkedIn followers', value: '47,300', verified: false },
    ],
    description:
      'How Veroma Media Co. runs LinkedIn channel strategy, content and the founder’s voice for Parishi Capital, a venture capital firm in Surat.',
  },
  {
    slug: 'boosterwater',
    client: 'Booster Water',
    group: 'client',
    publish: true,
    sector: 'Consumer beverages',
    website: 'https://boosterwater.com',
    websiteLabel: 'boosterwater.com',
    summary: 'Brand, content and performance marketing for a hydration brand.',
    headline: 'Brand, content and performance for a hydration brand.',
    company: 'Booster Water is a functional hydration drinks brand.',
    responsibilities: ['Brand', 'Content', 'Performance marketing'],
    pillars: ['story', 'scale'],
    capabilities: ['content', 'performance'],
    metrics: [
      { label: 'Return on ad spend', value: '4.7×', verified: false },
      { label: 'Repeat purchase rate', value: '41%', verified: false },
      { label: 'Cities live', value: '38', verified: false },
      { label: 'Direct revenue growth', value: '3.4×', verified: false },
      { label: 'Engagement length', value: '14 months', verified: false },
    ],
    description:
      'How Veroma Media Co. handles brand, content and performance marketing for Booster Water, a functional hydration drinks brand.',
  },
  {
    slug: 'nestdevelopers',
    client: 'Nest Developers',
    group: 'client',
    publish: true,
    sector: 'Real estate',
    website: 'https://nestdevelopers.in',
    websiteLabel: 'nestdevelopers.in',
    summary: 'Brand identity, website and lead generation for a Mumbai developer.',
    headline: 'Brand identity, website and lead generation for a Mumbai developer.',
    company: 'Nest Developers is a residential real estate developer in Mumbai.',
    responsibilities: ['Brand identity', 'Website', 'Lead generation'],
    pillars: ['story', 'scale'],
    capabilities: ['content', 'performance', 'web'],
    metrics: [
      { label: 'Qualified leads', value: '3.1×', verified: false },
      { label: 'Cost per qualified lead', value: 'Down 54%', verified: false },
      { label: 'Channel partners onboarded', value: '12', verified: false },
    ],
    description:
      'How Veroma Media Co. built the brand identity, website and lead generation for Nest Developers, a residential real estate developer in Mumbai.',
  },
  {
    slug: 'gayatriai',
    client: 'Gayatri AI',
    group: 'client',
    publish: true,
    sector: 'Wellness technology',
    website: 'https://gayatriai.com',
    websiteLabel: 'gayatriai.com',
    summary: 'Positioning, narrative and website for a wellness technology company.',
    headline: 'Positioning, narrative and website for a wellness technology company.',
    company: 'Gayatri AI is a wellness technology company.',
    responsibilities: ['Brand and positioning', 'Company narrative', 'Website'],
    pillars: ['strategy', 'story'],
    capabilities: ['strategy', 'content', 'web'],
    metrics: [
      { label: 'Tier 1 media features', value: '7', verified: false },
      { label: 'Waitlist signups', value: '12,400+', verified: false },
      { label: 'Fortune 500 pilots', value: '2', verified: false },
    ],
    description:
      'How Veroma Media Co. shaped the brand positioning, company narrative and website for Gayatri AI, a wellness technology company.',
  },
  {
    slug: 'rocketreels',
    client: 'Rocket Reels',
    group: 'related',
    publish: false,
    awaiting: 'The exact relationship between Veroma’s founder and Rocket Reels, in one sentence.',
    sector: 'Short form video platform',
    website: 'https://rocketreels.co.in',
    websiteLabel: 'rocketreels.co.in',
    summary: 'Brand, performance marketing and PR from launch.',
    headline: 'Brand, performance and PR for a short form video platform, from launch.',
    company: 'Rocket Reels is a short form video streaming platform built for India.',
    disclosure:
      'Rocket Reels is connected to Veroma’s founder. Veroma ran its brand, performance and PR from launch.',
    responsibilities: ['Brand', 'Performance marketing', 'PR', 'Content programming'],
    pillars: ['strategy', 'story', 'scale'],
    capabilities: ['strategy', 'performance', 'pr', 'content'],
    metrics: [
      { label: 'Revenue growth', value: '3.2×', verified: false },
      { label: 'Pipeline', value: '₹14.6 crore', verified: false },
      { label: 'Acquisition cost', value: 'Down 47%', verified: false },
      { label: 'Day 30 retention', value: '38%', verified: false },
      { label: 'Engagement length', value: '11 months', verified: false },
    ],
    description:
      'How Veroma Media Co. ran brand, performance marketing and PR for Rocket Reels, a short form video platform built for India.',
  },
  {
    slug: 'cinekorn',
    client: 'Cinekorn Entertainment',
    group: 'related',
    publish: false,
    awaiting: 'Your approval of the disclosure line below.',
    sector: 'Film distribution and syndication',
    website: 'https://www.cinekorn.com',
    websiteLabel: 'cinekorn.com',
    summary: 'Social media, content and platform distribution across YouTube, Instagram and Facebook.',
    headline: 'Social, content and distribution for a film company’s audience.',
    company:
      'Cinekorn Entertainment acquires, distributes and syndicates films across theatrical release, satellite TV, digital streaming and OTT platforms.',
    disclosure:
      'Cinekorn Entertainment is run by Veroma’s founder, Ilachi Vinit Nagada. Veroma handles its brand, content and social.',
    responsibilities: [
      'Social media across YouTube, Instagram and Facebook',
      'Content production',
      'Community management',
      'Platform distribution',
    ],
    pillars: ['story', 'scale'],
    capabilities: ['social', 'content', 'youtube'],
    metrics: [
      { label: 'YouTube subscribers', value: '70M+', verified: false },
      { label: 'Social followers', value: '60M+', verified: false },
      { label: 'Films in catalogue', value: '450+', verified: false },
    ],
    description:
      'How Veroma Media Co. runs social media, content and platform distribution for Cinekorn Entertainment.',
  },
];

export const publishedCases = cases.filter((c) => c.publish);
export const verifiedMetrics = (c: CaseStudy) => c.metrics.filter((m) => m.verified);
