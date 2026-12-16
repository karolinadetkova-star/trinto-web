// Content of each service page, per language. Converted from the V0 site (src/content/services/<lang>/<key>.yaml).
// Keys match lib/catalog.ts.

export type ServiceData = {
  seo: { title: string; description: string };
  hero: { title: string; lead: string };
  audience: string[];
  problem: { title: string; points: string[] };
  deliverables: { title: string; text: string }[];
  diagram: { caption: string; steps: { label: string; note: string }[] };
  phases: { name: string; duration: string; text: string }[];
  route: { title: string; intro: string; items: { term: string; text: string }[] };
  ownership: { item: string; owner: string; note: string }[];
  notFit: string[];
  faq: { q: string; a: string }[];
  cta: { title: string; label: string; micro: string };
};

export const services: Record<'en' | 'es', Record<string, ServiceData>> = {
  "en": {
    "custody": {
      "seo": {
        "title": "Custody, wallets and MPC · Trinto",
        "description": "We help you choose and integrate custody, wallets and signing policies for issuer and investors. We are not a custodian: the keys stay yours."
      },
      "hero": {
        "title": "Keys under your control, with signing policies that hold",
        "lead": "We do not hold assets or keys. We help you decide who keeps them, how each transaction is signed and what happens when someone loses access, and we integrate it with your issuance, your portal and your systems."
      },
      "audience": [
        "Issuers of tokenized assets",
        "Asset managers, banks and fintechs",
        "Platforms with end investors",
        "Protocol and corporate treasuries"
      ],
      "problem": {
        "title": "Who signs, within what limits, and what happens if someone is missing",
        "points": [
          "Custody gets chosen last, in a hurry, and it constrains the network, the token standard and the investor experience.",
          "Issuance keys end up on one person's laptop. The day that person is away, operations stop.",
          "Investors do not want to manage a seed phrase, but you cannot hold their keys yourself without the authorisation the rules require.",
          "Nobody tests access recovery until it is needed, and by then it is an incident."
        ]
      },
      "deliverables": [
        {
          "title": "Custody model",
          "text": "Self-custody, an authorised custodian or a mixed scheme, compared for your issuance and your investors, with a reasoned recommendation."
        },
        {
          "title": "Provider selection",
          "text": "Criteria, questions and an evaluation of candidates, done with you. The decision and the contract with the custodian are yours."
        },
        {
          "title": "Signing policies",
          "text": "Who approves what, with which thresholds, limits and time windows. Written down and configured in the chosen tool."
        },
        {
          "title": "Technical integration",
          "text": "Connecting custody or the signing scheme to your contracts, your investor portal and your internal systems."
        },
        {
          "title": "Investor wallets",
          "text": "Onboarding with no seed phrase using ERC-4337 smart accounts, where it fits your custody model. EIP-7702 adds those features to existing accounts, which keep their key."
        },
        {
          "title": "Rehearsed recovery",
          "text": "Procedures for lost access, a departing signer and key rotation, tested before going live."
        }
      ],
      "diagram": {
        "caption": "From the custody model to the first signature in production",
        "steps": [
          {
            "label": "Model",
            "note": "Who keeps the issuer's keys and the investors' keys."
          },
          {
            "label": "Provider",
            "note": "Candidates assessed against your criteria and your regulator."
          },
          {
            "label": "Policies",
            "note": "Signers, thresholds and limits, written down and configured."
          },
          {
            "label": "Integration",
            "note": "Contracts, portal and systems connected to the signing scheme."
          },
          {
            "label": "Rehearsal",
            "note": "Recovery and rotation tested before you operate."
          }
        ]
      },
      "phases": [
        {
          "name": "Assessment",
          "duration": "1 to 2 weeks",
          "text": "We review which assets, transactions and people are involved. You leave with a recommended custody model."
        },
        {
          "name": "Selection",
          "duration": "2 to 4 weeks",
          "text": "We assess providers with you. The calendar depends on their onboarding processes, not ours."
        },
        {
          "name": "Integration",
          "duration": "4 to 8 weeks",
          "text": "Policies, connection to contracts and portal, and testing in a staging environment."
        },
        {
          "name": "Go-live",
          "duration": "1 to 2 weeks",
          "text": "Key ceremony, recovery rehearsal and a documented handover."
        }
      ],
      "route": {
        "title": "Technical and compliance decisions, in plain terms",
        "intro": "Each custody option splits control and responsibility differently. We settle it with you and your advisers before integrating anything.",
        "items": [
          {
            "term": "Regulated custody",
            "text": "Since 1 July 2026, anyone providing crypto-asset custody services in Spain must be authorised or enabled under MiCA. We are not, and do not intend to be: we integrate those who are."
          },
          {
            "term": "MPC and multisig",
            "text": "MPC splits signing across several parties so that no complete key ever exists. Multisig requires several keys on-chain. We choose based on the network, the cost and the audit trail you need."
          },
          {
            "term": "Account abstraction",
            "text": "With ERC-4337 an account can carry its own rules: recovery, limits, or fees paid by a third party, so the investor does not depend on a seed phrase. EIP-7702 brings those features to existing accounts, which keep their key."
          },
          {
            "term": "Recovery",
            "text": "For tokenized securities on ERC-3643, the issuer's agent can reissue to a new address after verifying the holder. The procedure is defined and documented alongside custody."
          },
          {
            "term": "Segregation of duties",
            "text": "Whoever proposes a transaction does not approve it alone. The policies mirror your internal controls and leave a trail for audit."
          }
        ]
      },
      "ownership": [
        {
          "item": "Issuance and treasury keys",
          "owner": "You or your custodian",
          "note": "They never pass through us."
        },
        {
          "item": "Investor keys",
          "owner": "Investor or custodian",
          "note": "Depending on the model you choose."
        },
        {
          "item": "Contract with the custodian",
          "owner": "You",
          "note": "You negotiate and sign it. We support the evaluation."
        },
        {
          "item": "Signing policies",
          "owner": "You",
          "note": "We design them with you. You approve any change."
        },
        {
          "item": "Integration code",
          "owner": "You",
          "note": "In your repository, with documentation and tests."
        }
      ],
      "notFit": [
        "If you want someone to hold your assets. For that you need an authorised custodian, and we will help you choose one.",
        "If there are not at least two people in your organisation willing to be signers.",
        "If you want to skip investor verification to make onboarding simpler."
      ],
      "faq": [
        {
          "q": "Does Trinto hold assets?",
          "a": "No. We do not hold assets or keys, and we are not an authorised custody provider. We design the scheme, integrate the provider you choose and step out of the signing flow."
        },
        {
          "q": "MPC or multisig?",
          "a": "It depends on the network, the volume of transactions and what your auditor asks for. MPC tends to be more flexible across networks; multisig keeps the rules visible on-chain. Sometimes they are combined."
        },
        {
          "q": "Can investors use their own wallet?",
          "a": "Yes, if your model allows it. For tokenized securities the address has to be verified and admitted, whether it is self-custodied or held with a custodian."
        },
        {
          "q": "What happens if an investor loses access?",
          "a": "It depends on the model. With a custodian, their recovery process handles it. With self-custody and ERC-3643, the issuer can reissue to a new address after verifying identity. We leave it written down and rehearsed."
        },
        {
          "q": "Do you have access to our keys during the project?",
          "a": "No. We work in staging environments and with read-only access in production. Your team runs the key ceremonies with our guidance."
        }
      ],
      "cta": {
        "title": "Do you know who can sign on your behalf today?",
        "label": "Review your custody setup",
        "micro": "NDA available. No access to your keys."
      }
    },
    "debt": {
      "seo": {
        "title": "Tokenized debt and bonds · Trinto",
        "description": "Debt issuances on a distributed register: programmed coupons, an always-current bondholder register, and the regulatory route settled before we build."
      },
      "hero": {
        "title": "Your debt issuance, with coupons and a register nobody reconciles",
        "lead": "Bonds, commercial paper or loans represented as tokens with rules. We structure the issuance with your advisers, program coupons and redemption, and keep the bondholder register current with no reconciliation."
      },
      "audience": [
        "Companies that fund themselves with bonds or commercial paper",
        "Banks and placement agents",
        "Private credit platforms",
        "Debt fund managers"
      ],
      "problem": {
        "title": "Issuing a small amount of debt costs almost as much as a large one",
        "points": [
          "The fixed costs of a traditional issuance rule out mid-sized amounts and short maturities.",
          "Every coupon payment runs through a chain of agents, each keeping its own list of holders.",
          "Knowing who holds what on a given date means asking third parties for data and waiting.",
          "And your finance director will ask why do it this way, and the answer has to be a saving you can measure."
        ]
      },
      "deliverables": [
        {
          "title": "Feasibility report",
          "text": "A workable legal route, a recommended structure, a timeline and a cost range compared with a traditional issuance. If it is neither cheaper nor faster, we say so here."
        },
        {
          "title": "Terms in code",
          "text": "Nominal, coupon, schedule, redemption and maturity written into the contract exactly as they appear in the issuance document."
        },
        {
          "title": "A token with rules",
          "text": "An ERC-3643 contract with bondholder identity, an allowlist and transfer limits. Audited before issuance."
        },
        {
          "title": "Subscription and settlement",
          "text": "Investor onboarding, identity checks and delivery versus payment, using the payment method your structure allows."
        },
        {
          "title": "Coupons and redemption",
          "text": "Scheduled payments to the holders registered on the record date, with a report for treasury and accounts."
        },
        {
          "title": "Register and reporting",
          "text": "A bondholder list you can query for any date, and the reports the auditor, registrar and supervisor ask for."
        }
      ],
      "diagram": {
        "caption": "From the issuance document to the coupon payment",
        "steps": [
          {
            "label": "Issuer",
            "note": "Sets amount, coupon and maturity with its advisers."
          },
          {
            "label": "Issuance",
            "note": "The debt is represented as tokens carrying those terms."
          },
          {
            "label": "Subscription",
            "note": "Admitted investors pay and receive their securities."
          },
          {
            "label": "Coupon",
            "note": "Paid to whoever is on the register on the record date."
          },
          {
            "label": "Maturity",
            "note": "Principal is repaid and the securities are cancelled."
          }
        ]
      },
      "phases": [
        {
          "name": "Feasibility",
          "duration": "2 weeks",
          "text": "We review amount, maturity and intended investors. You leave with a route and a cost range."
        },
        {
          "name": "Structure",
          "duration": "4 to 8 weeks",
          "text": "Issuance document with your advisers and the choice of regulated partners. The legal side sets the calendar."
        },
        {
          "name": "Build",
          "duration": "6 to 10 weeks",
          "text": "Contracts, subscription flow and payments. External audit before issuance."
        },
        {
          "name": "Issuance and operations",
          "duration": "Until maturity",
          "text": "Technical support for issuance, coupons, reporting and redemption. Placement is done by the authorised firm."
        }
      ],
      "route": {
        "title": "The regulatory route, in plain terms",
        "intro": "Tradable debt is a financial instrument whether or not it is tokenized. What changes is where it is registered.",
        "items": [
          {
            "term": "Security",
            "text": "Tradable bonds and commercial paper are financial instruments. MiFID II and Spanish Law 6/2023 apply, not MiCA."
          },
          {
            "term": "Registrar",
            "text": "Every issuance on a distributed register appoints an entity responsible for the register (ERIR). It must be a regulated entity, which we are not: we work with one."
          },
          {
            "term": "Prospectus",
            "text": "Offering securities to the public requires a prospectus unless an exemption applies by amount or investor type. Your legal adviser assesses it and we adapt the issuance to that decision."
          },
          {
            "term": "Placement",
            "text": "If the issuance is placed with investors, the placement is carried out by a firm authorised to do so."
          },
          {
            "term": "Later trading",
            "text": "For unlisted securities, transfers are bilateral. Trading on a venue needs an authorised infrastructure, within the limits of the DLT Pilot Regime."
          }
        ]
      },
      "ownership": [
        {
          "item": "Debt and payment obligations",
          "owner": "Issuer",
          "note": "Nothing changes compared with a traditional issuance."
        },
        {
          "item": "Bondholder register",
          "owner": "ERIR",
          "note": "Kept by the entity appointed in the issuance."
        },
        {
          "item": "Smart contracts",
          "owner": "Issuer",
          "note": "Deployed from its keys. Code and audit handed over."
        },
        {
          "item": "Issuance and payment keys",
          "owner": "Issuer or its custodian",
          "note": "We design the signing policy and do not hold them."
        },
        {
          "item": "Portal and repositories",
          "owner": "Issuer",
          "note": "Code, documentation and access, ready to hand over."
        }
      ],
      "notFit": [
        "If it is a single large issuance that you already place well the traditional way.",
        "If you do not yet have a legal adviser or identified investors.",
        "If the plan depends on an active secondary market from day one."
      ],
      "faq": [
        {
          "q": "Is it cheaper than a traditional issuance?",
          "a": "It depends on the amount, the maturity and whether you will issue again. The saving is usually in the servicing afterwards and in later issuances, not in the first one. We work it out during feasibility."
        },
        {
          "q": "What currency are coupons paid in?",
          "a": "Euros by bank transfer, or an e-money token from an authorised issuer. It depends on your structure and on what your investors accept."
        },
        {
          "q": "What if an investor loses their keys?",
          "a": "The ERC-3643 standard lets the issuance agent recover or reissue the securities once the holder is verified. The procedure is written down before issuance."
        },
        {
          "q": "Can bondholders sell before maturity?",
          "a": "They can transfer to other admitted investors, within the token's rules. Whether there is a buyer depends on demand, and nobody can guarantee that."
        },
        {
          "q": "Does it work for a commercial paper programme?",
          "a": "Yes, and that is where it shows most: terms change little between issuances and the structure is reused."
        }
      ],
      "cta": {
        "title": "Could your next debt issuance be done this way?",
        "label": "Review my debt issuance",
        "micro": "30 minutes. NDA available. No commitment."
      }
    },
    "equity": {
      "seo": {
        "title": "Tokenized equity and cap table · Trinto",
        "description": "Digital shares with an always-current cap table, controlled transfers and corporate actions without spreadsheets. With the legal route settled first."
      },
      "hero": {
        "title": "A cap table that is the register, not a copy of it",
        "lead": "Shares represented as tokens with transfer rules. Every capital increase, every sale and every incentive plan updates the cap table as it happens, with no spreadsheets to reconcile afterwards."
      },
      "audience": [
        "Growing companies with many shareholders",
        "Companies preparing a funding round",
        "Law firms and company secretaries",
        "Private company investment platforms"
      ],
      "problem": {
        "title": "The cap table lives in a spreadsheet nobody dares to touch",
        "points": [
          "After several rounds, convertible notes and incentive plans, the correct version of the cap table depends on who opened it last.",
          "Every transfer between shareholders means checking agreements, pre-emption rights and lock-ups by hand.",
          "Calling a meeting or paying a dividend starts with rebuilding who is a shareholder today.",
          "And investors ask for a reliable snapshot of their position that takes days to prepare."
        ]
      },
      "deliverables": [
        {
          "title": "Feasibility report",
          "text": "Whether your company type and agreements allow shares to be held on a distributed register, by which route, on what timeline and at what cost range. If the company form has to change first, we say so here."
        },
        {
          "title": "Agreements turned into rules",
          "text": "Pre-emption, drag-along, tag-along and lock-ups converted into conditions the token checks before every transfer."
        },
        {
          "title": "Shares with rules",
          "text": "An ERC-3643 contract with shareholder identity, an allowlist and share classes. Audited before issuance."
        },
        {
          "title": "Live cap table",
          "text": "A view that is the register itself, with positions by shareholder, by class and as of any date."
        },
        {
          "title": "Corporate actions",
          "text": "Capital increases, conversions, incentive plans with their vesting schedule, dividends and attendance lists for meetings."
        },
        {
          "title": "Shareholder portal",
          "text": "Each shareholder sees their position and documents, and signs what they need to, under your brand."
        }
      ],
      "diagram": {
        "caption": "From the deed to a register that keeps itself current",
        "steps": [
          {
            "label": "Company",
            "note": "Its articles and agreements define the rules."
          },
          {
            "label": "Issuance",
            "note": "Shares are represented as tokens, by class."
          },
          {
            "label": "Shareholders",
            "note": "They are identified and receive their position."
          },
          {
            "label": "Transfer",
            "note": "The token checks agreements and lock-ups before executing it."
          },
          {
            "label": "Cap table",
            "note": "Current as it happens, with no manual steps."
          }
        ]
      },
      "phases": [
        {
          "name": "Feasibility",
          "duration": "2 weeks",
          "text": "We review company form, articles and agreements. You leave with a route and a cost range."
        },
        {
          "name": "Structure",
          "duration": "4 to 8 weeks",
          "text": "Corporate resolutions, documentation with your lawyers, and the registrar. The legal side sets the calendar."
        },
        {
          "name": "Build",
          "duration": "6 to 10 weeks",
          "text": "Contracts, shareholder portal and migration of the current cap table. External audit before issuance."
        },
        {
          "name": "Issuance and operations",
          "duration": "Ongoing",
          "text": "Shareholder onboarding, rounds and corporate actions. Or a full handover to your team."
        }
      ],
      "route": {
        "title": "The regulatory route, in plain terms",
        "intro": "What is possible depends mostly on the company form. That is why we look at it first.",
        "items": [
          {
            "term": "Shares",
            "text": "Shares are securities. In Spain they can be held on a distributed register under Law 6/2023, with an entity responsible for the register (ERIR). MiFID II applies, not MiCA."
          },
          {
            "term": "Units in a Spanish S.L.",
            "text": "They are not tradable securities, and transferring them has formal requirements of its own. A supporting digital register is possible, but its legal reach is different. Your lawyer assesses it before you decide."
          },
          {
            "term": "Articles and agreements",
            "text": "Holding shares on a distributed register, and the transfer rules, must be set out in the company's resolutions. The token applies what was agreed and does not replace it."
          },
          {
            "term": "Offering to investors",
            "text": "Raising capital from third parties may require a prospectus or rely on an exemption, and placement is carried out by an authorised firm."
          },
          {
            "term": "Shareholder identification",
            "text": "Identity and source-of-funds checks for every new shareholder, built into onboarding."
          }
        ]
      },
      "ownership": [
        {
          "item": "Company and shares",
          "owner": "Company and shareholders",
          "note": "Nothing changes in who owns what."
        },
        {
          "item": "Shareholder register",
          "owner": "ERIR",
          "note": "Kept by the entity appointed in the issuance."
        },
        {
          "item": "Smart contracts",
          "owner": "Company",
          "note": "Deployed from its keys. Code and audit handed over."
        },
        {
          "item": "Issuance keys",
          "owner": "Company or its custodian",
          "note": "We design the signing policy and do not hold them."
        },
        {
          "item": "Portal and repositories",
          "owner": "Company",
          "note": "Code, documentation and access, ready to hand over."
        }
      ],
      "notFit": [
        "If you have a handful of shareholders and the cap table changes once a year.",
        "If the shareholder agreements are in dispute or unsigned. Fix that first.",
        "If what you want is for the shares to be listed or to have a market right away."
      ],
      "faq": [
        {
          "q": "Does it work for a Spanish S.L.?",
          "a": "With limits. Units in an S.L. are not tradable securities and their transfer has its own formalities. During feasibility we work out with your lawyer whether a supporting register is enough or another company form makes more sense."
        },
        {
          "q": "Does it replace the shareholder register book?",
          "a": "It depends on the structure. When shares are held on a distributed register with an ERIR, that register is the authoritative one. In other cases it works as a management tool alongside the book."
        },
        {
          "q": "How are employee options handled?",
          "a": "The plan and its vesting schedule are programmed into the contract. Each employee sees what has vested and what has not, and conversion updates the cap table."
        },
        {
          "q": "Will shareholders be able to sell?",
          "a": "They can transfer to admitted buyers, and only if the agreements are met. Whether there is a buyer depends on demand, and nobody can guarantee that."
        },
        {
          "q": "What about the cap table we already have?",
          "a": "It is migrated. We rebuild the history with your company secretary or law firm, you validate it, and from then on the register is the only version."
        }
      ],
      "cta": {
        "title": "Will your cap table hold up through the next round?",
        "label": "Review my cap table",
        "micro": "30 minutes. NDA available. No commitment."
      }
    },
    "funds": {
      "seo": {
        "title": "Fund tokenization · Trinto",
        "description": "We move your fund's units onto an on-chain register: subscription, redemption and NAV with fewer reconciliations and the legal route settled."
      },
      "hero": {
        "title": "Your fund's units on a register that reconciles itself",
        "lead": "Tokenizing a fund does not change what it is. It changes how its units are recorded, subscribed and redeemed. We design that layer with your management company, your depositary and your lawyers, and leave it running."
      },
      "audience": [
        "Fund and private equity managers",
        "Depositaries and fund administrators",
        "Private banks and distributors",
        "Family offices with their own vehicles"
      ],
      "problem": {
        "title": "Distributing a fund costs more in operations than in technology",
        "points": [
          "Every subscription and redemption passes through several hands, and each one keeps its own record that later has to be matched.",
          "Opening a new share class or a new distribution channel means repeating integrations with the transfer agent and with every distributor.",
          "The net asset value is published once, then copied by hand into many systems.",
          "And there is the committee's fair question, which is what this adds over the transfer agent you already have."
        ]
      },
      "deliverables": [
        {
          "title": "Feasibility report",
          "text": "Which class or vehicle is worth tokenizing, by which legal route, on what timeline and at what cost range. If it does not improve your current operations, we say so here."
        },
        {
          "title": "Operating model",
          "text": "Who does what between manager, depositary, registrar and distributors, and which steps stop being manual."
        },
        {
          "title": "Units with rules",
          "text": "An ERC-3643 contract with investor identity, an allowlist and transfer limits. Audited before issuance."
        },
        {
          "title": "Subscription and redemption",
          "text": "Orders that follow the fund's real windows and notice periods, on ERC-4626, and ERC-7540 where settlement is deferred."
        },
        {
          "title": "On-chain NAV",
          "text": "The net asset value published and signed by whoever calculates it, readable by distributors and internal systems."
        },
        {
          "title": "Integration and reporting",
          "text": "Connection to your administrator and depositary, and reports for investors, auditors and the supervisor."
        }
      ],
      "diagram": {
        "caption": "From the investor's order to the register, with no data copied by hand",
        "steps": [
          {
            "label": "Investor",
            "note": "Identified once, then admitted."
          },
          {
            "label": "Order",
            "note": "Subscribes or redeems within the fund's window."
          },
          {
            "label": "NAV",
            "note": "Published signed, and it sets the order price."
          },
          {
            "label": "Register",
            "note": "Units are issued or cancelled."
          },
          {
            "label": "Report",
            "note": "Manager, depositary and investor see the same figure."
          }
        ]
      },
      "phases": [
        {
          "name": "Feasibility",
          "duration": "2 weeks",
          "text": "We review the vehicle, the class and the distribution channels. You leave with a route and a cost range."
        },
        {
          "name": "Structure",
          "duration": "4 to 8 weeks",
          "text": "Operating model, documentation and regulated partners. The legal side and the depositary set the calendar."
        },
        {
          "name": "Build",
          "duration": "8 to 12 weeks",
          "text": "Contracts, order flows and integrations with administration and depositary. External audit before issuance."
        },
        {
          "name": "Issuance and operations",
          "duration": "Ongoing",
          "text": "First subscriptions, daily operations and reporting. Or a full handover to your team."
        }
      ],
      "route": {
        "title": "The regulatory route, in plain terms",
        "intro": "A tokenized fund is still a fund. Its own rules stay in place, and the rules for distributed registers are added.",
        "items": [
          {
            "term": "Financial instrument",
            "text": "Fund units are financial instruments. MiFID II and fund regulation apply, not MiCA."
          },
          {
            "term": "Distributed register",
            "text": "Spanish Law 6/2023 allows securities to be held on a distributed ledger. The issuance appoints an entity responsible for the register (ERIR), which must be a regulated entity."
          },
          {
            "term": "Manager and depositary",
            "text": "They keep their duties and their liability. The design has to fit into their procedures, not replace them."
          },
          {
            "term": "Distribution",
            "text": "Who can buy, and in which countries, depends on the type of fund and its passport. The token's rules mirror those limits."
          },
          {
            "term": "Payments",
            "text": "Subscriptions and redemptions can settle by bank transfer or with an e-money token from an authorised issuer, as the manager and depositary decide."
          }
        ]
      },
      "ownership": [
        {
          "item": "Fund and assets",
          "owner": "Fund and depositary",
          "note": "Nothing changes. They never pass through us."
        },
        {
          "item": "Unitholder register",
          "owner": "Manager or ERIR",
          "note": "Depending on how the issuance is structured."
        },
        {
          "item": "Smart contracts",
          "owner": "Manager",
          "note": "Deployed from its keys. Code and audit handed over."
        },
        {
          "item": "Issuance keys",
          "owner": "Manager or its custodian",
          "note": "We design the signing policy and do not hold them."
        },
        {
          "item": "Integrations and repositories",
          "owner": "Manager",
          "note": "Code, documentation and access, ready to hand over."
        }
      ],
      "notFit": [
        "If your transfer agent already gives you what you need and you are not opening new channels.",
        "If the manager or the depositary is not part of the design from the start.",
        "If the aim is to reach investors the fund cannot admit under its regime."
      ],
      "faq": [
        {
          "q": "Do we need to set up a new fund?",
          "a": "Not necessarily. Often one share class of an existing fund is tokenized. The manager decides with its lawyers during feasibility."
        },
        {
          "q": "What does the manager gain?",
          "a": "One register shared by manager, depositary and distributors, fewer reconciliations, and the option to open new channels without repeating integrations. If that does not hold in your case, it is not worth it."
        },
        {
          "q": "Is the depositary still needed?",
          "a": "Yes. Its duties do not go away. What changes is that it reads the same register as the manager instead of receiving files."
        },
        {
          "q": "Can investors transfer their units?",
          "a": "Only to other admitted investors and within the fund's rules. Whether a buyer exists depends on demand, and nobody can guarantee that."
        },
        {
          "q": "Which network is it issued on?",
          "a": "The one that fits your distributors, your custodian and your cost per transaction, public or permissioned. We sell none of them and justify the choice in writing."
        }
      ],
      "cta": {
        "title": "Would your fund gain anything from an on-chain register?",
        "label": "Review my fund tokenization",
        "micro": "30 minutes. NDA available. No commitment."
      }
    },
    "nodes": {
      "seo": {
        "title": "Dedicated nodes and RPC · Trinto",
        "description": "We design and run dedicated nodes and RPC endpoints in your cloud, with a written SLA. Keys, repositories and runbooks stay yours."
      },
      "hero": {
        "title": "Dedicated nodes and RPC, run under a written SLA",
        "lead": "Your product should not depend on a shared endpoint you do not control. We design, deploy and run your own nodes on your infrastructure, with a signed scope and everything documented so you can take it with you."
      },
      "audience": [
        "Issuers and tokenization platforms",
        "Banks, fintechs and crypto-asset service providers",
        "Protocols and web3 product teams",
        "Custodians and exchanges"
      ],
      "problem": {
        "title": "A shared endpoint works until the day it does not",
        "points": [
          "Rate limits and latency change without notice, and your application feels it in production.",
          "You do not know which client version is answering or when it gets upgraded, so a hard fork catches you off guard.",
          "Your risk team asks where the nodes run and who has access, and the answer belongs to a third party.",
          "Running them in-house is doable, but keeping them synced, monitored and upgraded is ongoing work."
        ]
      },
      "deliverables": [
        {
          "title": "Architecture design",
          "text": "Networks, node type, redundancy and regions based on your real load. With the infrastructure cost estimated before deployment."
        },
        {
          "title": "Reproducible deployment",
          "text": "Infrastructure as code in your cloud account or on your servers. The repository is yours from the first commit."
        },
        {
          "title": "RPC endpoints",
          "text": "Authenticated access, load balancing across nodes, and limits set by you rather than by a pricing plan."
        },
        {
          "title": "Monitoring and alerting",
          "text": "Sync status, latency, disk and peers, on dashboards your team can open."
        },
        {
          "title": "Runbooks",
          "text": "Written procedures for resyncing, upgrading clients and responding to incidents."
        },
        {
          "title": "SLA and handover",
          "text": "Agreed, signed response times. If you change provider, you take the code, the data and the documentation."
        }
      ],
      "diagram": {
        "caption": "From your application to the network, with nothing opaque in between",
        "steps": [
          {
            "label": "Application",
            "note": "Your product sends requests to an endpoint you control."
          },
          {
            "label": "Load balancer",
            "note": "Spreads the load and pulls unhealthy nodes out."
          },
          {
            "label": "Nodes",
            "note": "Execution and consensus clients, redundant in your cloud."
          },
          {
            "label": "Network",
            "note": "The public or private network they sync with."
          },
          {
            "label": "On-call",
            "note": "Alerts reach an engineer with a runbook in front of them."
          }
        ]
      },
      "phases": [
        {
          "name": "Review",
          "duration": "1 to 2 weeks",
          "text": "We look at load, networks and compliance requirements. You leave with an architecture and a cost range."
        },
        {
          "name": "Deployment",
          "duration": "2 to 4 weeks",
          "text": "Infrastructure as code, initial sync and load tests in a staging environment."
        },
        {
          "name": "Go-live",
          "duration": "1 to 2 weeks",
          "text": "Gradual traffic migration, alerts tuned and runbooks reviewed with your team."
        },
        {
          "name": "Operations",
          "duration": "Ongoing",
          "text": "Upgrades, hard forks and on-call cover under the signed SLA. Or a full handover to your team."
        }
      ],
      "route": {
        "title": "Technical and compliance decisions, in plain terms",
        "intro": "Every decision is written down with its reason, so your engineering and risk teams can review it.",
        "items": [
          {
            "term": "Deployment",
            "text": "In your cloud account, on your servers or in a hybrid setup. The infrastructure is in your name, and so is the bill."
          },
          {
            "term": "Access",
            "text": "We work with read-only access by default, and elevated permissions only for specific tasks, logged and time-limited."
          },
          {
            "term": "Upgrades",
            "text": "We follow each network's schedule, test client versions in staging and plan hard forks ahead of time."
          },
          {
            "term": "DORA",
            "text": "If you are a financial entity, we are an ICT provider under DORA, which has applied since 17 January 2025. We adapt the contract, incident log and exit plan to what your framework requires."
          },
          {
            "term": "Handover",
            "text": "Repositories, snapshots, dashboards and runbooks are handed over documented whenever you ask, not only at the end."
          }
        ]
      },
      "ownership": [
        {
          "item": "Cloud account and servers",
          "owner": "You",
          "note": "We deploy on your infrastructure."
        },
        {
          "item": "Infrastructure code",
          "owner": "You",
          "note": "In your repository, with full history."
        },
        {
          "item": "Credentials and access keys",
          "owner": "You",
          "note": "Our access is named and revocable."
        },
        {
          "item": "Runbooks and dashboards",
          "owner": "You",
          "note": "We write them and they live in your systems."
        },
        {
          "item": "Day-to-day operations",
          "owner": "Trinto",
          "note": "Under the signed SLA, for the length of the contract."
        }
      ],
      "notFit": [
        "If your volume fits comfortably in a shared RPC plan and you have no control requirements.",
        "If you want a self-service API to start today without talking to anyone.",
        "If you cannot give us access to an environment where we can deploy in your name."
      ],
      "faq": [
        {
          "q": "Why your own nodes rather than an RPC provider?",
          "a": "Control. You decide versions, limits and location, and you can show an auditor who has access to what. If you need none of that, a shared provider is cheaper and we will say so."
        },
        {
          "q": "Which cloud do you deploy on?",
          "a": "The one you already use, or your own servers. We do not resell infrastructure or take a margin on it."
        },
        {
          "q": "What does the SLA guarantee?",
          "a": "Incident response times and maintenance windows, agreed with you and signed. We do not publish a generic percentage because it depends on the architecture you choose."
        },
        {
          "q": "What happens at a hard fork?",
          "a": "We plan it in advance, upgrade staging first and warn you of any change that affects your application."
        },
        {
          "q": "Can we run it ourselves afterwards?",
          "a": "Yes. Handover is built into the contract, with training for your team and a support period if you want one."
        }
      ],
      "cta": {
        "title": "Does your product depend on an endpoint you do not control?",
        "label": "Request a review of your node architecture",
        "micro": "NDA available. No access to your keys."
      }
    },
    "private": {
      "seo": {
        "title": "Private and consortium networks · Trinto",
        "description": "We design, deploy and run permissioned networks on Besu, with governance, privacy and operations defined from day one."
      },
      "hero": {
        "title": "A private network with governance and operations from day one",
        "lead": "Standing up a few nodes is the short part. The hard part is deciding who validates, who gets in, what each participant sees and who answers when something fails. We design those rules with the consortium and run the network on Besu."
      },
      "audience": [
        "Banking and market consortia",
        "Government and the public sector",
        "Corporate groups and supply chains",
        "Market infrastructures and issuers"
      ],
      "problem": {
        "title": "Consortium networks stall on governance more than on technology",
        "points": [
          "Pilots work with three nodes at one provider, and stop when operations have to be shared between several partners.",
          "Nobody has written down how a new participant is admitted, how one is removed or how the network is upgraded.",
          "Privacy gets decided late, and some data should not be visible to every member.",
          "When a node goes down, each partner expects another one to fix it."
        ]
      },
      "deliverables": [
        {
          "title": "Governance model",
          "text": "Who validates, how participants are voted in and out, and how changes are approved. In a document the partners sign."
        },
        {
          "title": "Network design",
          "text": "Consensus, number of validators, node and account permissions, and the topology across organisations."
        },
        {
          "title": "Privacy",
          "text": "What goes on-chain, what stays off it and what is shared only between some parties, with data protection considered from the design stage."
        },
        {
          "title": "Multi-organisation deployment",
          "text": "Nodes on each partner's infrastructure, from the same reproducible code and with an onboarding procedure."
        },
        {
          "title": "Operating tools",
          "text": "Explorer, monitoring, alerting and permission management the consortium can use without depending on us."
        },
        {
          "title": "Runbooks and handover",
          "text": "Procedures for joining, leaving, upgrades and incidents, handed over to the consortium."
        }
      ],
      "diagram": {
        "caption": "From an agreement between partners to a network that works",
        "steps": [
          {
            "label": "Governance",
            "note": "Partners agree the rules for entry, voting and change."
          },
          {
            "label": "Permissions",
            "note": "The rules become node and account allowlists."
          },
          {
            "label": "Validators",
            "note": "Each organisation runs its own, or asks us to."
          },
          {
            "label": "Applications",
            "note": "Each partner's contracts and systems connect to the network."
          },
          {
            "label": "Operations",
            "note": "On-call cover and upgrades coordinated across everyone."
          }
        ]
      },
      "phases": [
        {
          "name": "Review",
          "duration": "2 to 3 weeks",
          "text": "Use case, partners and requirements. It includes asking whether a private network is the right choice."
        },
        {
          "name": "Governance and design",
          "duration": "3 to 6 weeks",
          "text": "Consortium rules and architecture. The agreement between partners sets the calendar, not the technology."
        },
        {
          "name": "Deployment",
          "duration": "4 to 8 weeks",
          "text": "Test network, onboarding of the organisations and production network, with failure tests."
        },
        {
          "name": "Operations",
          "duration": "Ongoing",
          "text": "Upgrades, new participants and on-call cover. Or a handover to the team the consortium appoints."
        }
      ],
      "route": {
        "title": "Technical and compliance decisions, in plain terms",
        "intro": "Every decision is documented with its alternatives, so the technical, legal and risk teams of all partners can review it.",
        "items": [
          {
            "term": "Consensus",
            "text": "Besu offers proof-of-authority consensus, built for known validators. We choose the variant and the number of validators based on how many failures the network must tolerate."
          },
          {
            "term": "Privacy and data",
            "text": "Personal data is not written on-chain. We define what is recorded, what is kept off-chain and how data protection rights are handled."
          },
          {
            "term": "Deployment",
            "text": "Each partner in its own cloud or on its own servers, or a hybrid setup. No single organisation, including us, controls the network alone."
          },
          {
            "term": "Interoperability",
            "text": "If the network has to coexist with others, such as European public initiatives like EBSI or a public network, we account for it from the design stage. Specific compatibility is verified case by case."
          },
          {
            "term": "DORA and handover",
            "text": "For partners that are financial entities we are an ICT provider under DORA, which has applied since 17 January 2025. The exit plan and handover are in the contract."
          }
        ]
      },
      "ownership": [
        {
          "item": "Governance rules",
          "owner": "The consortium",
          "note": "We draft them with you. The partners approve them."
        },
        {
          "item": "Nodes and validator keys",
          "owner": "Each partner",
          "note": "On its own infrastructure. We hold no keys."
        },
        {
          "item": "Code and configuration",
          "owner": "The consortium",
          "note": "In a shared repository, with history."
        },
        {
          "item": "Business data",
          "owner": "Each partner",
          "note": "Under the agreed privacy rules."
        },
        {
          "item": "Day-to-day operations",
          "owner": "Trinto or the consortium",
          "note": "According to the signed scope."
        }
      ],
      "notFit": [
        "If there is only one participant. A database does the same job at lower cost.",
        "If the use case needs liquidity or open users. A public network or a layer 2 fits better there.",
        "If the partners are not yet willing to agree governance rules."
      ],
      "faq": [
        {
          "q": "Why Besu?",
          "a": "It is an open-source Ethereum client with permissioning and consensus for known validators, so Ethereum contracts and tooling carry over. If your case calls for a different technology, we say so in the review."
        },
        {
          "q": "Private network or public network?",
          "a": "It depends on who needs to take part and what needs to be visible. We look at that before proposing anything, and sometimes the answer is a public network with permissions in the contract."
        },
        {
          "q": "Who runs the nodes?",
          "a": "Ideally each partner runs its own. We can run them on behalf of each organisation, on its infrastructure and with its keys."
        },
        {
          "q": "How does a new partner join?",
          "a": "Through the onboarding procedure set by the network's governance: partner approval, node deployment and permissions. It is documented so the consortium can do it without us."
        },
        {
          "q": "Can we connect the network to others?",
          "a": "Yes, though every connection adds risk and has to be designed. We assess it based on what needs to cross from one network to the other."
        }
      ],
      "cta": {
        "title": "Does your consortium need a network that works beyond the pilot?",
        "label": "Request the design of your Besu network",
        "micro": "NDA available. No access to your keys."
      }
    },
    "real-estate": {
      "seo": {
        "title": "Real estate tokenization in Spain and the EU · Trinto",
        "description": "We structure the vehicle, build the equity or debt tokens with their transfer rules, and automate income distribution."
      },
      "hero": {
        "title": "Real estate tokenization with a legal route and a launch date",
        "lead": "You do not tokenize a building. You tokenize shares, debt or rights over the vehicle that owns it. We structure that vehicle with you, build the tokens with their transfer rules, and leave income distribution running."
      },
      "audience": [
        "Developers and property owners",
        "Real estate managers and REITs",
        "Family offices",
        "Crowdfunding platforms"
      ],
      "problem": {
        "title": "Raising fractional capital without operations eating the margin",
        "points": [
          "The structure decides everything else. Shares, debt or a profit-participating loan each come with different investors, limits and costs.",
          "The investor register lives in spreadsheets, and every transfer is a document, an email and a reconciliation.",
          "Paying income to hundreds of holders is manual work every quarter.",
          "And there is the question almost nobody answers plainly, which is who will buy and where they can sell later."
        ]
      },
      "deliverables": [
        {
          "title": "Feasibility report",
          "text": "A workable legal route, a recommended structure, a timeline and a cost range. If the issuance does not pay off, we say so here."
        },
        {
          "title": "Vehicle structure",
          "text": "With your lawyers, the type of company, the rights the token carries and the issuance documentation."
        },
        {
          "title": "A token with rules",
          "text": "An ERC-3643 contract with investor identity, an allowlist and transfer limits. Audited before issuance."
        },
        {
          "title": "Investor portal",
          "text": "Onboarding, identity checks, subscription and documents, under your brand."
        },
        {
          "title": "Income distribution",
          "text": "Scheduled payments to the holders registered on the record date, with a report for your accounts."
        },
        {
          "title": "Trading plan",
          "text": "Which transfer routes are realistic for your issuance and what each one requires. No liquidity promises."
        }
      ],
      "diagram": {
        "caption": "From building to investor, in five steps",
        "steps": [
          {
            "label": "Asset",
            "note": "The property, with its valuation and charges reviewed."
          },
          {
            "label": "Vehicle",
            "note": "The company that owns it and issues."
          },
          {
            "label": "Issuance",
            "note": "Equity or debt represented as tokens with rules."
          },
          {
            "label": "Register",
            "note": "Ownership recorded. With a registrar if it is a security."
          },
          {
            "label": "Investors",
            "note": "They subscribe, receive income and transfer within the rules."
          }
        ]
      },
      "phases": [
        {
          "name": "Feasibility",
          "duration": "2 weeks",
          "text": "We review the asset, the raise target and the intended investors. You leave with a route and a cost range."
        },
        {
          "name": "Structure",
          "duration": "4 to 8 weeks",
          "text": "Vehicle, documentation and regulated partners. The legal side sets the calendar, not the technical one."
        },
        {
          "name": "Build",
          "duration": "6 to 12 weeks",
          "text": "Contracts, portal, and identity and payment integrations. External audit before issuance."
        },
        {
          "name": "Issuance and operations",
          "duration": "Ongoing",
          "text": "Subscription, distributions, reporting and support. Or a full handover to your team."
        }
      ],
      "route": {
        "title": "The regulatory route, in plain terms",
        "intro": "Which rules apply depends on the rights the token carries. We settle that with your lawyers before building anything.",
        "items": [
          {
            "term": "Security",
            "text": "If the token represents shares or tradable debt, it is a financial instrument. MiFID II and Spanish Law 6/2023 apply, not MiCA, and the issuance appoints an entity responsible for the register (ERIR)."
          },
          {
            "term": "Profit-participating loan",
            "text": "A common route in Spanish real estate, where the investor lends to the vehicle and is paid according to results. How it is treated depends on how it is offered and to whom."
          },
          {
            "term": "Prospectus",
            "text": "Offering securities to the public requires a prospectus unless an exemption applies by amount or investor type. Your legal adviser assesses it and we adapt the issuance to that decision."
          },
          {
            "term": "MiCA",
            "text": "It governs crypto-assets that are not financial instruments, and the firms that provide services on them. If the deal includes custody or exchange, whoever provides it must be authorised."
          },
          {
            "term": "Anti-money laundering",
            "text": "Investor identification and source of funds, with a verification provider built into onboarding."
          }
        ]
      },
      "ownership": [
        {
          "item": "Property and vehicle",
          "owner": "You",
          "note": "They never pass through us."
        },
        {
          "item": "Smart contracts",
          "owner": "You",
          "note": "Deployed from your keys. Code and audit handed over."
        },
        {
          "item": "Issuance keys",
          "owner": "You or your custodian",
          "note": "We design the signing policy and do not hold them."
        },
        {
          "item": "Holder register",
          "owner": "Issuer or ERIR",
          "note": "Depending on the type of security."
        },
        {
          "item": "Portal and repositories",
          "owner": "You",
          "note": "Code, documentation and access, ready to hand over."
        }
      ],
      "notFit": [
        "If you want to sell to retail investors with no legal structure or legal adviser.",
        "If the plan depends on promising guaranteed returns or liquidity.",
        "If the property has unresolved charges or title. Fix that first."
      ],
      "faq": [
        {
          "q": "Can I tokenize the property itself?",
          "a": "No. The property stays in the Land Registry in the vehicle's name. What is tokenized are rights over that vehicle, whether shares, units or debt."
        },
        {
          "q": "At what size does it make sense?",
          "a": "When the cost of structuring and issuing is small against the capital raised. We work it out in the feasibility call, and sometimes the answer is that it does not pay off."
        },
        {
          "q": "Will investors be able to sell?",
          "a": "They can transfer to other admitted investors, within the token's rules. Whether there is a buyer depends on demand, and nobody can guarantee that."
        },
        {
          "q": "How is income paid?",
          "a": "The contract distributes to the holders registered on the record date. The payment method, euros by bank transfer or an e-money token, depends on your structure."
        },
        {
          "q": "How big is this market today?",
          "a": "Small. Active tokenized real estate is around 200 million dollars worldwide according to DefiLlama (December 2026). Issue with your own investors in mind, not a secondary market that does not exist yet."
        }
      ],
      "cta": {
        "title": "Is your property ready for an issuance?",
        "label": "Review my real estate issuance",
        "micro": "30 minutes. NDA available. No commitment."
      }
    },
    "rollups": {
      "seo": {
        "title": "Appchains and rollups · Trinto",
        "description": "We choose, deploy and run your appchain or rollup based on settlement, cost and sovereignty. Keys, repositories and runbooks stay in your hands."
      },
      "hero": {
        "title": "Your own chain, chosen on evidence and run with on-call cover",
        "lead": "A chain of your own is not a goal. It is a decision about where you settle, what you pay per transaction and who controls the sequencer. We help you make it with data, deploy it and run it, or hand it over ready for your team to run."
      },
      "audience": [
        "Web3 protocols and applications",
        "Issuers and tokenized asset platforms",
        "Fintechs and payment institutions",
        "Consortia and companies with their own network"
      ],
      "problem": {
        "title": "Launching a chain is easy. Keeping it alive is the work",
        "points": [
          "The stack gets chosen by fashion or by whichever grant is on offer, and the decision lasts for years. Migrating later costs more than choosing well at the start.",
          "The sequencer, the bridges and data availability often sit with a third party, and nobody has written down what happens if it fails.",
          "The real cost per transaction shows up when traffic arrives, not in the launch spreadsheet.",
          "Every stack upgrade is a window of risk that someone has to plan, rehearse and carry out."
        ]
      },
      "deliverables": [
        {
          "title": "Decision report",
          "text": "A comparison of stacks for your case, covering settlement, estimated cost per transaction, sovereignty and risks. It includes the option of not launching a chain at all."
        },
        {
          "title": "Chain architecture",
          "text": "Sequencer, data availability, bridges, upgrade governance and permissions, documented before anything is deployed."
        },
        {
          "title": "Testnet",
          "text": "A complete environment where your team deploys contracts and measures cost and timing before committing."
        },
        {
          "title": "Production deployment",
          "text": "Mainnet, explorers, RPC and indexing, with infrastructure as code in your repository."
        },
        {
          "title": "Bridges and withdrawals",
          "text": "Setup and testing of the bridge to the base layer, including the withdrawal procedure if the sequencer stops."
        },
        {
          "title": "Operations or handover",
          "text": "On-call cover and upgrades under a written SLA, or training and a full handover to your team."
        }
      ],
      "diagram": {
        "caption": "From the decision to a chain in production",
        "steps": [
          {
            "label": "Criteria",
            "note": "Settlement, cost, sovereignty and data, ranked by what matters to you."
          },
          {
            "label": "Stack",
            "note": "The framework that best meets those criteria, justified in writing."
          },
          {
            "label": "Testing",
            "note": "A testnet with your contracts and your expected traffic."
          },
          {
            "label": "Production",
            "note": "Mainnet, bridges and tooling deployed from your repository."
          },
          {
            "label": "Operations",
            "note": "On-call cover, upgrades and post-mortems, or a handover to your team."
          }
        ]
      },
      "phases": [
        {
          "name": "Decision",
          "duration": "2 to 3 weeks",
          "text": "We review your use case, expected traffic and obligations. You leave with a recommended stack and its alternatives."
        },
        {
          "name": "Design",
          "duration": "2 to 4 weeks",
          "text": "Architecture, key and upgrade governance, and a test plan. Nothing is deployed without this document."
        },
        {
          "name": "Deployment",
          "duration": "4 to 8 weeks",
          "text": "Testnet first, production second. The timeline depends on the stack and the integrations."
        },
        {
          "name": "Operations",
          "duration": "Ongoing",
          "text": "Monitoring, on-call cover and upgrades with agreed response times. Or a documented handover."
        }
      ],
      "route": {
        "title": "Technical and compliance decisions, in plain terms",
        "intro": "We do not sell any stack. These are the decisions we settle with you in writing before deploying.",
        "items": [
          {
            "term": "Stack",
            "text": "We work with the frameworks maintained today: OP Stack, Arbitrum chains and ZK Stack. Polygon CDK remains available, with optional managed deployment, and we assess it case by case."
          },
          {
            "term": "Settlement and data",
            "text": "Where the chain settles and where its data is published determine the security it inherits and the cost per transaction. They are two separate decisions and we treat them separately."
          },
          {
            "term": "Sequencer",
            "text": "Who orders transactions, what happens if it stops, and how funds get out without it. We leave this documented and tested."
          },
          {
            "term": "Bridges",
            "text": "The bridge to the base layer is the most delicate point. We use the stack's canonical bridge wherever possible and keep third-party bridges to the minimum."
          },
          {
            "term": "Compliance",
            "text": "If the chain serves regulated entities, its operation has to fit their obligations towards technology providers, such as DORA. We build that into the design and the contract."
          }
        ]
      },
      "ownership": [
        {
          "item": "Admin and upgrade keys",
          "owner": "You",
          "note": "We design the signing scheme. We do not hold them."
        },
        {
          "item": "Repositories and infrastructure as code",
          "owner": "You",
          "note": "Everything is deployed from your repository."
        },
        {
          "item": "Cloud accounts and servers",
          "owner": "You",
          "note": "We operate with the minimum permissions you grant."
        },
        {
          "item": "Runbooks and documentation",
          "owner": "You",
          "note": "Written during the project and handed over up to date."
        },
        {
          "item": "Sequencer",
          "owner": "Per the design",
          "note": "Yours, ours under contract, or a third party's. It is set down in writing."
        }
      ],
      "notFit": [
        "If your application works well on an existing network. We will tell you so in the decision phase.",
        "If the only reason to launch a chain is a grant or an announcement.",
        "If nobody in your organisation is going to be responsible for the admin keys."
      ],
      "faq": [
        {
          "q": "Do I really need my own chain?",
          "a": "Often not. It makes sense when you need to control the cost per transaction, the access rules or the upgrade calendar. If an existing network does the job, staying on it is cheaper and safer."
        },
        {
          "q": "Which stack do you recommend?",
          "a": "None by default. It depends on where you want to settle, your traffic and how much sovereignty you need. The decision report compares the options against your criteria and explains the recommendation."
        },
        {
          "q": "What happens if the sequencer goes down?",
          "a": "It depends on the design, which is why it is decided before deployment. We document and rehearse the recovery procedure and the route for withdrawing funds to the base layer."
        },
        {
          "q": "Can we run it ourselves?",
          "a": "Yes. Everything lives in your repositories and accounts, with runbooks. We can run it with on-call cover, work alongside your team for a period, or hand over and step away."
        },
        {
          "q": "What if we want to change provider later?",
          "a": "You take the repositories, configuration, runbooks and incident history with you. It is in the contract from day one."
        }
      ],
      "cta": {
        "title": "Your own chain or an existing network? Decide with data",
        "label": "Assess your rollup stack",
        "micro": "NDA available. No access to your keys."
      }
    },
    "sre": {
      "seo": {
        "title": "Operations and 24x7 SRE · Trinto",
        "description": "Monitoring, alerting, runbooks, hard forks and on-call cover for your blockchain infrastructure, with signed response times and a documented handover."
      },
      "hero": {
        "title": "Your blockchain infrastructure, run like a critical system",
        "lead": "Nodes do not warn you before they fall behind, and hard forks do not wait for your calendar. We watch your infrastructure, respond to incidents and write down what happened and what changes. With minimal access, and without touching your keys."
      },
      "audience": [
        "Issuers and platforms in production",
        "Banks, fintechs and crypto-asset providers",
        "Protocols and networks running their own nodes",
        "Platform teams with no night cover"
      ],
      "problem": {
        "title": "The chain does not stop at night. Your team does",
        "points": [
          "Monitoring was set up for launch and nobody has reviewed it since. The alerts either never fire or all fire at once.",
          "Operational knowledge lives in one or two people's heads, with no runbooks anyone else could follow.",
          "Every hard fork or client upgrade is handled at the last minute, with no rehearsal.",
          "After an incident nobody writes down what happened, and the same cause comes back a few months later."
        ]
      },
      "deliverables": [
        {
          "title": "Operations audit",
          "text": "A review of your current infrastructure, alerts and procedures, with the risks ranked by severity."
        },
        {
          "title": "Monitoring and alerting",
          "text": "Dashboards and alerts on what matters: sync status, peers, latency, disk and validator health, without the noise."
        },
        {
          "title": "Runbooks",
          "text": "Step-by-step procedures for every alert and recurring task, in your repository and revised after each use."
        },
        {
          "title": "Upgrades and hard forks",
          "text": "A calendar of client and network versions, with a rehearsal in a test environment and an agreed change window."
        },
        {
          "title": "On-call cover",
          "text": "Engineers reachable out of hours, under a written SLA with response times agreed with you."
        },
        {
          "title": "Post-mortems",
          "text": "A written report for every significant incident: what happened, why, what was done and what changes so it does not recur."
        }
      ],
      "diagram": {
        "caption": "From the first signal to the change that stops a repeat",
        "steps": [
          {
            "label": "Signal",
            "note": "A metric crosses the threshold we set with you."
          },
          {
            "label": "Alert",
            "note": "It reaches the engineer on call with the context they need."
          },
          {
            "label": "Runbook",
            "note": "The written procedure for that alert is followed."
          },
          {
            "label": "Resolution",
            "note": "Service restored and your team informed."
          },
          {
            "label": "Post-mortem",
            "note": "Cause, actions and changes, in writing."
          }
        ]
      },
      "phases": [
        {
          "name": "Audit",
          "duration": "1 to 2 weeks",
          "text": "We review what you have with read-only access. You leave with a list of risks and a plan."
        },
        {
          "name": "Setup",
          "duration": "3 to 6 weeks",
          "text": "Monitoring, alerting and runbooks. The timeline depends on how many networks and environments you run."
        },
        {
          "name": "Going on call",
          "duration": "1 to 2 weeks",
          "text": "A period in parallel with your team, with drills, before we take over on-call cover."
        },
        {
          "name": "Operations",
          "duration": "Ongoing",
          "text": "On-call cover, upgrades and a regular report. Or training and a handover to your team."
        }
      ],
      "route": {
        "title": "Technical and compliance decisions, in plain terms",
        "intro": "Running someone else's infrastructure means being clear about how far our access goes and what obligations we take on. We set it down in the contract.",
        "items": [
          {
            "term": "Access",
            "text": "Read-only by default. Change permissions are granted per task, logged, and removed when the task is done. We hold no withdrawal or admin keys. We use validator signing keys only if we run your validators, inside your environment."
          },
          {
            "term": "SLA",
            "text": "It is signed in writing, with response times agreed by severity and time of day. We do not publish generic availability percentages: we measure yours and report it."
          },
          {
            "term": "DORA",
            "text": "It has applied since 17 January 2025. If you are a financial entity, we are a third-party technology provider to you, and the contract covers what the regulation requires you to ask of us."
          },
          {
            "term": "Change management",
            "text": "Every upgrade goes through a test environment and an agreed window, with a rollback plan. Urgent ones are documented afterwards."
          },
          {
            "term": "Incident log",
            "text": "Every incident is recorded with its timeline. It serves your internal audit and your reporting to the regulator where required."
          }
        ]
      },
      "ownership": [
        {
          "item": "Validator, withdrawal and admin keys",
          "owner": "You",
          "note": "We neither ask for them nor hold them."
        },
        {
          "item": "Cloud accounts and servers",
          "owner": "You",
          "note": "We operate with the permissions you grant, which you can revoke."
        },
        {
          "item": "Dashboards, alerts and runbooks",
          "owner": "You",
          "note": "In your tools and your repository."
        },
        {
          "item": "Incident history and post-mortems",
          "owner": "You",
          "note": "Handed over as we go, and complete when the contract ends."
        },
        {
          "item": "On-call cover",
          "owner": "Trinto",
          "note": "Under a signed SLA, for the life of the contract."
        }
      ],
      "notFit": [
        "If you need someone to hold your keys in order to operate. We do not work that way.",
        "If nobody on your team can approve changes in production.",
        "If all you want is a good-looking dashboard with no procedures behind it."
      ],
      "faq": [
        {
          "q": "What exactly does on-call cover include?",
          "a": "Whatever we agree in the SLA: which systems, which hours and which response times by severity. It is in writing before we start."
        },
        {
          "q": "Can you run infrastructure you did not build?",
          "a": "Yes. We start with a read-only audit, and we only take over on-call cover once monitoring and runbooks are at a level we can stand behind."
        },
        {
          "q": "How do you handle a hard fork?",
          "a": "We follow each network's calendar, test the new version in a staging environment and agree the change window and the rollback plan with you."
        },
        {
          "q": "What do we receive after an incident?",
          "a": "A written post-mortem with the timeline, the cause, what was done and the proposed changes. No blame."
        },
        {
          "q": "What if we want to take operations in-house later?",
          "a": "The dashboards, alerts, runbooks and history are already yours. We add training and a period in parallel, then step away."
        }
      ],
      "cta": {
        "title": "Who looks after your infrastructure at three in the morning?",
        "label": "Request an operations audit",
        "micro": "NDA available. No access to your keys."
      }
    },
    "stablecoins": {
      "seo": {
        "title": "Stablecoins and e-money tokens · Trinto",
        "description": "Technical and MiCA compliance design for issuers of e-money tokens and asset-referenced tokens, working alongside the licensed entity that issues."
      },
      "hero": {
        "title": "An e-money token ready for the supervisor's questions",
        "lead": "Under MiCA, only a credit institution or an e-money institution can issue an e-money token. We do not issue. We design the contract, the controls and the operations with the licensed issuer, so the technical side does not hold up the licence or the white paper notification."
      },
      "audience": [
        "E-money institutions",
        "Banks and credit institutions",
        "Fintechs and payment platforms",
        "Issuers of tokenized securities"
      ],
      "problem": {
        "title": "The licence belongs to the issuer. So does the technical risk",
        "points": [
          "A payment token is a contract with sensitive powers, such as minting, burning, pausing or freezing. Who can use each one has to be decided before any code is written.",
          "The supervisor asks about reserves, redemption and continuity. The technical answer has to match what the documentation says.",
          "Minting and burning must reconcile with the money moving in and out of the reserve accounts, every day.",
          "The choice of network shapes fees, custody and integrations for years, and changing it later is expensive."
        ]
      },
      "deliverables": [
        {
          "title": "Feasibility report",
          "text": "Which type of token fits your licence and use case, which regulated partner is missing if any, and a cost range."
        },
        {
          "title": "Token design",
          "text": "Mint, burn, pause and freeze functions, with the roles allowed to use each one and their limits."
        },
        {
          "title": "Audited contracts",
          "text": "Contracts tested and reviewed by an independent auditor before deployment, with an upgrade plan."
        },
        {
          "title": "Key policy",
          "text": "Who signs each operation, with what quorum, and how control is recovered if a key is lost."
        },
        {
          "title": "Reserve reconciliation",
          "text": "A daily match between tokens in circulation and reserve balances, with a report for the issuer and its auditors."
        },
        {
          "title": "Integration and operations",
          "text": "Connection to your core system, monitoring and on-call cover. Or a full handover to your team."
        }
      ],
      "diagram": {
        "caption": "From euros in an account to a token, and back",
        "steps": [
          {
            "label": "Deposit",
            "note": "The customer hands funds to the licensed issuer."
          },
          {
            "label": "Reserve",
            "note": "The funds are safeguarded as the rules require."
          },
          {
            "label": "Issuance",
            "note": "The issuer mints tokens for the same amount."
          },
          {
            "label": "Circulation",
            "note": "The tokens are used to pay and settle."
          },
          {
            "label": "Redemption",
            "note": "The holder returns tokens, they are burned and the funds are paid out."
          }
        ]
      },
      "phases": [
        {
          "name": "Feasibility",
          "duration": "2 weeks",
          "text": "We review the licence, the use case and the candidate network. You leave with a scope, the partners you need and a cost range."
        },
        {
          "name": "Design",
          "duration": "4 to 8 weeks",
          "text": "Roles, controls and key policy, aligned with the documentation the issuer's legal team is preparing."
        },
        {
          "name": "Build",
          "duration": "6 to 12 weeks",
          "text": "Contracts, reconciliation and integrations. External audit before deployment."
        },
        {
          "name": "Launch and operations",
          "duration": "Ongoing",
          "text": "Deployment, monitoring and support. The launch date depends on the issuer's dealings with the supervisor, not on us."
        }
      ],
      "route": {
        "title": "What MiCA asks for, in plain terms",
        "intro": "Since 30 June 2024, MiCA has governed e-money tokens and asset-referenced tokens. The legal analysis belongs to the issuer's lawyers. We carry it into the design.",
        "items": [
          {
            "term": "E-money token",
            "text": "References a single official currency. Only a credit institution or an e-money institution can issue one."
          },
          {
            "term": "Asset-referenced token",
            "text": "References any other value or right, or a combination, including several official currencies. Issued by a MiCA-authorised entity or a credit institution."
          },
          {
            "term": "Supervision in Spain",
            "text": "Banco de España supervises issuers of e-money tokens and of asset-referenced tokens. The CNMV supervises firms providing crypto-asset services."
          },
          {
            "term": "White paper",
            "text": "The issuance comes with a document describing the token and its risks. The issuer's legal team writes it, and the technical design has to match it."
          },
          {
            "term": "Operational resilience",
            "text": "As a technology provider to a regulated entity, we work to DORA's requirements for third parties: contract, continuity and an exit plan."
          }
        ]
      },
      "ownership": [
        {
          "item": "Licence and supervisor relationship",
          "owner": "Issuer",
          "note": "We do not act before the supervisor and we do not issue."
        },
        {
          "item": "Reserve funds",
          "owner": "Issuer",
          "note": "They never pass through us."
        },
        {
          "item": "Mint and burn keys",
          "owner": "Issuer or its custodian",
          "note": "We design the signing policy and do not hold them."
        },
        {
          "item": "Smart contracts",
          "owner": "Issuer",
          "note": "Code, tests and audit handed over."
        },
        {
          "item": "Repositories and documentation",
          "owner": "Issuer",
          "note": "Ready to hand over to another team."
        }
      ],
      "notFit": [
        "If you have no licence and no licensed partner willing to issue. Without an authorised issuer there is no project.",
        "If you want an algorithmic stablecoin, or one with no reserves behind it.",
        "If the plan is to pay holders a return for holding the token."
      ],
      "faq": [
        {
          "q": "Can Trinto issue the token for us?",
          "a": "No. Issuance belongs to a credit institution or an e-money institution. If you are neither, we work with you and with the licensed entity acting as issuer."
        },
        {
          "q": "Which network should it be issued on?",
          "a": "The one used by the people who will pay and get paid with the token, and that your custodian supports. We compare options on cost per transaction, integrations and available controls, and put the choice in writing."
        },
        {
          "q": "Can a balance be frozen or recovered?",
          "a": "If the contract provides for it, yes. Which grounds allow it and who carries it out is defined with the issuer's legal team and fixed in the contract's roles."
        },
        {
          "q": "How do you show that the reserves match?",
          "a": "With a daily reconciliation between tokens in circulation, which are public on the network, and the balances of the reserve accounts. The issuer decides what it publishes and what its auditor reviews."
        },
        {
          "q": "Can it be used to settle tokenized securities?",
          "a": "Yes, that is one of its uses. An e-money token lets a subscription or a coupon be paid on the same network as the security, so delivery and payment run together."
        }
      ],
      "cta": {
        "title": "Will your payment token stand up to the supervisor's questions?",
        "label": "Review my token design",
        "micro": "30 minutes. NDA available. No commitment."
      }
    },
    "structuring": {
      "seo": {
        "title": "Structuring and ERC-3643 smart contracts · Trinto",
        "description": "We turn the regulatory route into rules inside the token: ERC-3643 contracts, investor identity, external audit and a key management plan."
      },
      "hero": {
        "title": "Your issuance rules, written into the token and audited",
        "lead": "A tokenized security is not an ordinary token with a prospectus beside it. Who can hold it, who it can be transferred to and what happens when a key is lost all live inside the contract. We define that with your lawyers and build it on ERC-3643."
      },
      "audience": [
        "Issuers with the legal structure already defined",
        "Law firms and issuer advisers",
        "Investment platforms and asset managers",
        "Technical teams that need reinforcement"
      ],
      "problem": {
        "title": "The contract has to say what the documents say",
        "points": [
          "When lawyers and developers work apart, the documentation says one thing and the code does another. That surfaces in review or, worse, after issuance.",
          "A standard token can be sent to any address. A security cannot end up with someone who is not identified or admitted.",
          "Investors lose keys. Without a recovery procedure planned in advance, that holding is locked.",
          "A deployed contract is not fixed with a patch. Who can upgrade it, and under what controls, has to be decided beforehand."
        ]
      },
      "deliverables": [
        {
          "title": "Token classification",
          "text": "With your lawyers, what the token is for regulatory purposes and which rules follow from that. The legal conclusion is theirs, and we turn it into requirements."
        },
        {
          "title": "Rights and rules specification",
          "text": "A document listing every right, restriction and event, and how the contract enforces it. Signed off by legal and technical."
        },
        {
          "title": "ERC-3643 contracts",
          "text": "A permissioned token with transfer rules, limits per investor or jurisdiction, and agent functions."
        },
        {
          "title": "Identity and allowlist",
          "text": "An on-chain identity for each investor, linked to their verification, with no personal data published on the network."
        },
        {
          "title": "Testing and external audit",
          "text": "Our own test suite and a review by an independent auditor. We fix the findings before deployment."
        },
        {
          "title": "Upgrade and key plan",
          "text": "Who can change the contract, with what quorum, and how admin keys are held and rotated."
        }
      ],
      "diagram": {
        "caption": "From the rules to the contract, in five steps",
        "steps": [
          {
            "label": "Classification",
            "note": "What the token is and which rules apply."
          },
          {
            "label": "Rules",
            "note": "Rights and restrictions, put in writing."
          },
          {
            "label": "Contract",
            "note": "The rules, coded on ERC-3643."
          },
          {
            "label": "Audit",
            "note": "An independent third party reviews the code."
          },
          {
            "label": "Deployment",
            "note": "From your keys, with the upgrade plan in force."
          }
        ]
      },
      "phases": [
        {
          "name": "Classification",
          "duration": "2 weeks",
          "text": "Sessions with your lawyers to settle what the token is and which rules it must meet. You leave with a list of requirements."
        },
        {
          "name": "Specification",
          "duration": "3 to 5 weeks",
          "text": "Rights, restrictions, roles and corporate actions, described so that legal and technical read the same thing."
        },
        {
          "name": "Development and audit",
          "duration": "6 to 12 weeks",
          "text": "Contracts, tests and external review. The timeline depends on the auditor's calendar and on what they find."
        },
        {
          "name": "Deployment and handover",
          "duration": "1 to 2 weeks",
          "text": "Deployment on the chosen network from your keys, and handover of code, tests and audit report."
        }
      ],
      "route": {
        "title": "Which standard, and why",
        "intro": "The choice depends on what the token is. For securities, the reference standard today is ERC-3643.",
        "items": [
          {
            "term": "ERC-3643",
            "text": "A standard for permissioned tokens. Every transfer checks that the recipient has a valid identity and meets the rules of the issuance."
          },
          {
            "term": "On-chain identity",
            "text": "Each investor has an identity on the network, with claims issued by whoever verified them. The contract reads those claims, not personal data."
          },
          {
            "term": "Forced recovery",
            "text": "If an investor loses their keys, the appointed agent can reassign the balance to a new address. Who that agent is and when it acts is defined in the issuance."
          },
          {
            "term": "Vaults for funds",
            "text": "For fund subscriptions and redemptions there are ERC-4626 and its asynchronous extension ERC-7540, which supports orders that execute later."
          },
          {
            "term": "What we do not use",
            "text": "ERC-1400 is regarded as legacy. For simple cases with no securities involved, an ERC-20 with an allowlist can be enough, and we say so."
          }
        ]
      },
      "ownership": [
        {
          "item": "Legal classification",
          "owner": "You and your lawyers",
          "note": "We do not give legal advice."
        },
        {
          "item": "Smart contracts",
          "owner": "You",
          "note": "Deployed from your keys, with code and tests handed over."
        },
        {
          "item": "Admin keys",
          "owner": "You or your custodian",
          "note": "We design the signing policy and do not hold them."
        },
        {
          "item": "Audit report",
          "owner": "You",
          "note": "Issued by the independent auditor in your name."
        },
        {
          "item": "Investor data",
          "owner": "You or your verification provider",
          "note": "It is not published on the network."
        }
      ],
      "notFit": [
        "If you do not yet have lawyers for the issuance. Classification cannot come from a technical team alone.",
        "If you want to deploy without an external audit to save time.",
        "If the token does not represent a security and needs no restrictions. A simpler standard will cost you less."
      ],
      "faq": [
        {
          "q": "Why ERC-3643 and not a plain ERC-20?",
          "a": "Because a plain ERC-20 can be transferred to any address. ERC-3643 checks on every transfer that the recipient is identified and admitted, which is what a security requires."
        },
        {
          "q": "Who audits the contracts?",
          "a": "An independent auditor that you choose, with our recommendation if you want one. We do not audit our own code."
        },
        {
          "q": "Can the contract be changed after issuance?",
          "a": "Only if it was designed for that. We define which parts are upgradeable, who can do it and with what quorum, and what must not change is left fixed."
        },
        {
          "q": "What happens if an investor loses their keys?",
          "a": "The issuance agent can reassign the balance to a new address after verifying their identity. The procedure is defined before issuance."
        },
        {
          "q": "Which networks does it work on?",
          "a": "On networks compatible with the Ethereum virtual machine, whether public, layer 2 or private. The choice depends on your investors, your custodian and your cost per transaction."
        }
      ],
      "cta": {
        "title": "Does your contract say what your documentation says?",
        "label": "Review my token rules",
        "micro": "30 minutes. NDA available. No commitment."
      }
    },
    "validators": {
      "seo": {
        "title": "Validators and non-custodial staking · Trinto",
        "description": "We run your validators on your infrastructure. Withdrawal keys never leave your custody, and everything is documented for handover."
      },
      "hero": {
        "title": "Validators run by us, with the keys in your hands",
        "lead": "Staking does not have to mean handing your funds to someone else. We run the validators on your infrastructure and under your rules, while the withdrawal keys stay with you or your custodian."
      },
      "audience": [
        "Custodians and banks with staked assets",
        "Protocol treasuries and foundations",
        "Asset managers and issuers of listed products",
        "Exchanges and fintechs"
      ],
      "problem": {
        "title": "Staking without losing control of the funds or the operation",
        "points": [
          "Delegating to a third party usually means losing sight of where the validators run and who touches them.",
          "A configuration mistake, such as signing with the same key in two places, can end in a penalty.",
          "Networks upgrade often, and an out-of-date validator stops doing its job.",
          "Your compliance team needs to know who controls each key, and a sales diagram does not tell them."
        ]
      },
      "deliverables": [
        {
          "title": "Operating design",
          "text": "Networks, number of validators, clients and redundancy, with the risks of each option explained in writing."
        },
        {
          "title": "Key scheme",
          "text": "Signing keys and withdrawal keys kept apart. Withdrawal keys are generated and stored on your side and never pass through us."
        },
        {
          "title": "Validator deployment",
          "text": "In your cloud or on your servers, with double-signing protection and client diversity where the network allows it."
        },
        {
          "title": "Monitoring",
          "text": "Participation, performance and status for every validator, with alerts to our on-call engineers and to your team."
        },
        {
          "title": "Regular reports",
          "text": "Rewards, incidents and changes applied, in a format your accounting and audit teams can use."
        },
        {
          "title": "Exit plan",
          "text": "A documented procedure to exit validators or hand over their operation without depending on us."
        }
      ],
      "diagram": {
        "caption": "Who signs, who withdraws and who watches",
        "steps": [
          {
            "label": "Funds",
            "note": "They stay at addresses controlled by your custody."
          },
          {
            "label": "Keys",
            "note": "Withdrawal on your side. Signing in the validator environment."
          },
          {
            "label": "Validators",
            "note": "Run by us on your infrastructure."
          },
          {
            "label": "Network",
            "note": "They propose and attest blocks as the protocol requires."
          },
          {
            "label": "Rewards",
            "note": "Paid to the withdrawal address you set."
          }
        ]
      },
      "phases": [
        {
          "name": "Review",
          "duration": "1 to 2 weeks",
          "text": "Networks, volume, current custody and compliance requirements. You leave with a design and its risks."
        },
        {
          "name": "Keys and environment",
          "duration": "2 to 3 weeks",
          "text": "Key ceremony with your team or your custodian, and infrastructure preparation."
        },
        {
          "name": "Activation",
          "duration": "1 to 3 weeks",
          "text": "Validators brought online in batches. The real timeline depends on each network's entry queue."
        },
        {
          "name": "Operations",
          "duration": "Ongoing",
          "text": "Upgrades, hard forks, on-call cover and reporting. Or a full handover to your team."
        }
      ],
      "route": {
        "title": "Technical and compliance decisions, in plain terms",
        "intro": "Staking carries technical risks, and how it is regulated depends on who offers it and to whom. We write both down before activating anything.",
        "items": [
          {
            "term": "Keys",
            "text": "Withdrawal keys never leave you or your custodian. Signing keys live in the validator environment, with restricted, logged access."
          },
          {
            "term": "Penalties",
            "text": "We reduce the risk with double-signing protection and strict migration procedures. We do not remove it or offer cover of our own, and the contract says so."
          },
          {
            "term": "Deployment",
            "text": "In your cloud, on your servers or hybrid. The infrastructure is in your name."
          },
          {
            "term": "Regulatory fit",
            "text": "Trinto operates technology and does not provide staking or custody services to third parties. If you offer staking to your clients, how that service is treated is for your legal adviser to assess."
          },
          {
            "term": "DORA",
            "text": "For financial entities we are an ICT provider under DORA, which has applied since 17 January 2025. The contract, incident log and exit plan are adapted to your framework."
          }
        ]
      },
      "ownership": [
        {
          "item": "Staked funds",
          "owner": "You or your custodian",
          "note": "They never pass through us."
        },
        {
          "item": "Withdrawal keys",
          "owner": "You or your custodian",
          "note": "We neither see nor store them."
        },
        {
          "item": "Signing keys",
          "owner": "You",
          "note": "In your environment. We use them to operate, with logged access."
        },
        {
          "item": "Infrastructure and code",
          "owner": "You",
          "note": "In your account and your repository."
        },
        {
          "item": "Validator operations",
          "owner": "Trinto",
          "note": "Under the signed SLA."
        }
      ],
      "notFit": [
        "If you want to deposit funds in a pool and forget about operations.",
        "If you need someone to guarantee a return or cover any penalty.",
        "If you have no custody of your own or a custodian for the withdrawal keys."
      ],
      "faq": [
        {
          "q": "What does non-custodial mean?",
          "a": "That at no point are we able to move your funds. Withdrawal keys are generated and stored on your side, consensus rewards go to your withdrawal address, and execution rewards to the fee address you specify."
        },
        {
          "q": "What happens if a validator is penalised?",
          "a": "We analyse the cause, give you a report and fix the procedure. Each party's responsibility is defined in the contract, with no promises of cover we could not stand behind."
        },
        {
          "q": "What return can I expect?",
          "a": "Each network's protocol sets it and it changes over time. We do not promise it or estimate it as a selling point. We do report how your validators perform against the network average."
        },
        {
          "q": "Can I withdraw whenever I want?",
          "a": "You decide the exit: we execute it on your order or you trigger it from your withdrawal address. It follows each network's protocol timelines, which do not depend on us."
        },
        {
          "q": "Which networks do you operate on?",
          "a": "Proof-of-stake networks with mature tooling. We confirm it in the review, and if we do not know a network well we tell you."
        }
      ],
      "cta": {
        "title": "Want to stake without handing over the keys?",
        "label": "Request the design of your validator operation",
        "micro": "NDA available. No access to your withdrawal keys."
      }
    }
  },
  "es": {
    "custody": {
      "seo": {
        "title": "Custodia, wallets y MPC · Trinto",
        "description": "Seleccionamos contigo e integramos custodia, wallets y políticas de firma para emisor e inversores. No custodiamos: las claves siguen siendo tuyas."
      },
      "hero": {
        "title": "Claves bajo tu control, con políticas de firma que se cumplen",
        "lead": "No custodiamos activos ni retenemos claves. Te ayudamos a decidir quién las guarda, cómo se firma cada operación y qué pasa cuando alguien pierde el acceso, y lo integramos con tu emisión, tu portal y tus sistemas."
      },
      "audience": [
        "Emisores de activos tokenizados",
        "Gestoras, bancos y fintech",
        "Plataformas con inversores finales",
        "Tesorerías de protocolos y empresas"
      ],
      "problem": {
        "title": "Quién firma, con qué límites y qué pasa si falta alguien",
        "points": [
          "La custodia se elige al final, con prisa, y condiciona la red, el estándar del token y la experiencia del inversor.",
          "Las claves de emisión acaban en el portátil de una persona. El día que no está, la operación se para.",
          "Los inversores no quieren gestionar una frase semilla, pero tampoco puedes quedarte tú con sus claves sin la autorización que exige la norma.",
          "La recuperación de acceso nadie la prueba hasta que hace falta, y entonces ya es un incidente."
        ]
      },
      "deliverables": [
        {
          "title": "Modelo de custodia",
          "text": "Autocustodia, custodio autorizado o esquema mixto, comparados para tu emisión y tus inversores, con la recomendación razonada."
        },
        {
          "title": "Selección del proveedor",
          "text": "Criterios, preguntas y evaluación de candidatos contigo. La decisión y el contrato con el custodio son tuyos."
        },
        {
          "title": "Políticas de firma",
          "text": "Quién aprueba qué, con qué umbrales, límites y horarios. Escritas y configuradas en la herramienta elegida."
        },
        {
          "title": "Integración técnica",
          "text": "Conexión de la custodia o del esquema de firma con tus contratos, tu portal del inversor y tus sistemas internos."
        },
        {
          "title": "Wallets para inversores",
          "text": "Alta sin frase semilla con cuentas inteligentes ERC-4337, cuando encaja con tu modelo de custodia. EIP-7702 añade esas funciones a cuentas existentes, que conservan su clave."
        },
        {
          "title": "Recuperación ensayada",
          "text": "Procedimientos para pérdida de acceso, baja de un firmante y rotación de claves, probados antes de salir a producción."
        }
      ],
      "diagram": {
        "caption": "Del modelo de custodia a la primera firma en producción",
        "steps": [
          {
            "label": "Modelo",
            "note": "Quién guarda las claves del emisor y las de los inversores."
          },
          {
            "label": "Proveedor",
            "note": "Evaluación de candidatos con tus criterios y tu regulador en mente."
          },
          {
            "label": "Políticas",
            "note": "Firmantes, umbrales y límites, por escrito y configurados."
          },
          {
            "label": "Integración",
            "note": "Contratos, portal y sistemas conectados al esquema de firma."
          },
          {
            "label": "Ensayo",
            "note": "Recuperación y rotación probadas antes de operar."
          }
        ]
      },
      "phases": [
        {
          "name": "Diagnóstico",
          "duration": "1 a 2 semanas",
          "text": "Revisamos qué activos, qué operaciones y qué personas intervienen. Sales con un modelo de custodia recomendado."
        },
        {
          "name": "Selección",
          "duration": "2 a 4 semanas",
          "text": "Evaluamos proveedores contigo. El calendario depende de sus procesos de alta, no de los nuestros."
        },
        {
          "name": "Integración",
          "duration": "4 a 8 semanas",
          "text": "Políticas, conexión con contratos y portal, y pruebas en entorno de ensayo."
        },
        {
          "name": "Puesta en marcha",
          "duration": "1 a 2 semanas",
          "text": "Ceremonia de claves, ensayo de recuperación y traspaso con documentación."
        }
      ],
      "route": {
        "title": "Decisiones técnicas y de cumplimiento, en claro",
        "intro": "Cada opción de custodia reparte el control y la responsabilidad de forma distinta. Lo fijamos contigo y con tus asesores antes de integrar nada.",
        "items": [
          {
            "term": "Custodia regulada",
            "text": "Desde el 1 de julio de 2026, quien preste servicios de custodia de criptoactivos en España debe estar autorizado o habilitado bajo MiCA. Nosotros no lo estamos ni lo pretendemos: integramos a quien sí lo está."
          },
          {
            "term": "MPC y multifirma",
            "text": "MPC reparte la firma entre varias partes sin que exista una clave completa. La multifirma exige varias claves en cadena. Elegimos según la red, el coste y la auditoría que necesites."
          },
          {
            "term": "Account abstraction",
            "text": "Con ERC-4337 una cuenta puede tener reglas propias: recuperación, límites o pago de comisiones por un tercero, sin que el inversor dependa de una frase semilla. EIP-7702 lleva esas funciones a cuentas existentes, que conservan su clave."
          },
          {
            "term": "Recuperación",
            "text": "En valores tokenizados con ERC-3643, el agente del emisor puede reemitir a una nueva dirección tras verificar al titular. El procedimiento se define y se documenta junto a la custodia."
          },
          {
            "term": "Segregación de funciones",
            "text": "Quien propone una operación no la aprueba solo. Las políticas reflejan tu control interno y dejan rastro para auditoría."
          }
        ]
      },
      "ownership": [
        {
          "item": "Claves de emisión y tesorería",
          "owner": "Tú o tu custodio",
          "note": "Nunca pasan por nosotros."
        },
        {
          "item": "Claves de los inversores",
          "owner": "Inversor o custodio",
          "note": "Según el modelo que elijas."
        },
        {
          "item": "Contrato con el custodio",
          "owner": "Tú",
          "note": "Lo negocias y lo firmas tú. Te acompañamos en la evaluación."
        },
        {
          "item": "Políticas de firma",
          "owner": "Tú",
          "note": "Las diseñamos contigo. Los cambios los apruebas tú."
        },
        {
          "item": "Código de integración",
          "owner": "Tú",
          "note": "En tu repositorio, con documentación y pruebas."
        }
      ],
      "notFit": [
        "Si buscas que alguien guarde tus activos. Para eso necesitas un custodio autorizado, y te ayudamos a elegirlo.",
        "Si no hay al menos dos personas en tu organización dispuestas a ser firmantes.",
        "Si quieres saltarte la verificación de inversores para simplificar el alta."
      ],
      "faq": [
        {
          "q": "¿Trinto custodia activos?",
          "a": "No. No guardamos activos ni claves, y no somos un proveedor autorizado de custodia. Diseñamos el esquema, integramos al proveedor que elijas y nos retiramos del flujo de firma."
        },
        {
          "q": "¿MPC o multifirma?",
          "a": "Depende de la red, del volumen de operaciones y de lo que pida tu auditor. MPC suele ser más flexible entre redes; la multifirma deja las reglas visibles en cadena. A veces se combinan."
        },
        {
          "q": "¿Pueden los inversores usar su propia wallet?",
          "a": "Sí, si tu modelo lo permite. En valores tokenizados la dirección debe estar verificada y admitida, sea de autocustodia o de un custodio."
        },
        {
          "q": "¿Qué pasa si un inversor pierde el acceso?",
          "a": "Depende del modelo. Con custodio, lo resuelve su proceso de recuperación. Con autocustodia y ERC-3643, el emisor puede reemitir a una nueva dirección tras verificar la identidad. Lo dejamos escrito y ensayado."
        },
        {
          "q": "¿Tenéis acceso a nuestras claves durante el proyecto?",
          "a": "No. Trabajamos en entornos de ensayo y con acceso de solo lectura en producción. Las ceremonias de claves las ejecuta tu equipo con nuestra guía."
        }
      ],
      "cta": {
        "title": "¿Sabes quién puede firmar hoy en tu nombre?",
        "label": "Revisa tu esquema de custodia",
        "micro": "NDA disponible. Sin acceso a tus claves."
      }
    },
    "debt": {
      "seo": {
        "title": "Deuda y bonos tokenizados · Trinto",
        "description": "Emisiones de deuda en registro distribuido: cupones programados, registro de bonistas siempre al día y la ruta regulatoria resuelta antes de construir."
      },
      "hero": {
        "title": "Tu emisión de deuda, con cupones y registro que no se cuadran a mano",
        "lead": "Bonos, pagarés o préstamos representados en tokens con reglas. Estructuramos la emisión con tus asesores, programamos los cupones y la amortización, y dejamos el registro de bonistas al día sin conciliaciones."
      },
      "audience": [
        "Empresas que se financian con bonos o pagarés",
        "Bancos y entidades colocadoras",
        "Plataformas de crédito privado",
        "Gestoras de fondos de deuda"
      ],
      "problem": {
        "title": "Emitir deuda pequeña cuesta casi lo mismo que emitir deuda grande",
        "points": [
          "Los costes fijos de una emisión tradicional dejan fuera los importes medianos y los plazos cortos.",
          "Cada pago de cupón pasa por una cadena de agentes, y cada uno mantiene su propia lista de titulares.",
          "Saber quién tiene qué en una fecha concreta exige pedir datos a terceros y esperar.",
          "Y tu director financiero preguntará por qué hacerlo así, y la respuesta tiene que ser un ahorro que se pueda medir."
        ]
      },
      "deliverables": [
        {
          "title": "Informe de viabilidad",
          "text": "Ruta legal posible, estructura recomendada, plazo y rango de coste frente a una emisión tradicional. Si no sale más barata ni más rápida, lo decimos aquí."
        },
        {
          "title": "Términos en código",
          "text": "Nominal, cupón, calendario, amortización y vencimiento escritos en el contrato tal como figuran en el documento de emisión."
        },
        {
          "title": "Token con reglas",
          "text": "Contrato ERC-3643 con identidad del bonista, lista de admitidos y límites de transmisión. Auditado antes de emitir."
        },
        {
          "title": "Suscripción y liquidación",
          "text": "Alta de inversores, verificación de identidad y entrega contra pago, con el medio de pago que admita tu estructura."
        },
        {
          "title": "Cupones y amortización",
          "text": "Pagos programados a los titulares registrados en la fecha de corte, con informe para tesorería y contabilidad."
        },
        {
          "title": "Registro y reporting",
          "text": "Lista de bonistas consultable en cualquier fecha, y los informes que piden auditor, entidad de registro y supervisor."
        }
      ],
      "diagram": {
        "caption": "Del documento de emisión al pago del cupón",
        "steps": [
          {
            "label": "Emisor",
            "note": "Fija importe, cupón y vencimiento con sus asesores."
          },
          {
            "label": "Emisión",
            "note": "La deuda se representa en tokens con esas condiciones."
          },
          {
            "label": "Suscripción",
            "note": "Los inversores admitidos pagan y reciben sus títulos."
          },
          {
            "label": "Cupón",
            "note": "Se paga a quien figure en el registro en la fecha de corte."
          },
          {
            "label": "Vencimiento",
            "note": "Se devuelve el principal y los títulos se amortizan."
          }
        ]
      },
      "phases": [
        {
          "name": "Viabilidad",
          "duration": "2 semanas",
          "text": "Revisamos importe, plazo e inversores previstos. Sales con una ruta y un rango de coste."
        },
        {
          "name": "Estructura",
          "duration": "4 a 8 semanas",
          "text": "Documento de emisión con tus asesores y selección de socios regulados. El calendario lo marca la parte legal."
        },
        {
          "name": "Construcción",
          "duration": "6 a 10 semanas",
          "text": "Contratos, flujo de suscripción y pagos. Auditoría externa antes de emitir."
        },
        {
          "name": "Emisión y operación",
          "duration": "Hasta el vencimiento",
          "text": "Soporte técnico a la emisión, cupones, informes y amortización. La colocación la hace la entidad autorizada."
        }
      ],
      "route": {
        "title": "La ruta regulatoria, en claro",
        "intro": "La deuda negociable es un instrumento financiero, esté o no tokenizada. Lo que cambia es dónde se registra.",
        "items": [
          {
            "term": "Valor negociable",
            "text": "Bonos y pagarés negociables son instrumentos financieros. Aplican MiFID II y la Ley 6/2023, no MiCA."
          },
          {
            "term": "Entidad de registro",
            "text": "Cada emisión en registro distribuido designa una entidad responsable de la inscripción y registro (ERIR). Debe ser una entidad regulada, y nosotros no lo somos: trabajamos con una."
          },
          {
            "term": "Folleto",
            "text": "Ofrecer valores al público exige folleto salvo que aplique una exención por importe o por tipo de inversor. Lo valora tu asesor legal y adaptamos la emisión a lo que decida."
          },
          {
            "term": "Colocación",
            "text": "Si la emisión se coloca entre inversores, la colocación la hace una entidad autorizada para ello."
          },
          {
            "term": "Negociación posterior",
            "text": "En valores no cotizados las transmisiones son bilaterales. La negociación en un mercado exige una infraestructura autorizada, con los límites del Régimen Piloto."
          }
        ]
      },
      "ownership": [
        {
          "item": "Deuda y obligaciones de pago",
          "owner": "Emisor",
          "note": "Nada cambia respecto a una emisión tradicional."
        },
        {
          "item": "Registro de bonistas",
          "owner": "ERIR",
          "note": "Inscrito por la entidad designada en la emisión."
        },
        {
          "item": "Contratos inteligentes",
          "owner": "Emisor",
          "note": "Desplegados desde sus claves. Código y auditoría entregados."
        },
        {
          "item": "Claves de emisión y de pago",
          "owner": "Emisor o su custodio",
          "note": "Diseñamos la política de firma, no las retenemos."
        },
        {
          "item": "Portal y repositorios",
          "owner": "Emisor",
          "note": "Código, documentación y accesos, listos para traspasar."
        }
      ],
      "notFit": [
        "Si es una emisión única y grande que ya colocas bien por la vía tradicional.",
        "Si aún no tienes asesor legal ni inversores identificados.",
        "Si el plan depende de que exista un mercado secundario activo desde el primer día."
      ],
      "faq": [
        {
          "q": "¿Es más barato que una emisión tradicional?",
          "a": "Depende del importe, del plazo y de si vas a repetir. El ahorro suele estar en la operativa posterior y en las emisiones siguientes, no en la primera. Lo calculamos en la viabilidad."
        },
        {
          "q": "¿En qué moneda se pagan los cupones?",
          "a": "En euros por transferencia o con un token de dinero electrónico de un emisor autorizado. Depende de tu estructura y de lo que acepten tus inversores."
        },
        {
          "q": "¿Qué pasa si un inversor pierde sus claves?",
          "a": "El estándar ERC-3643 permite que el agente de la emisión recupere o reemita los títulos tras verificar al titular. El procedimiento queda escrito antes de emitir."
        },
        {
          "q": "¿Podrán vender los bonistas antes del vencimiento?",
          "a": "Podrán transmitir a otros inversores admitidos, dentro de las reglas del token. Que haya comprador depende de la demanda, y eso no lo garantiza nadie."
        },
        {
          "q": "¿Sirve para un programa de pagarés?",
          "a": "Sí, y es donde más se nota: las condiciones cambian poco entre emisiones y la estructura se reutiliza."
        }
      ],
      "cta": {
        "title": "¿Tu próxima emisión de deuda puede hacerse así?",
        "label": "Revisar mi emisión de deuda",
        "micro": "30 minutos. NDA disponible. Sin compromiso."
      }
    },
    "equity": {
      "seo": {
        "title": "Equity y cap table tokenizados · Trinto",
        "description": "Acciones digitales con cap table siempre al día, transmisiones controladas y eventos societarios sin hojas de cálculo. Con la ruta legal resuelta primero."
      },
      "hero": {
        "title": "Una cap table que es el registro, no una copia del registro",
        "lead": "Acciones representadas en tokens con reglas de transmisión. Cada ampliación, cada compraventa y cada plan de incentivos actualiza la cap table en el momento, sin hojas de cálculo que cuadrar después."
      },
      "audience": [
        "Empresas en crecimiento con muchos socios",
        "Sociedades que preparan una ronda",
        "Despachos y secretarías de consejo",
        "Plataformas de inversión en empresas no cotizadas"
      ],
      "problem": {
        "title": "La cap table vive en un Excel que nadie se atreve a tocar",
        "points": [
          "Tras varias rondas, notas convertibles y planes de incentivos, la versión buena de la cap table depende de quién la abrió por última vez.",
          "Cada transmisión entre socios exige comprobar a mano pactos, derechos de adquisición preferente y bloqueos.",
          "Convocar una junta o repartir un dividendo empieza por reconstruir quién es socio hoy.",
          "Y los inversores piden una foto fiable de su posición que tarda días en prepararse."
        ]
      },
      "deliverables": [
        {
          "title": "Informe de viabilidad",
          "text": "Si tu tipo de sociedad y tus pactos admiten la representación en registro distribuido, con qué ruta, plazo y rango de coste. Si hay que cambiar antes la forma social, lo decimos aquí."
        },
        {
          "title": "Pactos traducidos a reglas",
          "text": "Derechos de adquisición preferente, arrastre, acompañamiento y bloqueos convertidos en condiciones que el token comprueba antes de cada transmisión."
        },
        {
          "title": "Acciones con reglas",
          "text": "Contrato ERC-3643 con identidad del socio, lista de admitidos y clases de acciones. Auditado antes de emitir."
        },
        {
          "title": "Cap table en vivo",
          "text": "Una vista que es el propio registro, con posiciones por socio, por clase y a cualquier fecha."
        },
        {
          "title": "Eventos societarios",
          "text": "Ampliaciones, conversiones, planes de incentivos con su calendario de consolidación, dividendos y listas de asistencia a junta."
        },
        {
          "title": "Portal del socio",
          "text": "Cada socio ve su posición y sus documentos, y firma lo que le corresponde, bajo tu marca."
        }
      ],
      "diagram": {
        "caption": "De la escritura al registro que se actualiza solo",
        "steps": [
          {
            "label": "Sociedad",
            "note": "Sus estatutos y pactos definen las reglas."
          },
          {
            "label": "Emisión",
            "note": "Las acciones se representan en tokens por clase."
          },
          {
            "label": "Socios",
            "note": "Se identifican y reciben su posición."
          },
          {
            "label": "Transmisión",
            "note": "El token comprueba pactos y bloqueos antes de ejecutarla."
          },
          {
            "label": "Cap table",
            "note": "Queda al día en el momento, sin pasos manuales."
          }
        ]
      },
      "phases": [
        {
          "name": "Viabilidad",
          "duration": "2 semanas",
          "text": "Revisamos forma social, estatutos y pactos. Sales con una ruta y un rango de coste."
        },
        {
          "name": "Estructura",
          "duration": "4 a 8 semanas",
          "text": "Acuerdos societarios, documentación con tus abogados y entidad de registro. El calendario lo marca la parte legal."
        },
        {
          "name": "Construcción",
          "duration": "6 a 10 semanas",
          "text": "Contratos, portal del socio y migración de la cap table actual. Auditoría externa antes de emitir."
        },
        {
          "name": "Emisión y operación",
          "duration": "Continuo",
          "text": "Alta de socios, rondas y eventos societarios. O traspaso completo a tu equipo."
        }
      ],
      "route": {
        "title": "La ruta regulatoria, en claro",
        "intro": "Qué se puede hacer depende sobre todo de la forma social. Por eso es lo primero que se mira.",
        "items": [
          {
            "term": "Acciones",
            "text": "Las acciones son valores negociables. Pueden representarse en registro distribuido bajo la Ley 6/2023, con una entidad responsable de la inscripción y registro (ERIR). Aplica MiFID II, no MiCA."
          },
          {
            "term": "Participaciones de una S.L.",
            "text": "No son valores negociables y su transmisión tiene requisitos formales propios. Se puede llevar un registro digital de apoyo, pero el alcance legal es distinto. Lo valora tu abogado antes de decidir."
          },
          {
            "term": "Estatutos y pactos",
            "text": "La representación en registro distribuido y las reglas de transmisión tienen que constar en los acuerdos de la sociedad. El token aplica lo pactado, no lo sustituye."
          },
          {
            "term": "Oferta a inversores",
            "text": "Captar capital de terceros puede exigir folleto o apoyarse en una exención, y la colocación la hace una entidad autorizada."
          },
          {
            "term": "Identificación de socios",
            "text": "Verificación de identidad y origen de los fondos de cada socio nuevo, integrada en el alta."
          }
        ]
      },
      "ownership": [
        {
          "item": "Sociedad y acciones",
          "owner": "Sociedad y socios",
          "note": "Nada cambia en quién es dueño de qué."
        },
        {
          "item": "Registro de accionistas",
          "owner": "ERIR",
          "note": "Inscrito por la entidad designada en la emisión."
        },
        {
          "item": "Contratos inteligentes",
          "owner": "Sociedad",
          "note": "Desplegados desde sus claves. Código y auditoría entregados."
        },
        {
          "item": "Claves de emisión",
          "owner": "Sociedad o su custodio",
          "note": "Diseñamos la política de firma, no las retenemos."
        },
        {
          "item": "Portal y repositorios",
          "owner": "Sociedad",
          "note": "Código, documentación y accesos, listos para traspasar."
        }
      ],
      "notFit": [
        "Si sois pocos socios y la cap table cambia una vez al año.",
        "Si los pactos entre socios están en disputa o sin firmar. Primero eso.",
        "Si lo que buscas es que las acciones coticen o tengan mercado de inmediato."
      ],
      "faq": [
        {
          "q": "¿Sirve para una S.L.?",
          "a": "Con límites. Las participaciones de una S.L. no son valores negociables y su transmisión tiene sus propias formalidades. En la viabilidad vemos con tu abogado si te basta un registro de apoyo o si conviene otra forma social."
        },
        {
          "q": "¿Sustituye al libro registro de socios?",
          "a": "Depende de la estructura. Cuando las acciones se representan en registro distribuido con una ERIR, ese registro es el que hace fe. En otros casos funciona como herramienta de gestión junto al libro."
        },
        {
          "q": "¿Cómo se gestionan las opciones de los empleados?",
          "a": "El plan y su calendario de consolidación se programan en el contrato. Cada empleado ve qué ha consolidado y qué no, y la conversión actualiza la cap table."
        },
        {
          "q": "¿Podrán los socios vender sus acciones?",
          "a": "Podrán transmitir a compradores admitidos y solo si se cumplen los pactos. Que haya comprador depende de la demanda, y eso no lo garantiza nadie."
        },
        {
          "q": "¿Qué pasa con la cap table que ya tenemos?",
          "a": "Se migra. Reconstruimos el historial con tu secretaría o tu despacho, lo validáis y a partir de ahí el registro es la única versión."
        }
      ],
      "cta": {
        "title": "¿Tu cap table aguanta la próxima ronda?",
        "label": "Revisar mi cap table",
        "micro": "30 minutos. NDA disponible. Sin compromiso."
      }
    },
    "funds": {
      "seo": {
        "title": "Tokenización de fondos · Trinto",
        "description": "Llevamos las participaciones de tu fondo a un registro on-chain: suscripción, reembolso y valor liquidativo con menos conciliaciones y la ruta legal resuelta."
      },
      "hero": {
        "title": "Participaciones de tu fondo en un registro que se concilia solo",
        "lead": "Tokenizar un fondo no cambia lo que es. Cambia cómo se registran, se suscriben y se reembolsan sus participaciones. Diseñamos esa capa con tu gestora, tu depositario y tus abogados, y la dejamos funcionando."
      },
      "audience": [
        "Gestoras de fondos y de capital riesgo",
        "Depositarios y administradores de fondos",
        "Bancos privados y distribuidores",
        "Family offices con vehículos propios"
      ],
      "problem": {
        "title": "Distribuir un fondo cuesta más en operativa que en tecnología",
        "points": [
          "Cada suscripción y cada reembolso pasan por varias manos, y cada mano lleva su propio registro que luego hay que cuadrar.",
          "Abrir una clase nueva o un canal de distribución nuevo obliga a repetir integraciones con el agente de registro y con cada distribuidor.",
          "El valor liquidativo se publica una vez, pero se copia a mano en muchos sistemas.",
          "Y la duda razonable del comité, que es qué aporta esto frente al agente de registro que ya tienes."
        ]
      },
      "deliverables": [
        {
          "title": "Informe de viabilidad",
          "text": "Qué clase o vehículo conviene tokenizar, con qué ruta legal, en qué plazo y con qué rango de coste. Si no mejora tu operativa actual, lo decimos aquí."
        },
        {
          "title": "Modelo operativo",
          "text": "Quién hace qué entre gestora, depositario, entidad de registro y distribuidores, y qué pasos dejan de ser manuales."
        },
        {
          "title": "Participaciones con reglas",
          "text": "Contrato ERC-3643 con identidad del partícipe, lista de admitidos y límites de transmisión. Auditado antes de emitir."
        },
        {
          "title": "Suscripción y reembolso",
          "text": "Órdenes con ventanas y plazos reales del fondo, sobre ERC-4626, y ERC-7540 cuando la liquidación es diferida."
        },
        {
          "title": "Valor liquidativo on-chain",
          "text": "Publicación del valor liquidativo firmada por quien lo calcula, legible por distribuidores y sistemas internos."
        },
        {
          "title": "Integración y reporting",
          "text": "Conexión con tu administrador y tu depositario, e informes para partícipes, auditoría y supervisor."
        }
      ],
      "diagram": {
        "caption": "De la orden del partícipe al registro, sin copiar datos a mano",
        "steps": [
          {
            "label": "Partícipe",
            "note": "Se identifica una vez y queda admitido."
          },
          {
            "label": "Orden",
            "note": "Suscribe o reembolsa dentro de la ventana del fondo."
          },
          {
            "label": "Valor liquidativo",
            "note": "Se publica firmado y fija el precio de la orden."
          },
          {
            "label": "Registro",
            "note": "Las participaciones se emiten o se amortizan."
          },
          {
            "label": "Informe",
            "note": "Gestora, depositario y partícipe ven el mismo dato."
          }
        ]
      },
      "phases": [
        {
          "name": "Viabilidad",
          "duration": "2 semanas",
          "text": "Revisamos el vehículo, la clase y los canales de distribución. Sales con una ruta y un rango de coste."
        },
        {
          "name": "Estructura",
          "duration": "4 a 8 semanas",
          "text": "Modelo operativo, documentación y socios regulados. El calendario lo marcan la parte legal y el depositario."
        },
        {
          "name": "Construcción",
          "duration": "8 a 12 semanas",
          "text": "Contratos, flujos de órdenes e integraciones con administración y depositaría. Auditoría externa antes de emitir."
        },
        {
          "name": "Emisión y operación",
          "duration": "Continuo",
          "text": "Primeras suscripciones, operativa diaria e informes. O traspaso completo a tu equipo."
        }
      ],
      "route": {
        "title": "La ruta regulatoria, en claro",
        "intro": "Un fondo tokenizado sigue siendo un fondo. Se mantiene su normativa y se añade la del registro distribuido.",
        "items": [
          {
            "term": "Instrumento financiero",
            "text": "Las participaciones de un fondo son instrumentos financieros. Aplican MiFID II y la normativa de fondos, no MiCA."
          },
          {
            "term": "Registro distribuido",
            "text": "La Ley 6/2023 permite representar valores en registro distribuido. La emisión designa una entidad responsable de la inscripción y registro (ERIR), que debe ser una entidad regulada."
          },
          {
            "term": "Gestora y depositario",
            "text": "Siguen teniendo sus funciones y su responsabilidad. El diseño tiene que encajar en sus procedimientos, no sustituirlos."
          },
          {
            "term": "Distribución",
            "text": "Quién puede comprar y en qué países depende del tipo de fondo y de su pasaporte. Las reglas del token reflejan esos límites."
          },
          {
            "term": "Pagos",
            "text": "Las suscripciones y los reembolsos pueden liquidarse por transferencia o con un token de dinero electrónico de un emisor autorizado, según decidan la gestora y el depositario."
          }
        ]
      },
      "ownership": [
        {
          "item": "Fondo y activos",
          "owner": "Fondo y depositario",
          "note": "Nada cambia. Nunca pasan por nosotros."
        },
        {
          "item": "Registro de partícipes",
          "owner": "Gestora o ERIR",
          "note": "Según cómo se estructure la emisión."
        },
        {
          "item": "Contratos inteligentes",
          "owner": "Gestora",
          "note": "Desplegados desde sus claves. Código y auditoría entregados."
        },
        {
          "item": "Claves de emisión",
          "owner": "Gestora o su custodio",
          "note": "Diseñamos la política de firma, no las retenemos."
        },
        {
          "item": "Integraciones y repositorios",
          "owner": "Gestora",
          "note": "Código, documentación y accesos, listos para traspasar."
        }
      ],
      "notFit": [
        "Si tu agente de registro ya te da lo que buscas y no vas a abrir canales nuevos.",
        "Si la gestora o el depositario no participan en el diseño desde el principio.",
        "Si el objetivo es llegar a inversores que el fondo no puede admitir por su régimen."
      ],
      "faq": [
        {
          "q": "¿Hay que crear un fondo nuevo?",
          "a": "No necesariamente. A menudo se tokeniza una clase de participaciones de un fondo existente. Lo decide la gestora con sus abogados en la fase de viabilidad."
        },
        {
          "q": "¿Qué gana la gestora?",
          "a": "Un único registro que comparten gestora, depositario y distribuidores, menos conciliaciones y la posibilidad de abrir canales nuevos sin repetir integraciones. Si en tu caso no se cumple, no compensa."
        },
        {
          "q": "¿El depositario sigue siendo necesario?",
          "a": "Sí. Sus funciones no desaparecen. Lo que cambia es que consulta el mismo registro que la gestora en lugar de recibir ficheros."
        },
        {
          "q": "¿Podrán los partícipes transmitir sus participaciones?",
          "a": "Solo a otros inversores admitidos y dentro de las reglas del fondo. Que exista un comprador depende de la demanda, y eso no lo garantiza nadie."
        },
        {
          "q": "¿En qué red se emite?",
          "a": "En la que encaje con tus distribuidores, tu custodio y tu coste por operación, pública o permisionada. No vendemos ninguna y justificamos la elección por escrito."
        }
      ],
      "cta": {
        "title": "¿Tu fondo ganaría algo con un registro on-chain?",
        "label": "Revisar la tokenización de mi fondo",
        "micro": "30 minutos. NDA disponible. Sin compromiso."
      }
    },
    "nodes": {
      "seo": {
        "title": "Nodos y RPC dedicados · Trinto",
        "description": "Diseñamos y operamos nodos y endpoints RPC dedicados en tu nube, con SLA por escrito. Claves, repositorios y runbooks siguen siendo tuyos."
      },
      "hero": {
        "title": "Nodos y RPC dedicados, operados con un SLA por escrito",
        "lead": "Tu producto no debería depender de un endpoint compartido que no controlas. Diseñamos, desplegamos y operamos nodos propios en tu infraestructura, con un alcance firmado y todo documentado para que puedas llevártelo."
      },
      "audience": [
        "Emisores y plataformas de tokenización",
        "Bancos, fintech y proveedores de criptoactivos",
        "Protocolos y equipos de producto web3",
        "Custodios y exchanges"
      ],
      "problem": {
        "title": "Un endpoint compartido funciona hasta el día que deja de hacerlo",
        "points": [
          "Los límites de peticiones y la latencia cambian sin aviso, y tu aplicación los sufre en producción.",
          "No sabes qué versión de cliente responde ni cuándo se actualiza, así que un hard fork te pilla por sorpresa.",
          "Tu equipo de riesgos pregunta dónde corren los nodos y quién tiene acceso, y la respuesta es de un tercero.",
          "Montarlos en casa es viable, pero mantenerlos sincronizados, vigilados y actualizados es un trabajo continuo."
        ]
      },
      "deliverables": [
        {
          "title": "Diseño de arquitectura",
          "text": "Redes, tipo de nodo, redundancia y regiones según tu carga real. Con el coste de infraestructura estimado antes de desplegar."
        },
        {
          "title": "Despliegue reproducible",
          "text": "Infraestructura como código en tu cuenta de nube o en tus servidores. El repositorio es tuyo desde el primer commit."
        },
        {
          "title": "Endpoints RPC",
          "text": "Acceso autenticado, balanceo entre nodos y límites definidos por ti, no por un plan comercial."
        },
        {
          "title": "Monitorización y alertas",
          "text": "Sincronización, latencia, disco y pares, con paneles que tu equipo puede consultar."
        },
        {
          "title": "Runbooks",
          "text": "Procedimientos escritos para resincronizar, actualizar clientes y responder a incidencias."
        },
        {
          "title": "SLA y traspaso",
          "text": "Tiempos de respuesta acordados y firmados. Si cambias de proveedor, te llevas código, datos y documentación."
        }
      ],
      "diagram": {
        "caption": "De tu aplicación a la red, sin intermediarios opacos",
        "steps": [
          {
            "label": "Aplicación",
            "note": "Tu producto envía peticiones a un endpoint que controlas."
          },
          {
            "label": "Balanceador",
            "note": "Reparte la carga y retira los nodos que no están sanos."
          },
          {
            "label": "Nodos",
            "note": "Clientes de ejecución y consenso, redundados en tu nube."
          },
          {
            "label": "Red",
            "note": "La red pública o privada con la que se sincronizan."
          },
          {
            "label": "Guardia",
            "note": "Alertas que llegan a un ingeniero con un runbook delante."
          }
        ]
      },
      "phases": [
        {
          "name": "Revisión",
          "duration": "1 a 2 semanas",
          "text": "Analizamos carga, redes y requisitos de cumplimiento. Sales con una arquitectura y un rango de coste."
        },
        {
          "name": "Despliegue",
          "duration": "2 a 4 semanas",
          "text": "Infraestructura como código, sincronización inicial y pruebas de carga en un entorno previo."
        },
        {
          "name": "Puesta en producción",
          "duration": "1 a 2 semanas",
          "text": "Migración gradual del tráfico, alertas afinadas y runbooks revisados con tu equipo."
        },
        {
          "name": "Operación",
          "duration": "Continuo",
          "text": "Actualizaciones, hard forks y guardia bajo el SLA firmado. O traspaso completo a tu equipo."
        }
      ],
      "route": {
        "title": "Decisiones técnicas y de cumplimiento, en claro",
        "intro": "Cada decisión queda escrita con su motivo, para que tu equipo técnico y el de riesgos puedan revisarla.",
        "items": [
          {
            "term": "Despliegue",
            "text": "En tu cuenta de nube, en tus servidores o en un modelo híbrido. La infraestructura está a tu nombre y la factura también."
          },
          {
            "term": "Accesos",
            "text": "Trabajamos con acceso de solo lectura por defecto y permisos elevados solo para tareas concretas, registradas y con caducidad."
          },
          {
            "term": "Actualizaciones",
            "text": "Seguimos el calendario de cada red, probamos las versiones de cliente en preproducción y planificamos los hard forks con antelación."
          },
          {
            "term": "DORA",
            "text": "Si eres una entidad financiera, somos un proveedor TIC bajo DORA, aplicable desde el 17 de enero de 2025. Adaptamos contrato, registro de incidentes y plan de salida a lo que exige tu marco."
          },
          {
            "term": "Traspaso",
            "text": "Repositorios, snapshots, paneles y runbooks se entregan documentados cuando lo pidas, no solo al terminar."
          }
        ]
      },
      "ownership": [
        {
          "item": "Cuenta de nube y servidores",
          "owner": "Tú",
          "note": "Desplegamos en tu infraestructura."
        },
        {
          "item": "Código de infraestructura",
          "owner": "Tú",
          "note": "En tu repositorio, con historial completo."
        },
        {
          "item": "Credenciales y claves de acceso",
          "owner": "Tú",
          "note": "Nuestros accesos son nominales y revocables."
        },
        {
          "item": "Runbooks y paneles",
          "owner": "Tú",
          "note": "Los escribimos nosotros y quedan en tus sistemas."
        },
        {
          "item": "Operación diaria",
          "owner": "Trinto",
          "note": "Bajo el SLA firmado, mientras dure el contrato."
        }
      ],
      "notFit": [
        "Si tu volumen cabe de sobra en un plan de RPC compartido y no tienes requisitos de control.",
        "Si buscas una API de autoservicio para empezar hoy sin hablar con nadie.",
        "Si no puedes darnos acceso a un entorno donde desplegar a tu nombre."
      ],
      "faq": [
        {
          "q": "¿Por qué nodos propios y no un proveedor de RPC?",
          "a": "Por control. Decides versiones, límites y ubicación, y puedes enseñar a un auditor quién accede a qué. Si no necesitas nada de eso, un proveedor compartido es más barato y te lo diremos."
        },
        {
          "q": "¿En qué nube desplegáis?",
          "a": "En la que ya uses o en tus propios servidores. No revendemos infraestructura ni cobramos margen sobre ella."
        },
        {
          "q": "¿Qué garantiza el SLA?",
          "a": "Tiempos de respuesta ante incidencias y ventanas de mantenimiento, acordados contigo y firmados. No publicamos un porcentaje genérico porque depende de la arquitectura que elijas."
        },
        {
          "q": "¿Qué pasa en un hard fork?",
          "a": "Lo planificamos con antelación, actualizamos primero en preproducción y te avisamos de cualquier cambio que afecte a tu aplicación."
        },
        {
          "q": "¿Podemos operarlo nosotros después?",
          "a": "Sí. El traspaso está previsto desde el contrato, con formación a tu equipo y un periodo de acompañamiento si lo quieres."
        }
      ],
      "cta": {
        "title": "¿Tu producto depende de un endpoint que no controlas?",
        "label": "Pide la revisión de tu arquitectura de nodos",
        "micro": "NDA disponible. Sin acceso a tus claves."
      }
    },
    "private": {
      "seo": {
        "title": "Redes privadas y de consorcio · Trinto",
        "description": "Diseñamos, desplegamos y operamos redes permisionadas sobre Besu, con gobierno, privacidad y operación definidos desde el primer día."
      },
      "hero": {
        "title": "Una red privada con gobierno y operación desde el primer día",
        "lead": "Levantar unos nodos es la parte corta. Lo difícil es decidir quién valida, quién entra, qué ve cada participante y quién responde cuando algo falla. Diseñamos esas reglas con el consorcio y operamos la red sobre Besu."
      },
      "audience": [
        "Consorcios bancarios y de mercado",
        "Administraciones y sector público",
        "Grupos empresariales y cadenas de suministro",
        "Infraestructuras de mercado y emisores"
      ],
      "problem": {
        "title": "Las redes de consorcio se atascan más en el gobierno que en la técnica",
        "points": [
          "Los pilotos funcionan con tres nodos en un mismo proveedor y se paran cuando hay que repartir la operación entre varios socios.",
          "Nadie ha escrito cómo se admite a un participante nuevo, cómo se le expulsa ni cómo se actualiza la red.",
          "La privacidad se decide tarde, y hay datos que no deberían estar a la vista de todos los miembros.",
          "Cuando un nodo cae, cada socio espera que lo arregle otro."
        ]
      },
      "deliverables": [
        {
          "title": "Modelo de gobierno",
          "text": "Quién valida, cómo se vota la entrada y la salida de participantes y cómo se aprueban los cambios. En un documento que firman los socios."
        },
        {
          "title": "Diseño de red",
          "text": "Consenso, número de validadores, permisos por nodo y por cuenta, y topología entre las organizaciones."
        },
        {
          "title": "Privacidad",
          "text": "Qué queda en la cadena, qué fuera y qué solo entre algunas partes, con la protección de datos considerada desde el diseño."
        },
        {
          "title": "Despliegue multi-organización",
          "text": "Nodos en la infraestructura de cada socio, con el mismo código reproducible y un procedimiento de alta."
        },
        {
          "title": "Herramientas de operación",
          "text": "Explorador, monitorización, alertas y gestión de permisos que el consorcio puede usar sin depender de nosotros."
        },
        {
          "title": "Runbooks y traspaso",
          "text": "Procedimientos para altas, bajas, actualizaciones e incidencias, entregados al consorcio."
        }
      ],
      "diagram": {
        "caption": "De un acuerdo entre socios a una red que funciona",
        "steps": [
          {
            "label": "Gobierno",
            "note": "Los socios acuerdan reglas de entrada, voto y cambio."
          },
          {
            "label": "Permisos",
            "note": "Las reglas se traducen a listas de nodos y cuentas."
          },
          {
            "label": "Validadores",
            "note": "Cada organización opera los suyos, o nos lo encarga."
          },
          {
            "label": "Aplicaciones",
            "note": "Contratos y sistemas de cada socio se conectan a la red."
          },
          {
            "label": "Operación",
            "note": "Guardia y actualizaciones coordinadas entre todos."
          }
        ]
      },
      "phases": [
        {
          "name": "Revisión",
          "duration": "2 a 3 semanas",
          "text": "Caso de uso, socios y requisitos. Incluye la pregunta de si una red privada es la opción correcta."
        },
        {
          "name": "Gobierno y diseño",
          "duration": "3 a 6 semanas",
          "text": "Reglas del consorcio y arquitectura. El calendario lo marca el acuerdo entre socios, no la técnica."
        },
        {
          "name": "Despliegue",
          "duration": "4 a 8 semanas",
          "text": "Red de pruebas, alta de las organizaciones y red de producción, con pruebas de fallo."
        },
        {
          "name": "Operación",
          "duration": "Continuo",
          "text": "Actualizaciones, altas de participantes y guardia. O traspaso al equipo que designe el consorcio."
        }
      ],
      "route": {
        "title": "Decisiones técnicas y de cumplimiento, en claro",
        "intro": "Cada decisión se documenta con sus alternativas, para que la revisen los equipos técnicos, jurídicos y de riesgos de todos los socios.",
        "items": [
          {
            "term": "Consenso",
            "text": "Besu ofrece consenso de prueba de autoridad, pensado para validadores conocidos. Elegimos la variante y el número de validadores según cuántos fallos debe tolerar la red."
          },
          {
            "term": "Privacidad y datos",
            "text": "Los datos personales no se escriben en la cadena. Definimos qué se registra, qué se guarda fuera y cómo se atienden los derechos de protección de datos."
          },
          {
            "term": "Despliegue",
            "text": "Cada socio en su nube o en sus servidores, o un modelo híbrido. Ninguna organización, tampoco nosotros, controla sola la red."
          },
          {
            "term": "Interoperabilidad",
            "text": "Si la red debe convivir con otras, como las iniciativas públicas europeas tipo EBSI o una red pública, lo tenemos en cuenta desde el diseño. La compatibilidad concreta se verifica caso por caso."
          },
          {
            "term": "DORA y traspaso",
            "text": "Para socios que son entidades financieras somos proveedor TIC bajo DORA, aplicable desde el 17 de enero de 2025. El plan de salida y el traspaso están en el contrato."
          }
        ]
      },
      "ownership": [
        {
          "item": "Reglas de gobierno",
          "owner": "El consorcio",
          "note": "Las redactamos contigo. Las aprueban los socios."
        },
        {
          "item": "Nodos y claves de validador",
          "owner": "Cada socio",
          "note": "En su infraestructura. No retenemos claves."
        },
        {
          "item": "Código y configuración",
          "owner": "El consorcio",
          "note": "En un repositorio común, con historial."
        },
        {
          "item": "Datos de negocio",
          "owner": "Cada socio",
          "note": "Según las reglas de privacidad acordadas."
        },
        {
          "item": "Operación diaria",
          "owner": "Trinto o el consorcio",
          "note": "Según el alcance firmado."
        }
      ],
      "notFit": [
        "Si hay un único participante. Una base de datos resuelve lo mismo con menos coste.",
        "Si el caso necesita liquidez o usuarios abiertos. Ahí encaja mejor una red pública o una capa 2.",
        "Si los socios aún no están dispuestos a acordar reglas de gobierno."
      ],
      "faq": [
        {
          "q": "¿Por qué Besu?",
          "a": "Es un cliente de Ethereum de código abierto con permisos y consenso para validadores conocidos, de modo que los contratos y las herramientas del ecosistema Ethereum sirven. Si tu caso pide otra tecnología, lo decimos en la revisión."
        },
        {
          "q": "¿Red privada o red pública?",
          "a": "Depende de quién deba participar y de qué deba verse. Lo analizamos antes de proponer nada, y a veces la respuesta es una red pública con permisos en el contrato."
        },
        {
          "q": "¿Quién opera los nodos?",
          "a": "Lo deseable es que cada socio opere el suyo. Podemos operarlos por encargo de cada organización, en su infraestructura y con sus claves."
        },
        {
          "q": "¿Cómo se incorpora un socio nuevo?",
          "a": "Con el procedimiento de alta que fija el gobierno de la red: aprobación de los socios, despliegue del nodo y permisos. Queda documentado para que el consorcio lo haga sin nosotros."
        },
        {
          "q": "¿Podemos conectar la red con otras?",
          "a": "Sí, aunque cada conexión añade riesgo y hay que diseñarla. Lo valoramos según lo que deba cruzar de una red a otra."
        }
      ],
      "cta": {
        "title": "¿Tu consorcio necesita una red que funcione más allá del piloto?",
        "label": "Pide el diseño de tu red Besu",
        "micro": "NDA disponible. Sin acceso a tus claves."
      }
    },
    "real-estate": {
      "seo": {
        "title": "Tokenización inmobiliaria en España · Trinto",
        "description": "Estructuramos el vehículo, construimos los tokens de acciones o deuda con sus reglas de transmisión y automatizamos el reparto de rentas."
      },
      "hero": {
        "title": "Tokenización inmobiliaria con ruta legal y fecha de emisión",
        "lead": "No se tokeniza un edificio. Se tokenizan acciones, deuda o derechos sobre el vehículo que lo posee. Estructuramos ese vehículo contigo, construimos los tokens con sus reglas de transmisión y dejamos funcionando el reparto de rentas."
      },
      "audience": [
        "Promotores y patrimonialistas",
        "Gestoras inmobiliarias y SOCIMI",
        "Family offices",
        "Plataformas de financiación participativa"
      ],
      "problem": {
        "title": "Captar capital fraccionado sin que la operativa se coma el margen",
        "points": [
          "La estructura decide todo lo demás. Acciones, deuda o préstamo participativo: cada vía tiene inversores, límites y costes distintos.",
          "El registro de inversores vive en hojas de cálculo, y cada transmisión es un documento, un correo y una conciliación.",
          "Repartir rentas a cientos de titulares es trabajo manual cada trimestre.",
          "Y queda la pregunta que casi nadie contesta con franqueza, que es quién va a comprar y dónde podrá vender después."
        ]
      },
      "deliverables": [
        {
          "title": "Informe de viabilidad",
          "text": "Ruta legal posible, estructura recomendada, plazo y rango de coste. Si la emisión no compensa, lo decimos aquí."
        },
        {
          "title": "Estructura del vehículo",
          "text": "Con tus abogados, el tipo de sociedad, los derechos que da el token y la documentación de la emisión."
        },
        {
          "title": "Token con reglas",
          "text": "Contrato ERC-3643 con identidad del inversor, lista de admitidos y límites de transmisión. Auditado antes de emitir."
        },
        {
          "title": "Portal del inversor",
          "text": "Alta, verificación de identidad, suscripción y documentación, bajo tu marca."
        },
        {
          "title": "Reparto de rentas",
          "text": "Distribución programada a los titulares registrados en la fecha de corte, con informe para tu contabilidad."
        },
        {
          "title": "Plan de negociación",
          "text": "Qué vías de transmisión son realistas para tu emisión y qué exige cada una. Sin promesas de liquidez."
        }
      ],
      "diagram": {
        "caption": "Del edificio al inversor, en cinco pasos",
        "steps": [
          {
            "label": "Activo",
            "note": "El inmueble, con su tasación y sus cargas revisadas."
          },
          {
            "label": "Vehículo",
            "note": "La sociedad que lo posee y que emite."
          },
          {
            "label": "Emisión",
            "note": "Participaciones o deuda representadas en tokens con reglas."
          },
          {
            "label": "Registro",
            "note": "Titularidad anotada. Con entidad de registro si es valor negociable."
          },
          {
            "label": "Inversores",
            "note": "Suscriben, cobran rentas y transmiten dentro de las reglas."
          }
        ]
      },
      "phases": [
        {
          "name": "Viabilidad",
          "duration": "2 semanas",
          "text": "Revisamos activo, objetivo de captación e inversores previstos. Sales con una ruta y un rango de coste."
        },
        {
          "name": "Estructura",
          "duration": "4 a 8 semanas",
          "text": "Vehículo, documentación y socios regulados. El calendario lo marca la parte legal, no la técnica."
        },
        {
          "name": "Construcción",
          "duration": "6 a 12 semanas",
          "text": "Contratos, portal e integraciones de identidad y pagos. Auditoría externa antes de emitir."
        },
        {
          "name": "Emisión y operación",
          "duration": "Continuo",
          "text": "Suscripción, repartos, informes y soporte. O traspaso completo a tu equipo."
        }
      ],
      "route": {
        "title": "La ruta regulatoria, en claro",
        "intro": "Qué norma aplica depende de los derechos que dé el token. Lo determinamos con tus abogados antes de construir nada.",
        "items": [
          {
            "term": "Valor negociable",
            "text": "Si el token representa acciones o deuda negociable, es un instrumento financiero. Aplican MiFID II y la Ley 6/2023, no MiCA, y la emisión designa una entidad responsable de la inscripción y registro (ERIR)."
          },
          {
            "term": "Préstamo participativo",
            "text": "Una vía frecuente en inmobiliario, en la que el inversor presta al vehículo y cobra según resultados. Su encaje depende de cómo se ofrezca y a quién."
          },
          {
            "term": "Folleto",
            "text": "Ofrecer valores al público exige folleto salvo que aplique una exención por importe o por tipo de inversor. Lo valora tu asesor legal y nosotros adaptamos la emisión a lo que decida."
          },
          {
            "term": "MiCA",
            "text": "Regula los criptoactivos que no son instrumentos financieros y a quienes prestan servicios sobre ellos. Si la operación incluye custodia o intercambio, quien los preste debe estar autorizado."
          },
          {
            "term": "Prevención de blanqueo",
            "text": "Identificación de inversores y origen de los fondos, con un proveedor de verificación integrado en el alta."
          }
        ]
      },
      "ownership": [
        {
          "item": "Inmueble y vehículo",
          "owner": "Tú",
          "note": "Nunca pasan por nosotros."
        },
        {
          "item": "Contratos inteligentes",
          "owner": "Tú",
          "note": "Desplegados desde tus claves. Código y auditoría entregados."
        },
        {
          "item": "Claves de emisión",
          "owner": "Tú o tu custodio",
          "note": "Diseñamos la política de firma, no las retenemos."
        },
        {
          "item": "Registro de titulares",
          "owner": "Emisor o ERIR",
          "note": "Según el tipo de valor."
        },
        {
          "item": "Portal y repositorios",
          "owner": "Tú",
          "note": "Código, documentación y accesos, listos para traspasar."
        }
      ],
      "notFit": [
        "Si quieres vender a minoristas sin estructura legal ni asesor jurídico.",
        "Si el plan depende de prometer rentabilidad o liquidez garantizadas.",
        "Si el inmueble tiene cargas o titularidad sin resolver. Primero eso."
      ],
      "faq": [
        {
          "q": "¿Puedo tokenizar el inmueble directamente?",
          "a": "No. El inmueble sigue inscrito en el Registro de la Propiedad a nombre del vehículo. Lo que se tokeniza son derechos sobre ese vehículo, sean acciones, participaciones o deuda."
        },
        {
          "q": "¿A partir de qué tamaño tiene sentido?",
          "a": "Cuando el coste de estructurar y emitir es pequeño frente al capital que se capta. Lo calculamos en la sesión de viabilidad, y a veces la respuesta es que no compensa."
        },
        {
          "q": "¿Podrán vender los inversores?",
          "a": "Podrán transmitir a otros inversores admitidos, dentro de las reglas del token. Que haya comprador depende de la demanda, y eso no lo garantiza nadie."
        },
        {
          "q": "¿Cómo cobran las rentas?",
          "a": "El contrato distribuye a los titulares registrados en la fecha de corte. El medio de pago, euros por transferencia o un token de dinero electrónico, depende de tu estructura."
        },
        {
          "q": "¿Qué tamaño tiene hoy este mercado?",
          "a": "Pequeño. El inmobiliario tokenizado activo ronda los 200 millones de dólares en todo el mundo según DefiLlama (diciembre de 2026). Conviene emitir pensando en tus inversores, no en un mercado secundario que aún no existe."
        }
      ],
      "cta": {
        "title": "¿Tu inmueble está listo para una emisión?",
        "label": "Revisar mi emisión inmobiliaria",
        "micro": "30 minutos. NDA disponible. Sin compromiso."
      }
    },
    "rollups": {
      "seo": {
        "title": "Appchains y rollups · Trinto",
        "description": "Elegimos, desplegamos y operamos tu appchain o rollup según liquidación, coste y soberanía. Las claves, los repositorios y los runbooks quedan en tu poder."
      },
      "hero": {
        "title": "Tu propia cadena, elegida con criterio y operada con guardia",
        "lead": "Una cadena propia no es un fin. Es una decisión sobre dónde liquidas, cuánto pagas por operación y quién controla el secuenciador. Te ayudamos a tomarla con datos, la desplegamos y la operamos, o te la entregamos lista para que lo haga tu equipo."
      },
      "audience": [
        "Protocolos y aplicaciones web3",
        "Emisores y plataformas de activos tokenizados",
        "Fintech y entidades de pago",
        "Consorcios y empresas con red propia"
      ],
      "problem": {
        "title": "Lanzar una cadena es fácil. Mantenerla viva es el trabajo",
        "points": [
          "El stack se elige por moda o por la subvención de turno, y la decisión pesa años. Migrar después cuesta más que elegir bien al principio.",
          "El secuenciador, los puentes y la disponibilidad de datos suelen quedar en manos de un tercero sin que nadie haya escrito qué pasa si falla.",
          "El coste real por operación aparece cuando llega el tráfico, no en la hoja de cálculo del lanzamiento.",
          "Cada actualización del stack es una ventana de riesgo que alguien tiene que planificar, ensayar y ejecutar."
        ]
      },
      "deliverables": [
        {
          "title": "Informe de decisión",
          "text": "Comparativa de stacks para tu caso, con liquidación, coste estimado por operación, soberanía y riesgos. Incluye la opción de no lanzar cadena propia."
        },
        {
          "title": "Arquitectura de la cadena",
          "text": "Secuenciador, disponibilidad de datos, puentes, gobierno de las actualizaciones y permisos, documentados antes de desplegar."
        },
        {
          "title": "Red de pruebas",
          "text": "Un entorno completo donde tu equipo despliega contratos y mide costes y tiempos antes de comprometerse."
        },
        {
          "title": "Despliegue en producción",
          "text": "Red principal, exploradores, RPC e indexación, con infraestructura como código en tu repositorio."
        },
        {
          "title": "Puentes y salida de fondos",
          "text": "Configuración y pruebas del puente con la capa base, incluido el procedimiento de retirada si el secuenciador se detiene."
        },
        {
          "title": "Operación o traspaso",
          "text": "Guardia y actualizaciones con SLA firmado por escrito, o formación y traspaso completo a tu equipo."
        }
      ],
      "diagram": {
        "caption": "De la decisión a la cadena en producción",
        "steps": [
          {
            "label": "Criterios",
            "note": "Liquidación, coste, soberanía y datos, ordenados por lo que te importa."
          },
          {
            "label": "Stack",
            "note": "El marco que mejor cumple esos criterios, justificado por escrito."
          },
          {
            "label": "Pruebas",
            "note": "Red de pruebas con tus contratos y tu tráfico estimado."
          },
          {
            "label": "Producción",
            "note": "Red principal, puentes y herramientas desplegados desde tu repositorio."
          },
          {
            "label": "Operación",
            "note": "Guardia, actualizaciones y post-mortems, o traspaso a tu equipo."
          }
        ]
      },
      "phases": [
        {
          "name": "Decisión",
          "duration": "2 a 3 semanas",
          "text": "Revisamos tu caso de uso, tu tráfico previsto y tus obligaciones. Sales con un stack recomendado y sus alternativas."
        },
        {
          "name": "Diseño",
          "duration": "2 a 4 semanas",
          "text": "Arquitectura, gobierno de claves y actualizaciones, y plan de pruebas. Nada se despliega sin este documento."
        },
        {
          "name": "Despliegue",
          "duration": "4 a 8 semanas",
          "text": "Red de pruebas primero, producción después. El plazo depende del stack y de las integraciones."
        },
        {
          "name": "Operación",
          "duration": "Continuo",
          "text": "Monitorización, guardia y actualizaciones con tiempos de respuesta acordados. O traspaso documentado."
        }
      ],
      "route": {
        "title": "Decisiones técnicas y de cumplimiento, en claro",
        "intro": "No vendemos ningún stack. Estas son las decisiones que fijamos contigo por escrito antes de desplegar.",
        "items": [
          {
            "term": "Stack",
            "text": "Trabajamos con los marcos mantenidos hoy: OP Stack, Arbitrum chains y ZK Stack. Polygon CDK sigue disponible, con despliegue gestionado opcional, y lo valoramos caso por caso."
          },
          {
            "term": "Liquidación y datos",
            "text": "Dónde se liquida la cadena y dónde se publican sus datos determina la seguridad que hereda y el coste por operación. Son dos decisiones distintas y las tratamos por separado."
          },
          {
            "term": "Secuenciador",
            "text": "Quién ordena las transacciones, qué ocurre si se detiene y cómo salen los fondos sin él. Lo dejamos documentado y probado."
          },
          {
            "term": "Puentes",
            "text": "El puente con la capa base es el punto más delicado. Usamos el canónico del stack siempre que sea posible y limitamos los de terceros a lo imprescindible."
          },
          {
            "term": "Cumplimiento",
            "text": "Si la cadena da servicio a entidades reguladas, la operación debe encajar en sus obligaciones con proveedores tecnológicos, como DORA. Lo incorporamos al diseño y al contrato."
          }
        ]
      },
      "ownership": [
        {
          "item": "Claves de administración y actualización",
          "owner": "Tú",
          "note": "Diseñamos el esquema de firma. No las retenemos."
        },
        {
          "item": "Repositorios e infraestructura como código",
          "owner": "Tú",
          "note": "Todo se despliega desde tu repositorio."
        },
        {
          "item": "Cuentas de nube y servidores",
          "owner": "Tú",
          "note": "Operamos con los permisos mínimos que nos concedas."
        },
        {
          "item": "Runbooks y documentación",
          "owner": "Tú",
          "note": "Escritos durante el proyecto y entregados al día."
        },
        {
          "item": "Secuenciador",
          "owner": "Según el diseño",
          "note": "Tuyo, nuestro bajo contrato o de un tercero. Queda por escrito."
        }
      ],
      "notFit": [
        "Si tu aplicación funciona bien en una red existente. Te lo diremos en la fase de decisión.",
        "Si el motivo para lanzar cadena es solo una subvención o un anuncio.",
        "Si nadie en tu organización va a ser responsable de las claves de administración."
      ],
      "faq": [
        {
          "q": "¿Necesito de verdad una cadena propia?",
          "a": "Muchas veces no. Tiene sentido cuando necesitas controlar el coste por operación, las reglas de acceso o el calendario de actualizaciones. Si una red existente te sirve, es más barato y más seguro quedarse en ella."
        },
        {
          "q": "¿Qué stack recomendáis?",
          "a": "Ninguno por defecto. Depende de dónde quieras liquidar, de tu tráfico y de cuánta soberanía necesites. El informe de decisión compara las opciones con tus criterios y explica la recomendación."
        },
        {
          "q": "¿Qué pasa si el secuenciador se cae?",
          "a": "Depende del diseño, y por eso se decide antes de desplegar. Dejamos documentado y ensayado el procedimiento de recuperación y la vía para retirar fondos hacia la capa base."
        },
        {
          "q": "¿Podemos operarla nosotros?",
          "a": "Sí. Todo queda en tus repositorios y cuentas, con runbooks. Podemos operar con guardia, acompañar a tu equipo durante un periodo o entregar y retirarnos."
        },
        {
          "q": "¿Y si más adelante queremos cambiar de proveedor?",
          "a": "Te llevas repositorios, configuración, runbooks e historial de incidencias. Está en el contrato desde el primer día."
        }
      ],
      "cta": {
        "title": "¿Cadena propia o red existente? Decídelo con datos",
        "label": "Evalúa tu stack de rollup",
        "micro": "NDA disponible. Sin acceso a tus claves."
      }
    },
    "sre": {
      "seo": {
        "title": "Operación y SRE 24x7 · Trinto",
        "description": "Monitorización, alertas, runbooks, hard forks y guardia para tu infraestructura blockchain, con tiempos de respuesta firmados y traspaso documentado."
      },
      "hero": {
        "title": "Tu infraestructura blockchain, operada como un sistema crítico",
        "lead": "Los nodos no avisan antes de quedarse atrás y los hard forks no esperan a tu calendario. Vigilamos tu infraestructura, respondemos a las incidencias y dejamos por escrito qué pasó y qué cambia. Con acceso mínimo y sin tocar tus claves."
      },
      "audience": [
        "Emisores y plataformas en producción",
        "Bancos, fintech y proveedores de criptoactivos",
        "Protocolos y redes con nodos propios",
        "Equipos de plataforma sin guardia nocturna"
      ],
      "problem": {
        "title": "La cadena no para de noche. Tu equipo sí",
        "points": [
          "La monitorización se montó para el lanzamiento y nadie la ha revisado desde entonces. Las alertas o no suenan o suenan todas.",
          "El conocimiento de la operación vive en la cabeza de una o dos personas, sin runbooks que otra pueda seguir.",
          "Cada hard fork o actualización de cliente se resuelve a última hora, sin ensayo previo.",
          "Tras una incidencia nadie escribe qué pasó, y la misma causa vuelve unos meses después."
        ]
      },
      "deliverables": [
        {
          "title": "Auditoría de operación",
          "text": "Revisión de tu infraestructura, alertas y procedimientos actuales, con los riesgos ordenados por gravedad."
        },
        {
          "title": "Monitorización y alertas",
          "text": "Paneles y alertas sobre lo que importa: sincronización, pares, latencia, disco y salud de validadores, sin ruido."
        },
        {
          "title": "Runbooks",
          "text": "Procedimientos paso a paso para cada alerta y cada tarea recurrente, en tu repositorio y revisados tras cada uso."
        },
        {
          "title": "Actualizaciones y hard forks",
          "text": "Calendario de versiones de cliente y de red, con ensayo en entorno de pruebas y ventana de cambio acordada."
        },
        {
          "title": "Guardia",
          "text": "Ingenieros localizables fuera de horario, con un SLA firmado por escrito y tiempos de respuesta acordados contigo."
        },
        {
          "title": "Post-mortems",
          "text": "Informe escrito de cada incidencia relevante: qué pasó, por qué, qué se hizo y qué se cambia para que no se repita."
        }
      ],
      "diagram": {
        "caption": "Del primer aviso al cambio que evita que se repita",
        "steps": [
          {
            "label": "Señal",
            "note": "Una métrica cruza el umbral que definimos contigo."
          },
          {
            "label": "Alerta",
            "note": "Llega a la persona de guardia con el contexto necesario."
          },
          {
            "label": "Runbook",
            "note": "Se sigue el procedimiento escrito para esa alerta."
          },
          {
            "label": "Resolución",
            "note": "Servicio restablecido y aviso a tu equipo."
          },
          {
            "label": "Post-mortem",
            "note": "Causa, acciones y cambios, por escrito."
          }
        ]
      },
      "phases": [
        {
          "name": "Auditoría",
          "duration": "1 a 2 semanas",
          "text": "Revisamos lo que tienes con acceso de solo lectura. Sales con una lista de riesgos y un plan."
        },
        {
          "name": "Puesta a punto",
          "duration": "3 a 6 semanas",
          "text": "Monitorización, alertas y runbooks. El plazo depende de cuántas redes y entornos operes."
        },
        {
          "name": "Entrada en guardia",
          "duration": "1 a 2 semanas",
          "text": "Periodo en paralelo con tu equipo, con simulacros, antes de asumir la guardia."
        },
        {
          "name": "Operación",
          "duration": "Continuo",
          "text": "Guardia, actualizaciones e informe periódico. O formación y traspaso a tu equipo."
        }
      ],
      "route": {
        "title": "Decisiones técnicas y de cumplimiento, en claro",
        "intro": "Operar la infraestructura de otro exige dejar claro hasta dónde llega nuestro acceso y qué obligaciones asumimos. Lo fijamos en el contrato.",
        "items": [
          {
            "term": "Acceso",
            "text": "Solo lectura por defecto. Los permisos de cambio se conceden por tarea, quedan registrados y se retiran al terminar. No tenemos claves de retirada ni de administración. Las de firma de validador solo las usamos si operamos tus validadores, dentro de tu entorno."
          },
          {
            "term": "SLA",
            "text": "Se firma por escrito, con tiempos de respuesta acordados según la gravedad y la franja horaria. No publicamos porcentajes de disponibilidad genéricos: medimos la tuya y la informamos."
          },
          {
            "term": "DORA",
            "text": "Aplica desde el 17 de enero de 2025. Si eres una entidad financiera, somos para ti un proveedor tecnológico tercero, y el contrato recoge lo que la norma te exige pedirnos."
          },
          {
            "term": "Gestión de cambios",
            "text": "Toda actualización pasa por un entorno de pruebas y por una ventana acordada, con plan de vuelta atrás. Las urgentes se documentan después."
          },
          {
            "term": "Registro de incidencias",
            "text": "Cada incidencia queda anotada con su cronología. Te sirve para auditoría interna y para informar a tu regulador si procede."
          }
        ]
      },
      "ownership": [
        {
          "item": "Claves de validador, retirada y administración",
          "owner": "Tú",
          "note": "No las pedimos ni las guardamos."
        },
        {
          "item": "Cuentas de nube y servidores",
          "owner": "Tú",
          "note": "Operamos con los permisos que concedas, revocables."
        },
        {
          "item": "Paneles, alertas y runbooks",
          "owner": "Tú",
          "note": "En tus herramientas y tu repositorio."
        },
        {
          "item": "Historial de incidencias y post-mortems",
          "owner": "Tú",
          "note": "Entregado al día y completo al terminar el contrato."
        },
        {
          "item": "Guardia",
          "owner": "Trinto",
          "note": "Bajo SLA firmado, durante la vigencia del contrato."
        }
      ],
      "notFit": [
        "Si necesitas que alguien tenga tus claves para operar. No trabajamos así.",
        "Si no hay nadie en tu equipo que pueda aprobar cambios en producción.",
        "Si buscas solo un panel bonito sin procedimientos detrás."
      ],
      "faq": [
        {
          "q": "¿Qué cubre exactamente la guardia?",
          "a": "Lo que acordemos en el SLA: qué sistemas, qué franjas y con qué tiempos de respuesta según la gravedad. Queda por escrito antes de empezar."
        },
        {
          "q": "¿Podéis operar infraestructura que no habéis montado vosotros?",
          "a": "Sí. Empezamos por una auditoría con acceso de solo lectura, y solo asumimos la guardia cuando la monitorización y los runbooks están a un nivel que podemos sostener."
        },
        {
          "q": "¿Cómo gestionáis un hard fork?",
          "a": "Seguimos el calendario de cada red, probamos la nueva versión en un entorno de ensayo y acordamos contigo la ventana de cambio y el plan de vuelta atrás."
        },
        {
          "q": "¿Qué recibimos después de una incidencia?",
          "a": "Un post-mortem escrito con la cronología, la causa, lo que se hizo y los cambios propuestos. Sin buscar culpables."
        },
        {
          "q": "¿Y si queremos asumir la operación nosotros más adelante?",
          "a": "Los paneles, las alertas, los runbooks y el historial ya son tuyos. Añadimos formación y un periodo en paralelo, y nos retiramos."
        }
      ],
      "cta": {
        "title": "¿Quién atiende tu infraestructura a las tres de la madrugada?",
        "label": "Pide una auditoría de operación",
        "micro": "NDA disponible. Sin acceso a tus claves."
      }
    },
    "stablecoins": {
      "seo": {
        "title": "Stablecoins y dinero electrónico · Trinto",
        "description": "Diseño técnico y de cumplimiento MiCA para emisores de tokens de dinero electrónico y referenciados a activos, junto a la entidad licenciada que emite."
      },
      "hero": {
        "title": "Un token de dinero electrónico listo para pasar por el supervisor",
        "lead": "Bajo MiCA, un token de dinero electrónico solo puede emitirlo una entidad de crédito o de dinero electrónico. Nosotros no emitimos. Diseñamos con el emisor licenciado el contrato, los controles y la operativa, para que la parte técnica no frene la licencia ni la notificación del documento informativo."
      },
      "audience": [
        "Entidades de dinero electrónico",
        "Bancos y entidades de crédito",
        "Fintech y plataformas de pagos",
        "Emisores de valores tokenizados"
      ],
      "problem": {
        "title": "La licencia es del emisor. El riesgo técnico también",
        "points": [
          "Un token de pago es un contrato con poderes delicados, como emitir, quemar, pausar o congelar. Quién puede ejercer cada uno hay que decidirlo antes de programar.",
          "El supervisor pregunta por reservas, reembolso y continuidad. La respuesta técnica tiene que coincidir con lo que dice la documentación.",
          "La emisión y la quema deben cuadrar con el dinero que entra y sale de las cuentas de reserva, todos los días.",
          "Elegir red condiciona comisiones, custodia e integraciones durante años, y cambiarla después cuesta."
        ]
      },
      "deliverables": [
        {
          "title": "Informe de viabilidad",
          "text": "Qué tipo de token encaja con tu licencia y tu caso de uso, qué socio regulado falta si falta alguno, y un rango de coste."
        },
        {
          "title": "Diseño del token",
          "text": "Funciones de emisión, quema, pausa y congelación, con los roles que pueden ejercer cada una y sus límites."
        },
        {
          "title": "Contratos auditados",
          "text": "Contratos probados y revisados por un auditor independiente antes de desplegar, con plan de actualización."
        },
        {
          "title": "Política de claves",
          "text": "Quién firma cada operación, con qué quórum, y cómo se recupera el control si una clave se pierde."
        },
        {
          "title": "Conciliación de reservas",
          "text": "Cuadre diario entre tokens en circulación y saldos de reserva, con informe para el emisor y sus auditores."
        },
        {
          "title": "Integración y operación",
          "text": "Conexión con tu sistema central, monitorización y guardia. O traspaso completo a tu equipo."
        }
      ],
      "diagram": {
        "caption": "Del euro en cuenta al token, y de vuelta",
        "steps": [
          {
            "label": "Depósito",
            "note": "El cliente entrega fondos al emisor licenciado."
          },
          {
            "label": "Reserva",
            "note": "Los fondos quedan salvaguardados según la norma."
          },
          {
            "label": "Emisión",
            "note": "El emisor crea tokens por el mismo importe."
          },
          {
            "label": "Circulación",
            "note": "Los tokens se usan para pagar y liquidar."
          },
          {
            "label": "Reembolso",
            "note": "El titular devuelve tokens, se queman y recibe sus fondos."
          }
        ]
      },
      "phases": [
        {
          "name": "Viabilidad",
          "duration": "2 semanas",
          "text": "Revisamos licencia, caso de uso y red candidata. Sales con un alcance, los socios que hacen falta y un rango de coste."
        },
        {
          "name": "Diseño",
          "duration": "4 a 8 semanas",
          "text": "Roles, controles y política de claves, alineados con la documentación que prepara el equipo legal del emisor."
        },
        {
          "name": "Construcción",
          "duration": "6 a 12 semanas",
          "text": "Contratos, conciliación e integraciones. Auditoría externa antes de desplegar."
        },
        {
          "name": "Lanzamiento y operación",
          "duration": "Continuo",
          "text": "Despliegue, monitorización y soporte. El calendario de salida depende de los trámites del emisor ante el supervisor, no de nosotros."
        }
      ],
      "route": {
        "title": "Lo que pide MiCA, en claro",
        "intro": "MiCA regula desde el 30 de junio de 2024 los tokens de dinero electrónico y los referenciados a activos. El análisis jurídico es de los abogados del emisor. Nosotros lo llevamos al diseño.",
        "items": [
          {
            "term": "Token de dinero electrónico",
            "text": "Referenciado a una sola moneda oficial. Solo puede emitirlo una entidad de crédito o una entidad de dinero electrónico."
          },
          {
            "term": "Token referenciado a activos",
            "text": "Referenciado a otro valor o derecho, o a una combinación, incluidas varias monedas oficiales. Lo emite una entidad autorizada bajo MiCA o una entidad de crédito."
          },
          {
            "term": "Supervisión en España",
            "text": "El Banco de España supervisa a los emisores de tokens de dinero electrónico y de tokens referenciados a activos. La CNMV, a quienes prestan servicios sobre criptoactivos."
          },
          {
            "term": "Documento informativo",
            "text": "La emisión va acompañada de un documento que describe el token y sus riesgos. Lo redacta el equipo legal del emisor y el diseño técnico debe coincidir con él."
          },
          {
            "term": "Resiliencia operativa",
            "text": "Como proveedor tecnológico de una entidad regulada, trabajamos con las exigencias de DORA sobre terceros: contrato, continuidad y plan de salida."
          }
        ]
      },
      "ownership": [
        {
          "item": "Licencia y relación con el supervisor",
          "owner": "Emisor",
          "note": "No actuamos ante el supervisor ni emitimos."
        },
        {
          "item": "Fondos de reserva",
          "owner": "Emisor",
          "note": "Nunca pasan por nosotros."
        },
        {
          "item": "Claves de emisión y quema",
          "owner": "Emisor o su custodio",
          "note": "Diseñamos la política de firma, no las retenemos."
        },
        {
          "item": "Contratos inteligentes",
          "owner": "Emisor",
          "note": "Código, pruebas y auditoría entregados."
        },
        {
          "item": "Repositorios y documentación",
          "owner": "Emisor",
          "note": "Listos para traspasar a otro equipo."
        }
      ],
      "notFit": [
        "Si no tienes licencia ni un socio licenciado dispuesto a emitir. Sin emisor autorizado no hay proyecto.",
        "Si buscas una stablecoin algorítmica o sin reservas que la respalden.",
        "Si el plan es ofrecer rentabilidad a los titulares por tener el token."
      ],
      "faq": [
        {
          "q": "¿Puede Trinto emitir el token por nosotros?",
          "a": "No. La emisión corresponde a una entidad de crédito o de dinero electrónico. Si no lo eres, trabajamos contigo y con la entidad licenciada que actúe como emisor."
        },
        {
          "q": "¿En qué red conviene emitir?",
          "a": "En la que usen quienes van a pagar y cobrar con el token, y que tu custodio admita. Comparamos opciones por coste por operación, integraciones y controles disponibles, y lo dejamos por escrito."
        },
        {
          "q": "¿Se puede congelar o recuperar un saldo?",
          "a": "Si el contrato lo prevé, sí. Qué causas lo permiten y quién lo ejecuta se define con el equipo legal del emisor y queda fijado en los roles del contrato."
        },
        {
          "q": "¿Cómo se demuestra que las reservas cuadran?",
          "a": "Con una conciliación diaria entre los tokens en circulación, que son públicos en la red, y los saldos de las cuentas de reserva. El emisor decide qué parte publica y qué revisa su auditor."
        },
        {
          "q": "¿Sirve para liquidar valores tokenizados?",
          "a": "Sí, es uno de sus usos. Un token de dinero electrónico permite pagar una suscripción o un cupón en la misma red donde está el valor, de modo que entrega y pago se ejecutan juntos."
        }
      ],
      "cta": {
        "title": "¿Tu token de pago aguantará las preguntas del supervisor?",
        "label": "Revisar el diseño de mi token",
        "micro": "30 minutos. NDA disponible. Sin compromiso."
      }
    },
    "structuring": {
      "seo": {
        "title": "Estructuración y smart contracts ERC-3643 · Trinto",
        "description": "Traducimos la ruta regulatoria a reglas dentro del token: contratos ERC-3643, identidad del inversor, auditoría externa y plan de claves."
      },
      "hero": {
        "title": "Las reglas de tu emisión, escritas en el token y auditadas",
        "lead": "Un valor tokenizado no es un token cualquiera con un folleto al lado. Quién puede tenerlo, a quién puede transmitirse y qué pasa si se pierde una clave va dentro del contrato. Lo definimos con tus abogados y lo construimos sobre ERC-3643."
      },
      "audience": [
        "Emisores con la estructura legal ya definida",
        "Despachos y asesores de emisores",
        "Plataformas de inversión y gestoras",
        "Equipos técnicos que necesitan refuerzo"
      ],
      "problem": {
        "title": "El contrato tiene que decir lo mismo que los documentos",
        "points": [
          "Si los abogados y los programadores trabajan por separado, la documentación dice una cosa y el código hace otra. Eso aparece en la revisión o, peor, después de emitir.",
          "Un token estándar puede enviarse a cualquier dirección. Un valor no puede acabar en manos de quien no está identificado ni admitido.",
          "Los inversores pierden claves. Sin un procedimiento de recuperación previsto, esa participación queda bloqueada.",
          "Un contrato desplegado no se corrige con un parche. Hay que decidir de antemano quién puede actualizarlo y con qué controles."
        ]
      },
      "deliverables": [
        {
          "title": "Clasificación del token",
          "text": "Con tus abogados, qué es el token a efectos regulatorios y qué reglas se derivan de ello. La conclusión jurídica es suya, y nosotros la convertimos en requisitos."
        },
        {
          "title": "Especificación de derechos y reglas",
          "text": "Documento que lista cada derecho, restricción y evento, y cómo se ejecuta en el contrato. Lo firman legal y técnico."
        },
        {
          "title": "Contratos ERC-3643",
          "text": "Token permisionado con reglas de transmisión, límites por inversor o jurisdicción y funciones del agente."
        },
        {
          "title": "Identidad y lista de admitidos",
          "text": "Identidad on-chain de cada inversor, vinculada a su verificación, sin publicar datos personales en la red."
        },
        {
          "title": "Pruebas y auditoría externa",
          "text": "Batería de pruebas propia y revisión por un auditor independiente. Corregimos los hallazgos antes de desplegar."
        },
        {
          "title": "Plan de actualización y de claves",
          "text": "Quién puede cambiar el contrato, con qué quórum, y cómo se custodian y rotan las claves de administración."
        }
      ],
      "diagram": {
        "caption": "De la norma al contrato, en cinco pasos",
        "steps": [
          {
            "label": "Clasificación",
            "note": "Qué es el token y qué norma le aplica."
          },
          {
            "label": "Reglas",
            "note": "Derechos y restricciones, puestos por escrito."
          },
          {
            "label": "Contrato",
            "note": "Las reglas, programadas sobre ERC-3643."
          },
          {
            "label": "Auditoría",
            "note": "Un tercero independiente revisa el código."
          },
          {
            "label": "Despliegue",
            "note": "Desde tus claves, con el plan de actualización activo."
          }
        ]
      },
      "phases": [
        {
          "name": "Clasificación",
          "duration": "2 semanas",
          "text": "Sesiones con tus abogados para fijar qué es el token y qué reglas debe cumplir. Sales con una lista de requisitos."
        },
        {
          "name": "Especificación",
          "duration": "3 a 5 semanas",
          "text": "Derechos, restricciones, roles y eventos corporativos, descritos de forma que legal y técnico lean lo mismo."
        },
        {
          "name": "Desarrollo y auditoría",
          "duration": "6 a 12 semanas",
          "text": "Contratos, pruebas y revisión externa. El plazo depende de la agenda del auditor y de lo que encuentre."
        },
        {
          "name": "Despliegue y traspaso",
          "duration": "1 a 2 semanas",
          "text": "Despliegue en la red elegida desde tus claves, y entrega de código, pruebas e informe de auditoría."
        }
      ],
      "route": {
        "title": "Qué estándar y por qué",
        "intro": "La elección depende de qué es el token. Para valores, el estándar de referencia hoy es ERC-3643.",
        "items": [
          {
            "term": "ERC-3643",
            "text": "Estándar para tokens permisionados. Cada transmisión comprueba que el receptor tiene una identidad válida y cumple las reglas de la emisión."
          },
          {
            "term": "Identidad on-chain",
            "text": "Cada inversor tiene una identidad en la red, con acreditaciones emitidas por quien lo verificó. El contrato consulta esas acreditaciones, no datos personales."
          },
          {
            "term": "Recuperación forzosa",
            "text": "Si un inversor pierde sus claves, el agente designado puede reasignar su saldo a una dirección nueva. Quién es ese agente y cuándo actúa queda definido en la emisión."
          },
          {
            "term": "Bóvedas para fondos",
            "text": "Para suscripciones y reembolsos de fondos existen ERC-4626 y su extensión asíncrona ERC-7540, que admite órdenes que se ejecutan más tarde."
          },
          {
            "term": "Lo que no usamos",
            "text": "ERC-1400 se considera legado. Para casos sencillos sin valores de por medio, un ERC-20 con lista de admitidos puede bastar, y lo decimos."
          }
        ]
      },
      "ownership": [
        {
          "item": "Clasificación jurídica",
          "owner": "Tú y tus abogados",
          "note": "No damos asesoramiento jurídico."
        },
        {
          "item": "Contratos inteligentes",
          "owner": "Tú",
          "note": "Desplegados desde tus claves, con código y pruebas entregados."
        },
        {
          "item": "Claves de administración",
          "owner": "Tú o tu custodio",
          "note": "Diseñamos la política de firma, no las retenemos."
        },
        {
          "item": "Informe de auditoría",
          "owner": "Tú",
          "note": "Emitido por el auditor independiente a tu nombre."
        },
        {
          "item": "Datos de inversores",
          "owner": "Tú o tu proveedor de verificación",
          "note": "No se publican en la red."
        }
      ],
      "notFit": [
        "Si aún no tienes abogados para la emisión. La clasificación no puede salir solo de un equipo técnico.",
        "Si quieres desplegar sin auditoría externa para ganar tiempo.",
        "Si el token no representa un valor ni necesita restricciones. Un estándar más simple te costará menos."
      ],
      "faq": [
        {
          "q": "¿Por qué ERC-3643 y no un ERC-20 normal?",
          "a": "Porque un ERC-20 normal puede transferirse a cualquier dirección. ERC-3643 comprueba en cada transmisión que el receptor está identificado y admitido, que es lo que exige un valor."
        },
        {
          "q": "¿Quién audita los contratos?",
          "a": "Un auditor independiente que eliges tú, con nuestra recomendación si la quieres. No auditamos nuestro propio código."
        },
        {
          "q": "¿Se puede cambiar el contrato después de emitir?",
          "a": "Solo si se diseñó para ello. Definimos qué partes son actualizables, quién puede hacerlo y con qué quórum, y lo que no debe cambiar se deja fijo."
        },
        {
          "q": "¿Qué pasa si un inversor pierde sus claves?",
          "a": "El agente de la emisión puede reasignar su saldo a una dirección nueva tras verificar su identidad. El procedimiento se define antes de emitir."
        },
        {
          "q": "¿En qué redes funciona?",
          "a": "En redes compatibles con la máquina virtual de Ethereum, públicas, capas 2 o privadas. La elección depende de tus inversores, tu custodio y tu coste por operación."
        }
      ],
      "cta": {
        "title": "¿Tu contrato dice lo mismo que tu documentación?",
        "label": "Revisar las reglas de mi token",
        "micro": "30 minutos. NDA disponible. Sin compromiso."
      }
    },
    "validators": {
      "seo": {
        "title": "Validadores y staking no custodio · Trinto",
        "description": "Operamos tus validadores en tu infraestructura. Las claves de retirada nunca salen de tu custodia y todo queda documentado para traspasarlo."
      },
      "hero": {
        "title": "Validadores operados por nosotros, con las claves en tu poder",
        "lead": "Hacer staking no obliga a entregar los fondos a nadie. Operamos los validadores en tu infraestructura y bajo tus reglas, mientras las claves de retirada se quedan contigo o con tu custodio."
      },
      "audience": [
        "Custodios y bancos con activos en staking",
        "Tesorerías de protocolos y fundaciones",
        "Gestoras y emisores de productos cotizados",
        "Exchanges y fintech"
      ],
      "problem": {
        "title": "Hacer staking sin perder el control de los fondos ni de la operación",
        "points": [
          "Delegar en un tercero suele significar perder visibilidad sobre dónde corren los validadores y quién los toca.",
          "Un error de configuración, como firmar con la misma clave en dos sitios, puede acabar en penalización.",
          "Las redes cambian de versión con frecuencia y un validador desactualizado deja de cumplir su función.",
          "Tu equipo de cumplimiento necesita saber quién controla cada clave, y un diagrama comercial no se lo dice."
        ]
      },
      "deliverables": [
        {
          "title": "Diseño de la operación",
          "text": "Redes, número de validadores, clientes y redundancia, con los riesgos de cada opción explicados por escrito."
        },
        {
          "title": "Esquema de claves",
          "text": "Separación entre claves de firma y de retirada. Las de retirada se generan y se guardan en tu lado, sin pasar por nosotros."
        },
        {
          "title": "Despliegue de validadores",
          "text": "En tu nube o en tus servidores, con protección frente a la doble firma y diversidad de clientes cuando la red lo permite."
        },
        {
          "title": "Monitorización",
          "text": "Participación, rendimiento y estado de cada validador, con alertas hacia nuestra guardia y hacia tu equipo."
        },
        {
          "title": "Informes periódicos",
          "text": "Recompensas, incidencias y cambios aplicados, en un formato útil para tu contabilidad y tu auditoría."
        },
        {
          "title": "Plan de salida",
          "text": "Procedimiento documentado para retirar validadores o traspasar su operación sin depender de nosotros."
        }
      ],
      "diagram": {
        "caption": "Quién firma, quién retira y quién vigila",
        "steps": [
          {
            "label": "Fondos",
            "note": "Siguen en direcciones que controla tu custodia."
          },
          {
            "label": "Claves",
            "note": "Retirada en tu lado. Firma en el entorno del validador."
          },
          {
            "label": "Validadores",
            "note": "Operados por nosotros en tu infraestructura."
          },
          {
            "label": "Red",
            "note": "Proponen y atestiguan bloques según el protocolo."
          },
          {
            "label": "Recompensas",
            "note": "Llegan a la dirección de retirada que tú fijaste."
          }
        ]
      },
      "phases": [
        {
          "name": "Revisión",
          "duration": "1 a 2 semanas",
          "text": "Redes, volumen, custodia actual y requisitos de cumplimiento. Sales con un diseño y sus riesgos."
        },
        {
          "name": "Claves y entorno",
          "duration": "2 a 3 semanas",
          "text": "Ceremonia de claves con tu equipo o tu custodio y preparación de la infraestructura."
        },
        {
          "name": "Activación",
          "duration": "1 a 3 semanas",
          "text": "Alta de validadores por tandas. El plazo real depende de la cola de entrada de cada red."
        },
        {
          "name": "Operación",
          "duration": "Continuo",
          "text": "Actualizaciones, hard forks, guardia e informes. O traspaso completo a tu equipo."
        }
      ],
      "route": {
        "title": "Decisiones técnicas y de cumplimiento, en claro",
        "intro": "El staking tiene riesgos técnicos y un encaje regulatorio que depende de quién lo ofrece y a quién. Los dejamos escritos antes de activar nada.",
        "items": [
          {
            "term": "Claves",
            "text": "Las de retirada nunca salen de ti o de tu custodio. Las de firma viven en el entorno del validador, con acceso restringido y registrado."
          },
          {
            "term": "Penalizaciones",
            "text": "Reducimos el riesgo con protección frente a la doble firma y procedimientos de migración estrictos. No lo eliminamos ni ofrecemos una cobertura propia, y lo decimos en el contrato."
          },
          {
            "term": "Despliegue",
            "text": "En tu nube, en tus servidores o híbrido. La infraestructura está a tu nombre."
          },
          {
            "term": "Encaje regulatorio",
            "text": "Trinto opera tecnología y no presta servicios de staking ni de custodia a terceros. Si ofreces staking a tus clientes, el encaje de ese servicio lo valora tu asesor legal."
          },
          {
            "term": "DORA",
            "text": "Para entidades financieras somos un proveedor TIC bajo DORA, aplicable desde el 17 de enero de 2025. Contrato, registro de incidentes y plan de salida se adaptan a tu marco."
          }
        ]
      },
      "ownership": [
        {
          "item": "Fondos en staking",
          "owner": "Tú o tu custodio",
          "note": "Nunca pasan por nosotros."
        },
        {
          "item": "Claves de retirada",
          "owner": "Tú o tu custodio",
          "note": "No las vemos ni las guardamos."
        },
        {
          "item": "Claves de firma",
          "owner": "Tú",
          "note": "En tu entorno. Las usamos para operar, con acceso registrado."
        },
        {
          "item": "Infraestructura y código",
          "owner": "Tú",
          "note": "En tu cuenta y en tu repositorio."
        },
        {
          "item": "Operación de validadores",
          "owner": "Trinto",
          "note": "Bajo el SLA firmado."
        }
      ],
      "notFit": [
        "Si quieres depositar fondos en un pool y olvidarte de la operación.",
        "Si necesitas que alguien te garantice una rentabilidad o cubra cualquier penalización.",
        "Si no dispones de custodia propia o de un custodio para las claves de retirada."
      ],
      "faq": [
        {
          "q": "¿Qué significa no custodio?",
          "a": "Que en ningún momento tenemos capacidad de mover tus fondos. Las claves de retirada se generan y se guardan en tu lado, las recompensas de consenso van a tu dirección de retirada y las de ejecución, a la dirección de comisiones que tú indiques."
        },
        {
          "q": "¿Qué pasa si un validador es penalizado?",
          "a": "Analizamos la causa, te entregamos un informe y corregimos el procedimiento. La responsabilidad de cada parte queda definida en el contrato, sin promesas de cobertura que no podamos sostener."
        },
        {
          "q": "¿Qué rentabilidad puedo esperar?",
          "a": "La fija el protocolo de cada red y varía con el tiempo. No la prometemos ni la estimamos como reclamo. Sí informamos del rendimiento de tus validadores frente a la media de la red."
        },
        {
          "q": "¿Puedo retirar cuando quiera?",
          "a": "La salida la decides tú: la ejecutamos con tu orden o la lanzas desde tu dirección de retirada. Sigue los plazos del protocolo de cada red, que no dependen de nosotros."
        },
        {
          "q": "¿En qué redes operáis?",
          "a": "En redes de prueba de participación con herramientas maduras. Lo confirmamos en la revisión, y si una red no la conocemos bien te lo decimos."
        }
      ],
      "cta": {
        "title": "¿Quieres hacer staking sin entregar las claves?",
        "label": "Pide el diseño de tu operación de validadores",
        "micro": "NDA disponible. Sin acceso a tus claves de retirada."
      }
    }
  }
};
