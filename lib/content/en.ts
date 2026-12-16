// English copy for every page. lib/content/es.ts has the same shape (TypeScript checks it), so the two stay in step.
// Headings carry no full stop. Service pages: lib/services.ts. Service names and summaries: lib/catalog.ts.

export const en = {
  htmlLang: 'en',
  ogLocale: 'en_GB',
  switchTo: 'Español',
  numberLocale: 'en-GB',

  brand: {
    name: 'Trinto',
    tagline: 'Asset tokenization & blockchain infrastructure',
    email: '[YOUR EMAIL]',
  },

  seo: {
    title: 'Trinto · Asset tokenization & blockchain infrastructure',
    description: 'We structure and build the issuance of tokenized assets under EU rules, and build the networks, nodes and custody they run on.',
  },

  // Header links, one per home-page section, in page order.
  nav: [
    { label: 'How it works', id: 'how' },
    { label: 'Services', id: 'services' },
    { label: 'Architecture', id: 'architecture' },
    { label: 'Market', id: 'market' },
    { label: 'Method', id: 'method' },
    { label: 'Check your asset', id: 'assess' },
    { label: 'Commitments', id: 'commitments' },
    { label: 'FAQ', id: 'faq' },
  ],

  // Short labels used inside components.
  ui: {
    skip: 'Skip to content',
    sections: 'Sections',
    menu: 'Menu',
    close: 'Close',
    navCta: 'Feasibility call',
    scrollHint: 'Scroll to build',
    builtAround: 'Built around',
    tickerLabel: 'Standards and technology we work with',
    prevService: 'Previous service',
    nextService: 'Next service',
    servicesOf: 'services',
    stepsLabel: 'The three steps',
    phasesLabel: 'Phases',
    phase: 'Phase',
    whatYouGet: 'What you get',
    layersLabel: 'Five glass layers: three for tokenization, two for infrastructure',
    groupA: 'Tokenization',
    groupB: 'Infrastructure',
    source: 'Source',
    quiz: {
      progress: 'Question {n} of {t}',
      next: 'Next',
      back: 'Back',
      see: 'See result',
      again: 'Start again',
      result: 'Your result',
      gaps: 'What is worth resolving',
      noGaps: 'We see no gaps in your answers.',
      cta: 'Book a feasibility call',
    },
  },

  hero: {
    kicker: 'Tokenization · Blockchain infrastructure',
    titleA: 'From asset to token,',
    titleB: 'and the infrastructure that holds it up',
    lead: 'We structure and build the issuance of tokenized assets under EU rules, and build the networks, nodes and custody they run on. One accountable team, with scope, timeline and price in writing.',
    primary: 'Book a feasibility call',
    secondary: 'Check your asset in 5 minutes',
    micro: '30 minutes. NDA available. No commitment.',
  },

  terms: [
    'ERC-3643', 'MiCA', 'MiFID II', 'Law 6/2023', 'ERIR registrars', 'DORA', 'Hyperledger Besu',
    'MPC custody', 'Appchains and rollups', 'Validators', '24x7 SRE',
  ],

  mosaic: {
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
    // `share` + `short` reads "1 token = 1 equal share of the building".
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
  },

  lines: {
    kicker: 'Our ecosystem',
    titleA: 'Two lines of work,',
    titleB: 'one accountable team',
    lead: 'The people who design the issuance are the ones who answer for the network, the keys and the contracts the day after.',
    // The cards under each line come from lib/catalog.ts.
    items: [
      { id: 'tokenization', tag: 'Line A', titleA: 'Asset', titleB: 'tokenization', more: 'See tokenization', intro: 'From feasibility to issuance and what comes after, with the regulatory route settled before any code is written.' },
      { id: 'infrastructure', tag: 'Line B', titleA: 'Blockchain', titleB: 'infrastructure', more: 'See infrastructure', intro: 'Networks, nodes, custody and 24x7 operations for teams that issue, hold or build on blockchain.' },
    ] as { id: 'tokenization' | 'infrastructure'; tag: string; titleA: string; titleB: string; more: string; intro: string }[],
  },

  layers: {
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
  },

  facts: {
    kicker: 'Market',
    titleA: 'What is true today,',
    titleB: 'with a date and a source',
    lead: 'The industry quotes forecasts in the trillions. We prefer the figures that already exist, and saying where they come from.',
    // Check these figures before publishing. Shown as prefix + number + unit.
    items: [
      { value: 41.07, decimals: 2, prefix: '$', unit: 'bn', label: 'in tokenized real-world assets distributed on-chain, excluding stablecoins.', source: 'rwa.xyz, 12 Dec 2026', href: 'https://app.rwa.xyz/' },
      { value: 278.8, decimals: 1, prefix: '$', unit: 'bn', label: 'in stablecoins in circulation. They are the payment rail for a large share of tokenized issuances.', source: 'DefiLlama, 12 Dec 2026', href: 'https://defillama.com/stablecoins' },
      { value: 202, decimals: 0, prefix: '$', unit: 'm', label: 'in tokenized real estate under active management. Far smaller than the story suggests, and worth knowing before you issue.', source: 'DefiLlama, 12 Dec 2026', href: 'https://defillama.com/rwa/category/real-estate' },
    ],
    note: 'Since 1 July 2026, only entities authorised or enabled under MiCA may provide crypto-asset services in Spain: authorised providers, notified financial entities and EU providers with a passport. Tokenized securities follow a different route: MiFID II and Spanish Law 6/2023.',
  },

  method: {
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
  },

  assess: {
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
  },

  principles: {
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
  },

  faq: {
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
  },

  finalCta: {
    kicker: 'Let’s build together',
    titleA: 'Half an hour to find out',
    titleB: 'whether your issuance is viable',
    lead: 'You leave the call with a first view of the regulatory route, to check with your lawyers, an indicative timeline and a cost range. No commitment.',
    primary: 'Book a feasibility call',
    secondary: 'Request an infrastructure proposal',
    micro: '30 minutes. NDA available. No commitment.',
  },

  footer: {
    line: 'From asset to token, and the infrastructure that holds it up.',
    company: 'Company',
    links: { method: 'How we work', assess: 'Check your asset', contact: 'Contact', legal: 'Legal notice', privacy: 'Privacy' },
    legal: 'Trinto is a technology company. It is not a regulated entity or an ERIR, and it does not give legal or investment advice. Regulated issuances are carried out together with authorised entities.',
  },

  // The pages behind the links (from the V0 site).
  pages: {
    tokenization: {
      seo: { title: 'Asset tokenization · Trinto', description: 'From feasibility to issuance and operations: real estate, funds, debt, equity and e-money, with the regulatory route settled before anything is built.' },
      kicker: 'Line A · Asset tokenization',
      titleA: 'Tokenization with the legal route settled',
      titleB: 'before any code is written',
      lead: 'We structure the vehicle with your lawyers, build the tokens with their transfer rules, and leave the register, distributions and investor portal running. We do not sell a platform: we choose the one that fits with you.',
      primary: 'Book a feasibility call',
      secondary: 'Check your asset in 5 minutes',
      micro: '30 minutes. NDA available. No commitment.',
      listTitle: 'Six services, depending on the asset and where you are',
      tableTitle: 'Which rules apply depends on what the token is',
      tableLead: 'It is the first decision and the one that most affects cost and calendar. We make it with you and your lawyers.',
      tableCols: ['If the token is', 'Rules', 'What it requires'],
      table: [
        ['A security: shares or debt', 'MiFID II and Spanish Law 6/2023', 'An entity responsible for the register (ERIR) and, depending on the offer, a prospectus or an exemption.'],
        ['A crypto-asset that is not a financial instrument', 'MiCA', 'A white paper and authorised service providers.'],
        ['E-money or asset-referenced', 'MiCA, EMT and ART titles', 'EMT: a credit institution or e-money institution. ART: an issuer authorised under MiCA, or a credit institution.'],
      ],
      faqTitle: 'Before you start',
      faq: [
        { q: 'Do you work with one specific platform?', a: 'No. We recommend the platform, registrar and custodian for your case and justify it in writing. We take no commission from any of them.' },
        { q: 'Can you be our registrar?', a: 'No. That role belongs to regulated entities. We help you choose one and integrate with it.' },
        { q: 'How long does it take?', a: 'A technical pilot takes weeks. A regulated issuance takes months, and the legal side sets the calendar. In the feasibility call we give you an indicative timeline for your case.' },
        { q: 'And after issuance?', a: 'We run distributions, corporate actions and reporting with you, or hand everything over to your team with documentation.' },
      ],
      finalTitleA: 'Half an hour to find out',
      finalTitleB: 'whether your issuance is viable',
    },
    infrastructure: {
      seo: { title: 'Blockchain infrastructure · Trinto', description: 'Nodes, validators, private networks, rollups, custody and 24x7 operations. With a written scope, and your keys and repositories always in your hands.' },
      kicker: 'Line B · Blockchain infrastructure',
      titleA: 'Blockchain infrastructure',
      titleB: 'your risk team can sign off',
      lead: 'We design, deploy and run nodes, validators, private networks and rollups in your own cloud. Keys, repositories and runbooks are yours from day one.',
      primary: 'Request a proposal',
      secondary: 'Talk to an engineer',
      micro: 'NDA available. No access to your withdrawal or admin keys.',
      listTitle: 'Six services, from the node to the on-call rota',
      tableTitle: 'Who owns what, in writing',
      tableLead: 'It is the first thing a risk team asks and the thing almost no provider answers on its website.',
      tableCols: ['Item', 'Owner', 'Our access'],
      table: [
        ['Withdrawal and admin keys', 'You or your custodian', 'None. We design the signing policy.'],
        ['Validator signing keys', 'You', 'Operational use inside your environment, logged.'],
        ['Cloud accounts and infrastructure', 'You', 'Delegated, logged and revocable.'],
        ['Repositories, configuration and runbooks', 'You', 'We work in your repositories.'],
        ['Monitoring and logs', 'You', 'Read-only by default.'],
      ],
      faqTitle: 'Before you start',
      faq: [
        { q: 'Where is it deployed?', a: 'In your cloud or your data centres, in the region you choose. We do not resell infrastructure of our own.' },
        { q: 'What if we change provider?', a: 'You keep everything: repositories, configuration, snapshots, runbooks and logs. The handover is described in the contract.' },
        { q: 'Do you offer a service level agreement?', a: 'Yes, signed and with response times agreed for your case. We do not publish generic percentages.' },
        { q: 'How do you fit with DORA?', a: 'If you are a financial entity, we are one of your technology providers. We supply the documentation, access logs and exit plan your third-party framework needs.' },
      ],
      finalTitleA: 'Tell us what you need to run',
      finalTitleB: 'and we will come back with a phased proposal',
    },
    method: {
      seo: { title: 'How we work · Trinto', description: 'Four phases with fixed deliverables, dates and prices. What you get in each, what you keep if we stop, and what we do not do.' },
      kicker: 'How we work',
      titleA: 'Four phases,',
      titleB: 'each with deliverables, a date and a price',
      lead: 'You can stop at the end of any phase and keep everything delivered. We take no percentage of the capital raised.',
      handoverTitle: 'What you keep if we stop',
      handover: ['Repositories with all the code and its history', 'Contracts deployed from your keys, with the audit report', 'Architecture and decision records', 'Operations and incident runbooks', 'Access, credentials and infrastructure configuration'],
      notTitle: 'What we do not do',
      not: ['We are not a regulated entity or a registrar: we work with those that are.', 'We do not give legal or investment advice.', 'We do not promise liquidity or returns.', 'We do not hold your keys.'],
      finalTitleA: 'Start with',
      finalTitleB: 'the feasibility phase',
      primary: 'Book a feasibility call',
      micro: '30 minutes. NDA available. No commitment.',
    },
    assess: {
      seo: { title: 'Check your asset · Trinto', description: 'Eight questions to find out whether your asset is ready for a tokenized issuance and what is missing. The result is immediate and is not sent anywhere.' },
    },
    contact: {
      seo: { title: 'Contact · Trinto', description: 'Book a feasibility call or request an infrastructure proposal. We reply with a first view, an indicative timeline and a cost range.' },
      kicker: 'Contact',
      titleA: 'Tell us what you want',
      titleB: 'to issue or run',
      lead: 'You leave the first conversation with a first view of the regulatory route, to check with your lawyers, an indicative timeline and a cost range. If we are not a fit, we will say so.',
      fields: { name: 'Name', email: 'Work email', company: 'Company', need: 'What you need', message: 'Tell us about the case', consent: 'I agree that Trinto may use this data to reply to my enquiry, as described in the' },
      // Values sent with the form; the labels are what the visitor sees.
      needs: [
        { value: 'tokenization', label: 'Tokenization' },
        { value: 'infrastructure', label: 'Infrastructure' },
        { value: 'both', label: 'Both' },
        { value: 'unsure', label: 'Not sure yet' },
      ],
      placeholder: 'Which asset or infrastructure, where you are today, and when you need it.',
      optional: 'optional',
      submit: 'Send',
      sending: 'Sending…',
      sent: 'Received. We will reply to this address.',
      failed: 'It could not be sent. Write to us at',
      offline: 'The form is not connected to a sending service yet. In the meantime, write to us at',
      aside: ['NDA available before the first call.', 'We do not ask for access to keys or systems to assess your case.', 'You talk to the people who will do the work.'],
      mail: 'Or write to us directly at',
    },
    legal: {
      seo: { title: 'Legal notice · Trinto', description: 'Trinto legal notice.' },
      title: 'Legal notice',
      warn: 'Template pending review by a lawyer. The details in square brackets must be completed before publishing.',
      blocks: [
        ['Site owner', '[Company name], tax ID [number], registered office at [address]. Registered at the Commercial Registry of [city], [registration details]. Contact: [email].'],
        ['Activity', 'Trinto provides technology services for the design, development and operation of systems based on distributed ledgers. It is not a regulated entity, it is not an entity responsible for the registration of securities, and it does not give legal, tax or investment advice.'],
        ['Content', 'The information on this site is general and is not an offer of securities or crypto-assets, nor an investment recommendation. Market figures state their source and date and may have changed.'],
        ['Intellectual property', 'The text, design and code of this site belong to its owner or are used under licence. [Terms of use].'],
        ['Governing law', '[Governing law and jurisdiction].'],
      ] as [string, string][],
    },
    privacy: {
      seo: { title: 'Privacy · Trinto', description: 'Trinto privacy policy.' },
      title: 'Privacy',
      warn: 'Template pending review by a lawyer. The details in square brackets must be completed before publishing.',
      blocks: [
        ['Controller', '[Company name], [tax ID], [address]. Privacy contact: [email].'],
        ['What data we process', 'What you send in the contact form: name, email, company and the content of your message. The assessment questionnaire is calculated in your browser and does not send us your answers.'],
        ['Purpose and legal basis', 'To reply to your enquiry, based on your consent and on taking steps at your request before entering into a contract.'],
        ['Retention and processors', '[Retention period]. [Providers that process data on behalf of the controller, such as the form delivery service and hosting].'],
        ['Your rights', 'You can request access, rectification, erasure, objection, restriction and portability by writing to [email], and lodge a complaint with the Spanish Data Protection Agency.'],
        ['Cookies and local storage', 'This site uses no tracking cookies and stores nothing in your browser.'],
      ] as [string, string][],
    },
  },

  // Section labels on the service pages.
  service: {
    audience: 'Who it is for',
    deliverables: 'What we deliver',
    phases: 'Process and indicative timelines',
    ownership: 'Who owns what',
    ownershipCols: ['Item', 'Owner', 'Note'],
    notFit: 'When we are not a fit',
    faq: 'Frequently asked questions',
    related: 'Other services in',
    secondary: 'Talk to an engineer',
  },
};

export type Content = typeof en;
