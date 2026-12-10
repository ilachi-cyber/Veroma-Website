/*
  Capabilities. Every capability page answers six questions in the same order:
  the business problem, what we do, how, what you get, proof, common questions.

  publish: false keeps a page off the site. Proof appears only from published case studies.
  In headlines, *one word* between asterisks becomes the page's single italic accent.
*/

import type { Pillar } from './cases';

export interface Faq { q: string; a: string }

export interface Capability {
  slug: string;
  pillar: Pillar;
  name: string;
  publish: boolean;
  awaiting?: string;
  seoTitle: string;
  description: string;
  serviceType: string;
  headline: string;
  lead: string;
  problem: string[];
  whatWeDo: string[];
  how: string[];
  deliverables: string[];
  faqs: Faq[];
}

export const pillars: Record<Pillar, { name: string; line: string }> = {
  strategy: { name: 'Strategy.', line: 'How we think. What the business needs, who it’s for, what the brand should say.' },
  story: { name: 'Story.', line: 'How we build attention. The content, press, creators and founder voice that say it.' },
  scale: { name: 'Scale.', line: 'How attention becomes business. Distribution, search, performance, and the numbers that prove it.' },
};

// Capabilities that live as a section on another page, per the Brand Foundation.
export const sections: { name: string; pillar: Pillar; on: string }[] = [
  { name: 'Go to market and launches', pillar: 'strategy', on: 'strategy' },
  { name: 'Marketing and search audits', pillar: 'strategy', on: 'strategy' },
  { name: 'Brand identity', pillar: 'story', on: 'content' },
  { name: 'Analytics and reporting', pillar: 'scale', on: 'performance' },
];

