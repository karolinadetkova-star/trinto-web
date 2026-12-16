// All homepage copy lives here, so a second language is one more object of the same shape.

export const brand = {
  name: 'Trinto',
  tagline: 'Asset tokenization & blockchain infrastructure',
  email: '[YOUR EMAIL]',
};

// Header links, one per section, in page order. The language switch sits apart from them.
export const nav = [
  { label: 'How it works', href: '#how' },
  { label: 'Services', href: '#services' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Market', href: '#market' },
  { label: 'Method', href: '#method' },
  { label: 'Check your asset', href: '#assess' },
  { label: 'Commitments', href: '#commitments' },
  { label: 'FAQ', href: '#faq' },
];
export const lang = { label: 'Español', href: '#es' };

export const hero = {
  kicker: 'Tokenization · Blockchain infrastructure',
  titleA: 'From asset to token,',
  titleB: 'and the infrastructure that holds it up',
  lead: 'We structure and build the issuance of tokenized assets under EU rules, and build the networks, nodes and custody they run on. One accountable team, with scope, timeline and price in writing.',
  primary: 'Book a feasibility call',
  secondary: 'Check your asset in 5 minutes',
  micro: '30 minutes. NDA available. No commitment.',
};

export const terms = [
  'ERC-3643', 'MiCA', 'MiFID II', 'Law 6/2023', 'ERIR registrars', 'DORA', 'Hyperledger Besu',
  'MPC custody', 'Appchains and rollups', 'Validators', '24x7 SRE',
];

export const mosaic = {
  kicker: 'From asset to token',
  titleA: 'Three moves,',
  titleB: 'from the real world to the ledger',
  lead: 'An asset goes into a legal vehicle, is divided into units with named holders, and lives on a network that someone runs every day. Pick a step below.',
  worksFor: 'Works for',
  weDo: 'We do:',
  steps: [
    { name: 'The asset', text: 'One asset, inside a legal vehicle.', we: 'Feasibility, the vehicle and the regulatory route.' },
    { name: 'The units', text: 'Divided into units. Each one a token with a holder.', we: 'Token design, investor onboarding and the register.' },
    { name: 'The network', text: 'On a network of nodes that someone runs every day.', we: 'Nodes, validators, custody and 24x7 operations.' },
  ],
  // The 3D stage draws these four, in this order (lib/stage-engine.ts).
  examples: [
    { label: 'Real estate', long: 'a building', short: 'building' },
    { label: 'A company', long: 'a company', short: 'company' },
    { label: 'A fund', long: 'a fund', short: 'fund' },
    { label: 'A loan', long: 'a loan', short: 'loan' },
  ],
  // Plain-language line under the stage; {example} becomes the chosen example.
  captions: [
    'Something of value, here {example}, is placed in a company set up only to hold it.',
    'Its ownership is split into equal digital pieces called tokens. Every token has a named owner.',
    'When a token changes hands, the transfer is written in a shared record that many computers keep identical.',
  ],
  labels: {
    asset: 'A real asset:',
    vehicle: 'Held by a company made just for it',
    share: '1 token = 1 equal share of the',
    record: 'Shared record',
    copies: '4 computers, 4 identical copies',
  },
  // Illustrative names and amounts, not real clients.
  holders: [
    { initials: 'AM', name: 'Ana', amount: '120 tokens' },
    { initials: 'PF', name: 'A pension fund', amount: '300 tokens' },
    { initials: 'BL', name: 'Ben', amount: '40 tokens' },
  ],
  wallets: [
    { initials: 'AM', label: "Ana's wallet" },
    { initials: 'BL', label: "Ben's wallet" },
  ],
  ledger: [
    { text: 'Ana → Ben · 40 tokens', when: 'Just now' },
    { text: 'Pension fund → Ana · 120 tokens', when: 'Earlier' },
  ],
};

export type IconName =
  | 'real-estate' | 'funds' | 'debt' | 'equity' | 'stablecoins' | 'structuring'
  | 'nodes' | 'validators' | 'private' | 'rollups' | 'custody' | 'sre';

export const lines = {
  kicker: 'Our ecosystem',
  titleA: 'Two lines of work,',
  titleB: 'one accountable team',
  lead: 'The people who design the issuance are the ones who answer for the network, the keys and the contracts the day after.',
  items: [
    {
      id: 'tokenization', tag: 'Line A', titleA: 'Asset', titleB: 'tokenization', more: 'See tokenization',
      intro: 'From feasibility to issuance and what comes after, with the regulatory route settled before any code is written.',
      services: [
        { icon: 'real-estate', title: 'Real estate tokenization', text: 'Equity or debt of a property vehicle, with automated income distribution.' },
        { icon: 'equity', title: 'Equity and cap table', text: 'Digital shares with an always-current cap table and controlled transfers.' },
        { icon: 'funds', title: 'Fund tokenization', text: 'Fund units on an on-chain register, to cut the cost of distribution and investor servicing.' },
        { icon: 'stablecoins', title: 'Stablecoins and e-money tokens', text: 'Technical and MiCA compliance design for EMT and ART issuers, alongside the licensed partner.' },
        { icon: 'debt', title: 'Debt and bonds', text: 'Debt issuances with programmed coupons and a register that meets the rules.' },
        { icon: 'structuring', title: 'Structuring and smart contracts', text: 'The regulatory route turned into token rules: ERC-3643, identity and audit.' },
      ],
    },
    {
      id: 'infrastructure', tag: 'Line B', titleA: 'Blockchain', titleB: 'infrastructure', more: 'See infrastructure',
      intro: 'Networks, nodes, custody and 24x7 operations for teams that issue, hold or build on blockchain.',
      services: [
        { icon: 'nodes', title: 'Dedicated nodes and RPC', text: 'Owned or managed nodes with a written SLA, with no reliance on shared endpoints.' },
        { icon: 'rollups', title: 'Appchains and rollups', text: 'We choose and deploy the stack based on settlement, cost and sovereignty.' },
        { icon: 'validators', title: 'Validators and non-custodial staking', text: 'We run the validators; withdrawal keys never leave your custody.' },
        { icon: 'custody', title: 'Custody, wallets and MPC', text: 'We integrate custody and signing policies for the issuer and its investors.' },
        { icon: 'private', title: 'Private and consortium networks', text: 'Permissioned Besu networks with governance, privacy and operations from day one.' },
        { icon: 'sre', title: 'Operations and 24x7 SRE', text: 'Alerting, runbooks, hard forks and on-call cover with signed response times.' },
      ],
    },
  ] as { id: string; tag: string; titleA: string; titleB: string; more: string; intro: string; services: { icon: IconName; title: string; text: string }[] }[],
};

export const layers = {
  kicker: 'Architecture',
  titleA: 'Five layers,',
  titleB: 'none left without an owner',
  lead: 'A tokenized issuance fails at the layer nobody looked at. We design all five together and write down who answers for each.',
  items: [
    { n: '05', title: 'Asset and legal vehicle', text: 'Issuing vehicle, documentation and registrar', group: 'tokenization' },
    { n: '04', title: 'Token and identity', text: 'ERC-3643, on-chain identity and transfer rules', group: 'tokenization' },
    { n: '03', title: 'Application', text: 'Investor portal, KYC, subscription and reporting', group: 'tokenization' },
    { n: '02', title: 'Custody and signing', text: 'MPC, signing policies and recovery', group: 'infrastructure' },
    { n: '01', title: 'Network and nodes', text: 'Public or private network, RPC and 24x7 on-call', group: 'infrastructure' },
  ],
};

export const facts = {
  kicker: 'Market',
  titleA: 'What is true today,',
  titleB: 'with a date and a source',
  lead: 'The industry quotes forecasts in the trillions. We prefer the figures that already exist, and saying where they come from.',
  // Check these figures before publishing.
  items: [
    { value: 41.07, decimals: 2, unit: 'bn', label: 'in tokenized real-world assets distributed on-chain, excluding stablecoins.', source: 'rwa.xyz, 12 Dec 2026' },
    { value: 278.8, decimals: 1, unit: 'bn', label: 'in stablecoins in circulation. They are the payment rail for a large share of tokenized issuances.', source: 'DefiLlama, 12 Dec 2026' },
    { value: 202, decimals: 0, unit: 'm', label: 'in tokenized real estate under active management. Far smaller than the story suggests, and worth knowing before you issue.', source: 'DefiLlama, 12 Dec 2026' },
  ],
  note: 'Since 1 July 2026, only entities authorised or enabled under MiCA may provide crypto-asset services in Spain: authorised providers, notified financial entities and EU providers with a passport. Tokenized securities follow a different route: MiFID II and Spanish Law 6/2023.',
};

export const method = {
  kicker: 'Method',
  titleA: 'Four phases,',
  titleB: 'each with a deliverable',
  lead: 'You can stop at the end of any phase and keep everything delivered. We take no percentage of the capital raised.',
  more: 'See the full method',
  phases: [
    { name: 'Feasibility', duration: '1 to 2 weeks', text: 'We understand the asset, the goal and the constraints, and tell you whether it makes sense to continue.', items: ['A workable legal route, checked with lawyers', 'Proposed architecture and the alternatives ruled out', 'Indicative timeline and cost range per phase'] },
    { name: 'Structure', duration: '4 to 8 weeks', text: 'We settle what the token is and who is involved. The legal side sets the calendar.', items: ['Vehicle structure and token rights', 'Choice of registrar and custodian', 'Signed technical specification'] },
    { name: 'Build', duration: '6 to 12 weeks', text: 'Contracts, portal and infrastructure, in your repositories, with reviews every two weeks.', items: ['Contracts tested and audited by a third party', 'Investor portal and integrations', 'Infrastructure deployed in your cloud'] },
    { name: 'Operations', duration: 'Ongoing', text: 'We support you through issuance and stay on to operate, or hand everything over to your team.', items: ['Supported issuance', 'Distributions, corporate actions and reporting', 'On-call cover and runbooks, or a documented handover'] },
  ],
};

export const assess = {
  kicker: 'Check your asset',
  titleA: 'Find out whether your asset is ready',
  titleB: 'for an issuance',
  lead: 'A quick read on whether an issuance makes sense now, and what is missing if it does not.',
  privacy: 'Calculated on this page. Nothing is sent.',
  // What a visitor gets from the check; shown under the lead, level with the bottom of the quiz card.
  points: [
    { n: '8', title: 'Questions', text: 'About five minutes, no sign-up.' },
    { n: '1', title: 'Clear result', text: 'Where you stand, straight away.' },
    { n: '→', title: 'What to fix first', text: 'The gaps your answers point to.' },
  ],
  questions: [
    { q: 'What do you want to tokenize?', o: [['A property or a portfolio', 0], ['A fund', 0], ['Debt', 0], ['Shares or units', 0], ['Something else', 0]], tip: '' },
    { q: 'Is the asset already inside its own legal vehicle?', o: [['Yes', 2], ['We are setting it up', 1], ['No', 0]], tip: 'Set up or adapt the vehicle that will be the issuer.' },
    { q: 'Do you have a legal adviser with securities experience?', o: [['Yes', 2], ['We are looking for one', 1], ['No', 0]], tip: 'Bring in a law firm with issuance experience: classifying the token is their call.' },
    { q: 'Who do you want to offer it to?', o: [['Professional or qualified investors', 2], ['Retail investors', 1], ['I do not know yet', 0]], tip: 'Define the investor type: it changes the documentation, the limits and the cost.' },
    { q: 'Have you identified investors?', o: [['Yes, with firm interest', 2], ['There is interest, no commitment', 1], ['Not yet', 0]], tip: 'Test demand before issuing: tokenizing does not create it.' },
    { q: 'How much do you want to raise?', o: [['More than 10 million euros', 2], ['Between 1 and 10 million', 1], ['Less than 1 million', 0]], tip: 'Check whether the fixed cost of structuring and issuing pays off at that amount.' },
    { q: 'Is the asset documentation up to date?', o: [['Yes: valuation, accounts and charges', 2], ['Partly', 1], ['No', 0]], tip: 'Bring valuation, accounts and charges up to date: it is the first thing any investor will ask for.' },
    { q: 'When do you want to issue?', o: [['In 3 to 9 months', 2], ['In under 3 months', 1], ['No date', 1]], tip: 'Adjust the calendar: a regulated issuance usually takes several months.' },
  ] as { q: string; o: [string, number][]; tip: string }[],
  results: [
    { min: 11, title: 'You have the basis for a feasibility call', text: 'The essentials are in place. The next step is to check the legal route and put a timeline and a cost on it.' },
    { min: 6, title: 'There is a basis, but pieces are missing', text: 'You can start with feasibility, knowing that part of the work will be closing the points below.' },
    { min: 0, title: 'It is still early to issue', text: 'It is worth resolving the points below first. If you like, we can go through them with you.' },
  ],
  disclaimer: 'Indicative result. This is not legal or investment advice.',
};

export const principles = {
  kicker: 'Commitments',
  titleA: 'What we put',
  titleB: 'in writing',
  items: [
    { title: 'Legal route before code', text: 'No smart contract is written until your lawyers and ours agree on what the token is: a security, a non-tradable company share or a crypto-asset.' },
    { title: 'Nothing ties you to us', text: 'Keys, contracts and repositories are yours from day one. If you change provider, you take everything with you, documented.' },
    { title: 'Fixed scope, timeline and price', text: 'Every phase has deliverables, a date and a price. No percentage of the capital raised.' },
  ],
  notTitle: 'What we do not do',
  not: [
    'We are not a regulated entity or a registrar: we work with those that are.',
    'We do not give legal or investment advice.',
    'We do not promise liquidity. Trading depends on demand and on the venue where the asset is admitted.',
  ],
};

export const faq = {
  kicker: 'Questions',
  titleA: 'What people ask',
  titleB: 'before starting',
  items: [
    { q: 'How much does it cost to tokenize an asset?', a: 'It depends on the asset type, on whether the issuance is regulated, and on how much infrastructure you already have. The feasibility call ends with a written cost range per phase.' },
    { q: 'Do I need a licence to issue?', a: 'It depends on what the token is. Securities held on a distributed ledger follow MiFID II and, in Spain, Law 6/2023, and need an entity responsible for the register (ERIR). Crypto-assets that are not financial instruments follow MiCA. We settle this with you and your lawyers in the first phase.' },
    { q: 'Will my token be liquid?', a: 'Tokenizing does not create liquidity on its own. We leave the asset ready to trade, bilaterally or on an authorised venue, and tell you what demand you can realistically expect.' },
    { q: 'Which network is it issued on?', a: 'The one that fits your investors, your custodian and your cost per transaction: a public network, a layer 2 or a private network. We sell none of them, and we justify the choice in writing.' },
    { q: 'Who holds the keys?', a: 'You or your custodian. We design the signing policies and recovery, but we do not hold issuance or withdrawal keys.' },
    { q: 'What happens if we stop working together?', a: 'You receive repositories, contracts, documentation, runbooks and access. It is in the contract from day one.' },
  ],
};

export const finalCta = {
  kicker: 'Let’s build together',
  titleA: 'Half an hour to find out',
  titleB: 'whether your issuance is viable',
  lead: 'You leave the call with a first view of the regulatory route, to check with your lawyers, an indicative timeline and a cost range. No commitment.',
  primary: 'Book a feasibility call',
  secondary: 'Request an infrastructure proposal',
  micro: '30 minutes. NDA available. No commitment.',
};

export const footer = {
  line: 'From asset to token, and the infrastructure that holds it up.',
  agency: ['How we work', 'Check your asset', 'Contact', 'Legal notice', 'Privacy'],
  legal: '© 2026 Trinto. Trinto is a technology company. It is not a regulated entity or an ERIR, and it does not give legal or investment advice. Regulated issuances are carried out together with authorised entities.',
};