export const capabilities: Capability[] = [
  {
    slug: 'strategy',
    pillar: 'strategy',
    name: 'Brand strategy and positioning',
    publish: true,
    seoTitle: 'Brand strategy agency in Mumbai | Veroma Media Co.',
    description:
      'Brand strategy and positioning for founder led companies in India. We start from the business numbers, then decide what the brand should say and to whom.',
    serviceType: 'Brand strategy',
    headline: 'Decide what the brand should say *before* anyone makes anything.',
    lead: 'Veroma Media Co. runs brand strategy and positioning for founder led companies in India, from Mumbai. Every engagement starts here.',
    problem: [
      'Most brands skip this step. A logo gets made, a feed gets filled, ads go live, and nobody has written down who the company is for or why they should choose it.',
      'The spend never adds up. Each piece looks fine. Together they say nothing a customer remembers.',
    ],
    whatWeDo: [
      'Positioning: who you’re for, what you replace, and why you win.',
      'Messaging: the few lines every page, post and pitch is built from.',
      'Go to market and launch planning: which audience first, which channel first, and in what order.',
      'Audience and category work: how buyers in your category decide, and what they compare you to.',
      'Marketing and search audits: what you spend, what it returns, and where the gaps are.',
    ],
    how: [
      'Read the numbers. Sales, margins, acquisition costs, and where growth has stalled.',
      'Talk to the people who buy. Customers, lost deals, the sales team.',
      'Write the position. One page, in plain words, that the founder signs off.',
      'Turn it into a plan. What gets made first, where it runs, and how we’ll know it worked.',
    ],
    deliverables: [
      'A one page positioning statement',
      'A messaging guide for your team and partners',
      'A launch or growth plan with the first quarter mapped',
      'An audit report, when an audit is part of the brief',
    ],
    faqs: [
      { q: 'Do you do strategy on its own, without execution?', a: 'Yes. Some founders want the thinking and have a team to run it. Most hire us for both, because a plan is easier to hold when the same team carries it out.' },
      { q: 'How long does it take?', a: 'It depends on the category and how much research it needs. We agree the timeline and the first delivery date before we start.' },
      { q: 'What do you need from us?', a: 'Access to the numbers: sales, marketing spend, and what you already know about customers. And time with the founder. A position the founder doesn’t own won’t last.' },
    ],
  },
  {
    slug: 'content',
    pillar: 'story',
    name: 'Content and creative',
    publish: true,
    seoTitle: 'Content and creative agency in Mumbai | Veroma Media Co.',
    description:
      'Content strategy, brand identity and campaign creative for founder led brands in India. Every piece has a job, and we report on whether it did it.',
    serviceType: 'Content strategy and creative',
    headline: 'Content that says *one* thing, everywhere it runs.',
    lead: 'Veroma Media Co. plans and produces content and creative for founder led brands in India: brand identity, campaigns, editorial and social content.',
    problem: [
      'Most content calendars are filled, not planned. Posts go out because the slot is there, not because they move a customer closer to buying.',
      'Volume becomes the goal. Then nobody can say which piece did any work.',
    ],
    whatWeDo: [
      'Content strategy: the themes, formats and channels that serve the position.',
      'Brand identity: a visual and verbal system your team can use without asking us.',
      'Campaign creative: the ideas and assets for launches and paid media.',
      'Editorial content: articles, newsletters and founder writing.',
    ],
    how: [
      'Start from the position. Every theme traces back to what the brand should say.',
      'Plan by purpose. Each piece has a job: reach, trust, or a sale.',
      'Make it. Writing, design and production, run by one team.',
      'Review against the numbers each month, and cut what isn’t working.',
    ],
    deliverables: [
      'A content strategy and monthly calendar',
      'Brand identity guidelines, when identity is in scope',
      'Campaign concepts and finished assets',
      'A monthly review of what each format did',
    ],
    faqs: [
      { q: 'Do you write in our voice or yours?', a: 'Yours. We write a voice guide early, get it approved, and hold every piece to it.' },
      { q: 'Can you work with our existing designers?', a: 'Yes. We can set the strategy and brief them, or make the work ourselves. We’ll recommend whichever costs less for the result you need.' },
      { q: 'How much content do we need?', a: 'Usually less than the calendar assumes. We size the plan to what your team can sustain and what each channel rewards.' },
    ],
  },
  {
    slug: 'video',
    pillar: 'story',
    name: 'Video and film production',
    publish: true,
    seoTitle: 'Video production agency in Mumbai | Veroma Media Co.',
    description:
      'Brand films, short vertical video and founder content for brands in India. Planned for the platform it runs on, from the first three seconds.',
    serviceType: 'Video production',
    headline: 'Video made for where it will *actually* be watched.',
    lead: 'Veroma Media Co. plans and produces video for brands in India, from short vertical content to brand films.',
    problem: [
      'Brand films often get made for a launch and then sit unused. Short videos get made fast and look it.',
      'The gap is planning. What will this video do, on which platform, in the first three seconds?',
    ],
    whatWeDo: [
      'Brand films and launch videos.',
      'Short vertical video for Instagram, YouTube Shorts and ads.',
      'Founder and interview content.',
      'Editing long footage into cuts you can actually use.',
    ],
    how: [
      'Agree the purpose and the platform before the script.',
      'Write and storyboard, and sign off before any shoot day.',
      'Shoot and edit, with a cut for each platform planned from the start.',
      'Track watch time and outcomes, and feed them into the next brief.',
    ],
    deliverables: [
      'Scripts and storyboards',
      'Finished films and platform cuts',
      'Thumbnails and captions',
      'A short performance note after each release',
    ],
    faqs: [
      { q: 'Do you handle the shoot as well as the planning?', a: 'Yes. We plan, script, and manage the shoot and the edit. The crew is sized to the brief.' },
      { q: 'Can you work with footage we already have?', a: 'Yes. Cutting existing footage is often the fastest way to get useful video live.' },
      { q: 'Which platforms do you produce for?', a: 'Instagram, YouTube, LinkedIn and paid media. Each gets its own cut, not a resized copy.' },
    ],
  },
  {
    slug: 'social',
    pillar: 'story',
    name: 'Social media',
    publish: true,
    seoTitle: 'Social media marketing agency in Mumbai | Veroma Media Co.',
    description:
      'Social media strategy, content, community and reporting for founder led brands in India, on Instagram, LinkedIn, YouTube and Facebook.',
    serviceType: 'Social media management',
    headline: 'A social presence with a *job* to do.',
    lead: 'Veroma Media Co. runs social media for founder led brands in India: strategy, content, community and reporting on Instagram, LinkedIn, YouTube and Facebook.',
    problem: [
      'Most brands post to stay visible. Followers grow, engagement looks fine, and nobody can connect any of it to sales.',
      'Social works when each channel has a clear job, and the team is measured on it.',
    ],
    whatWeDo: [
      'Channel strategy: which platforms, for which audience, doing which job.',
      'Content planning and production.',
      'Community management and replies.',
      'Founder accounts, especially on LinkedIn.',
      'Monthly reporting tied to business goals, not likes.',
    ],
    how: [
      'Give every channel one job: reach, trust or conversion.',
      'Plan a month at a time, built from the position.',
      'Publish, reply and manage the community every day.',
      'Report monthly on what moved, and change the plan.',
    ],
    deliverables: [
      'A channel strategy',
      'A monthly content calendar and finished posts',
      'Community management',
      'A monthly report with next month’s changes',
    ],
    faqs: [
      { q: 'Which platforms do you manage?', a: 'Instagram, LinkedIn, YouTube and Facebook. We’ll tell you when a platform isn’t worth your time.' },
      { q: 'Do you guarantee follower growth?', a: 'No. Follower counts are easy to inflate and rarely matter. We agree the numbers that do matter for your business and report on those.' },
      { q: 'Can you run the founder’s LinkedIn?', a: 'Yes. We write with the founder, not for them, and nothing goes out without their approval.' },
    ],
  },
  {
    slug: 'influencers',
    pillar: 'story',
    name: 'Influencer and creator marketing',
    publish: true,
    seoTitle: 'Influencer marketing agency in India | Veroma Media Co.',
    description:
      'Influencer and creator campaigns for brands in India. Creators chosen on audience fit, content you can reuse in ads, and honest reporting.',
    serviceType: 'Influencer marketing',
    headline: 'Creators chosen for the *audience*, not the follower count.',
    lead: 'Veroma Media Co. plans and runs influencer and creator campaigns for brands in India, from creator selection to content and reporting.',
    problem: [
      'Creator campaigns are often bought on reach. The audience turns out to be in the wrong city, the wrong age, or not real.',
      'Then the content lives on the creator’s page for a day and disappears.',
    ],
    whatWeDo: [
      'Creator selection based on audience fit, checked against real data.',
      'Briefs, contracts and approvals.',
      'User generated content for ads and product pages.',
      'Usage rights, so the content keeps working after the post.',
      'Reporting on reach, engagement and sales, where tracking allows.',
    ],
    how: [
      'Define the audience and the job.',
      'Shortlist creators, check their audience, agree terms.',
      'Brief, approve and publish.',
      'Reuse the best content in ads, and report what it did.',
    ],
    deliverables: [
      'A creator shortlist with audience notes',
      'Briefs and approved content',
      'Usage rights for paid reuse',
      'A campaign report',
    ],
    faqs: [
      { q: 'How do you pick creators?', a: 'By who follows them, not how many. We check audience location, age and authenticity before anyone is briefed.' },
      { q: 'Large creators or small ones?', a: 'Both. Smaller creators often sell better in a specific city or niche. The mix depends on the job.' },
      { q: 'Can we use the content in our ads?', a: 'Yes, when the rights are agreed upfront. We negotiate usage rights in every creator contract.' },
    ],
  },
  {
    slug: 'pr',
    pillar: 'story',
    name: 'PR and founder visibility',
    publish: true,
    seoTitle: 'PR agency in Mumbai for founders | Veroma Media Co.',
    description:
      'PR and founder visibility for companies in India: founder positioning, media relations, and stories journalists want to tell. No guaranteed coverage claims.',
    serviceType: 'Public relations',
    headline: 'Press that builds the founder’s *standing*.',
    lead: 'Veroma Media Co. runs PR and founder visibility for companies in India: founder positioning, media relations, and the stories worth telling.',
    problem: [
      'A press release on its own rarely changes how a company is seen. Coverage that matters comes from a story a journalist wants to tell.',
      'The founder’s own voice matters as much. Investors, hires and customers read it before they meet you.',
    ],
    whatWeDo: [
      'Founder positioning: what the founder is known for, and where they show up.',
      'Media relations with business and trade press.',
      'Press releases and announcements, written to be read.',
      'Bylined articles and opinion pieces.',
      'Speaking and award submissions, where they fit.',
    ],
    how: [
      'Find the story. What’s true, new and useful to a reader?',
      'Position the founder: a clear point of view on two or three subjects.',
      'Pitch the right journalists with the right angle.',
      'Judge coverage by quality before count.',
    ],
    deliverables: [
      'A founder positioning note',
      'A press list and pitch plan',
      'Releases, articles and briefing notes',
      'A monthly coverage report',
    ],
    faqs: [
      { q: 'Do you guarantee coverage?', a: 'No. Nobody honest can guarantee editorial coverage. We commit to the work: the story, the pitching and the follow up.' },
      { q: 'What’s the difference between PR and paid placements?', a: 'Editorial coverage is earned. Paid placements are advertising. Both have a use, and we label them clearly in every report.' },
      { q: 'Do you write for the founder?', a: 'We write with them. An opinion piece carries the founder’s name, so it has to carry the founder’s views.' },
    ],
  },
  {
    slug: 'reputation',
    pillar: 'story',
    name: 'Reputation and Google Knowledge Panel',
    publish: false,
    awaiting: 'Confirm Veroma sells reputation management as its own service.',
    seoTitle: 'Online reputation management in India | Veroma Media Co.',
    description:
      'Online reputation management for companies and founders in India: search results, reviews, profiles and Google Knowledge Panels.',
    serviceType: 'Online reputation management',
    headline: 'What people find when they *search* your name.',
    lead: 'Veroma Media Co. manages online reputation for companies and founders in India: search results, reviews, and Google Knowledge Panels.',
    problem: [
      'Before a meeting, most people search the company and the founder. The first page of results decides how the meeting starts.',
      'Old articles, thin profiles and unanswered reviews do damage quietly.',
    ],
    whatWeDo: [
      'Search result audits for the company and the founder.',
      'Google Knowledge Panel setup and claiming.',
      'Review monitoring and replies.',
      'Profiles on credible platforms.',
      'Response plans for negative coverage.',
    ],
    how: [
      'Audit what a search shows today.',
      'Fix and complete the profiles you own.',
      'Build credible content that deserves to rank.',
      'Monitor, reply, and report monthly.',
    ],
    deliverables: [
      'A search and reputation audit',
      'Updated profiles and a claimed Knowledge Panel, where Google grants one',
      'A review reply process',
      'A monthly monitoring report',
    ],
    faqs: [
      { q: 'Can you remove negative articles?', a: 'Usually not, and we won’t promise it. We correct factual errors through the right channels, and build credible content that ranks.' },
      { q: 'How do we get a Google Knowledge Panel?', a: 'Google creates panels from sources it trusts. We build and verify those sources, then help you claim the panel once it appears.' },
    ],
  },
  {
    slug: 'performance',
    pillar: 'scale',
    name: 'Performance marketing',
    publish: true,
    seoTitle: 'Performance marketing agency in India | Veroma Media Co.',
    description:
      'Performance marketing on Meta, Google and YouTube for brands in India, with tracking you can trust and reporting on cost per sale or qualified lead.',
    serviceType: 'Performance marketing',
    headline: 'Paid media judged on *sales*, not clicks.',
    lead: 'Veroma Media Co. runs performance marketing for brands in India on Meta, Google and YouTube, with analytics and reporting tied to revenue and leads.',
    problem: [
      'Ad dashboards make every campaign look busy. Clicks, impressions, and cheap leads that never buy.',
      'The fix starts outside the ad account: what a customer is worth, what you can pay to get one, and whether the tracking can be trusted.',
    ],
    whatWeDo: [
      'Paid social on Meta.',
      'Search, Performance Max and YouTube on Google.',
      'Lead generation for real estate and services.',
      'Tracking and analytics setup, so the numbers can be trusted.',
      'Reporting on cost per sale or qualified lead.',
    ],
    how: [
      'Fix tracking first. Every sale or lead is counted once, correctly.',
      'Set the target: what a customer is worth, and what you can afford to pay.',
      'Test creative and audiences on small budgets, then scale what works.',
      'Report weekly on spend, and monthly on business outcomes.',
    ],
    deliverables: [
      'A tracking audit and setup',
      'Campaign structure and creative tests',
      'Weekly spend notes',
      'A monthly report on cost per sale or qualified lead',
    ],
    faqs: [
      { q: 'What budget do we need?', a: 'Enough to learn something in a month. We recommend a starting budget after we’ve seen your numbers.' },
      { q: 'Who owns the ad accounts?', a: 'You should. We work inside accounts in your name, so the history and data stay with your business.' },
      { q: 'How soon will we see results?', a: 'Spend data shows up in days. Whether it works for the business takes a few weeks of tests. We say so plainly when something isn’t working.' },
    ],
  },
  {
    slug: 'seo',
    pillar: 'scale',
    name: 'SEO',
    publish: true,
    seoTitle: 'SEO agency in Mumbai | Veroma Media Co.',
    description:
      'SEO for companies in India: technical fixes, pages built around what buyers search, and authority from credible sites. Reported on leads, not rankings alone.',
    serviceType: 'Search engine optimisation',
    headline: 'Search traffic from people who are *ready* to buy.',
    lead: 'Veroma Media Co. runs SEO for companies in India: technical fixes, content built around real searches, and authority from credible sites.',
    problem: [
      'Many SEO reports celebrate rankings for words nobody searches, or traffic that never converts.',
      'Search works when pages match what buyers actually type, and the site is fast and clean enough for Google to trust.',
    ],
    whatWeDo: [
      'Technical SEO: speed, indexing, structure and errors.',
      'Keyword and intent research from real search data.',
      'Content for the searches that lead to sales.',
      'Local SEO and Google Business Profile.',
      'Authority through credible links and mentions.',
    ],
    how: [
      'Audit the site and the searches that matter.',
      'Fix the technical problems first.',
      'Build and improve pages for buying intent.',
      'Report on traffic that converts, not rankings alone.',
    ],
    deliverables: [
      'An SEO audit with a prioritised fix list',
      'A keyword map by page',
      'New and improved pages',
      'A monthly report on organic leads and sales',
    ],
    faqs: [
      { q: 'Can you guarantee first page rankings?', a: 'No. Search engines decide rankings, and anyone who guarantees them is guessing. We commit to the work and report what it returns.' },
      { q: 'How long does SEO take?', a: 'Technical fixes can show effect within weeks. Content and authority usually take several months.' },
      { q: 'Do you write the content, or do we?', a: 'Either. We can write it, or brief your team and edit what they produce.' },
    ],
  },
  {
    slug: 'aeo',
    pillar: 'scale',
    name: 'AEO and GEO',
    publish: false,
    awaiting: 'Approval to use the word AI on the site.',
    seoTitle: 'AEO and GEO: answer engine optimisation | Veroma Media Co.',
    description:
      'Answer engine and generative engine optimisation: making your company clear and citable to AI search tools, with content and structure they can read.',
    serviceType: 'Answer engine optimisation',
    headline: 'Be the answer when buyers ask *AI* about your category.',
    lead: 'Veroma Media Co. helps companies in India show up accurately in AI search tools and answer engines.',
    problem: [
      'Buyers now ask ChatGPT, Perplexity and Google’s AI Overviews before they visit a website. These tools repeat what they can read and trust.',
      'If your company is vague, inconsistent or missing from credible sources, the answer goes to someone else.',
    ],
    whatWeDo: [
      'Audits of how AI tools describe your company and category today.',
      'Clear, factual pages that answer the questions buyers ask.',
      'Structured data that describes the page accurately.',
      'Consistent facts across profiles and credible third party sources.',
    ],
    how: [
      'Ask the tools what they say about you, and record it.',
      'Fix the facts at the source.',
      'Publish pages that answer real questions plainly.',
      'Check again monthly and report what changed.',
    ],
    deliverables: [
      'An answer engine audit',
      'Page and structured data fixes',
      'A source consistency plan',
      'A monthly visibility check',
    ],
    faqs: [
      { q: 'Is this different from SEO?', a: 'It builds on SEO. The difference is the reader: a tool that summarises, so plain facts and consistent sources matter more than ever.' },
      { q: 'Can you guarantee an AI tool will recommend us?', a: 'No. These tools change often, and nobody controls their answers. We make your facts clear, consistent and easy to cite.' },
    ],
  },
  {
    slug: 'youtube',
    pillar: 'scale',
    name: 'YouTube growth and monetisation',
    publish: true,
    seoTitle: 'YouTube channel growth and monetisation | Veroma Media Co.',
    description:
      'YouTube channel management for brands and media companies in India: programming, titles and thumbnails, publishing, and monetisation tracking.',
    serviceType: 'YouTube channel management',
    headline: 'A YouTube channel run like a *business*.',
    lead: 'Veroma Media Co. manages YouTube channels for brands and media companies in India: programming, packaging, publishing and monetisation.',
    problem: [
      'Channels stall when uploads are irregular and every video is packaged the same way. Views flatten, and revenue never covers the cost.',
      'Growth on YouTube comes from programming: what to publish, how often, and how each title and thumbnail earns the click.',
    ],
    whatWeDo: [
      'Channel strategy and programming.',
      'Titles, thumbnails and packaging.',
      'Publishing, playlists and channel setup.',
      'Shorts and long form working together.',
      'Monetisation setup and revenue tracking.',
    ],
    how: [
      'Audit the channel: what’s watched, for how long, and why.',
      'Plan the programming and the upload rhythm.',
      'Package every video to earn the click.',
      'Track watch time and revenue, and adjust.',
    ],
    deliverables: [
      'A channel audit',
      'A programming calendar',
      'Titles, thumbnails and metadata',
      'A monthly report on watch time, subscribers and revenue',
    ],
    faqs: [
      { q: 'Do you guarantee subscribers or views?', a: 'No. We commit to the programming and packaging work, and report what it returns.' },
      { q: 'Can you manage several channels?', a: 'Yes. Media companies often run a set of channels. We plan them together so they don’t compete with each other.' },
      { q: 'Do you handle monetisation?', a: 'We set it up and track it. Revenue depends on the content, the audience and YouTube’s own policies.' },
    ],
  },
  {
    slug: 'web',
    pillar: 'scale',
    name: 'Websites and conversion',
    publish: false,
    awaiting: 'Confirm Veroma sells websites as a service on its own.',
    seoTitle: 'Website design for conversion in Mumbai | Veroma Media Co.',
    description:
      'Websites for founder led companies in India, built around the enquiries and sales they need to produce, and fast on a phone.',
    serviceType: 'Website design and development',
    headline: 'A website built to turn visitors into *enquiries*.',
    lead: 'Veroma Media Co. designs and builds websites for founder led companies in India, planned around the action each page must produce.',
    problem: [
      'Many company websites are brochures. They look finished, and nobody knows what a visitor should do next.',
      'Slow pages and unclear forms lose the visitors that ads and search worked hard to bring.',
    ],
    whatWeDo: [
      'Site structure and page plans built from the position.',
      'Copy and design.',
      'Development on fast, maintainable platforms.',
      'Forms, tracking and analytics.',
      'Testing and improvement after launch.',
    ],
    how: [
      'Decide what each page must make a visitor do.',
      'Write the copy before the design.',
      'Design and build, fast on a phone first.',
      'Measure enquiries and improve.',
    ],
    deliverables: [
      'A sitemap and page plans',
      'Copy and design',
      'A live, tested website',
      'Tracking and a monthly conversion report',
    ],
    faqs: [
      { q: 'Which platform do you build on?', a: 'Whichever your team can maintain. We recommend one after we understand who will update the site.' },
      { q: 'Do you write the copy?', a: 'Yes. The words decide most of what a page achieves, so we write them first.' },
    ],
  },
];

export const publishedCapabilities = capabilities.filter((c) => c.publish);
export const capabilityBySlug = (slug: string) => capabilities.find((c) => c.slug === slug);
