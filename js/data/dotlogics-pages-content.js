/**
 * Content for the Dotlogics-style Melior service category pages.
 * Consumed by scripts/build-service-pages.mjs to generate each
 * services/<slug>/index.html from the dotlogics-sample template.
 *
 * Each category provides every slot the template needs:
 *   brand, title, metaDescription,
 *   hero { headline, subcopy, cta },
 *   stat { quote, source, narrative },
 *   howWeHelp { intro, offerings:[{ title, icon, link, bullets }] },
 *   differentiator { tag, headline, body, emphasis, steps:[{num,label}], quote },
 *   challenges:[{ title, metric, solution, impact }],
 *   caseStudies:[{ title, summary, image, tags, href }],
 *   platforms:[{ category, items:[] }],
 *   faq:[{ question, answer }]
 */
window.MELIOR_DOTLOGICS_PAGES = {
  'web-development': {
    slug: 'web-development',
    brand: 'Software Development',
    navName: 'Software Development',
    title: 'Software Development in the Caribbean | Melior',
    metaDescription: 'Custom websites, web and mobile apps, and UI/UX design for Caribbean businesses—built as connected systems that drive measurable growth.',
    hero: {
      headline: 'We Build Software That Drives Growth.',
      subcopy: 'From polished websites to powerful web and mobile applications, we design and build custom software that helps Caribbean businesses launch faster, work smarter, and scale with confidence.',
      cta: 'Build Your Software'
    },
    stat: {
      quote: 'Caribbean businesses that invest in modern digital experiences see up to 3× more qualified leads from their online channels.',
      source: 'Melior client outcomes, 2024–2025',
      narrative: 'Your website and apps are where customers decide whether to trust you. Every day they underperform, you leave revenue and efficiency on the table.'
    },
    howWeHelp: {
      intro: 'We design and build websites, web apps, and mobile apps that build customer trust, highlight your expertise, and create measurable business impact.',
      offerings: [
        { title: 'UI/UX Design', icon: 'uiux.png', link: 'uiux-design.html', bullets: ['User research and journey mapping', 'Wireframes and interactive prototypes', 'Design systems that scale across web and mobile'] },
        { title: 'Website Development', icon: 'web-dev.png', link: 'website-development.html', bullets: ['Marketing and corporate websites', 'SEO-ready structure and performance', 'CMS setup so your team can manage content'] },
        { title: 'Web & Mobile App Development', icon: 'webapp-dev.png', link: 'web-mobile-app-development.html', bullets: ['Custom web applications and dashboards', 'Cross-platform mobile apps', 'API integrations with your existing systems'] }
      ]
    },
    differentiator: {
      tag: 'What Makes Us Different',
      headline: 'Your Website, Your Apps, and Your Data—Built as One Connected System.',
      body: 'Most agencies build you a website and call it done. We connect your digital presence to how you serve customers and how your team works, so every investment compounds instead of sitting in a silo.',
      emphasis: 'We don\u2019t just build websites. We build connected systems that align your brand, your technology, and your customer journey.',
      steps: [
        { num: 'Step 1', label: 'Design & Build', desc: 'We design and build the websites, apps, and interfaces your customers and team actually use.' },
        { num: 'Step 2', label: 'Integrate & Automate', desc: 'We connect your tools with APIs and automation so data flows without manual re-entry.' },
        { num: 'Step 3', label: 'Measure & Improve', desc: 'We track performance and keep refining so your software keeps delivering returns.' }
      ],
      quote: '"Every decision we make is tied to one question: how does this help you grow?"'
    },
    challenges: [
      { title: 'Websites that look good but don\u2019t generate leads or sales.', metric: 'Revenue Leak', solution: 'Conversion-first design tied directly to business goals.', impact: 'Turns your site from a brochure into a measurable growth engine.' },
      { title: 'Disconnected tools that create duplicate data entry.', metric: 'Tool Drag', solution: 'Integrated systems and APIs that automate the busywork.', impact: 'Your team stops re-entering the same data across tools.' },
      { title: 'Customer experiences that feel outdated or hard to navigate.', metric: 'Journey Friction', solution: 'Clear, modern UX mapped end to end.', impact: 'Visitors find what they need and act with confidence.' },
      { title: 'No clear data on what is working and what is not.', metric: 'Data Fog', solution: 'Analytics and dashboards built in from day one.', impact: 'Decisions backed by evidence, not guesswork.' },
      { title: 'Internal apps that slow teams down instead of speeding them up.', metric: 'Productivity Drain', solution: 'Purpose-built apps designed around real workflows.', impact: 'Staff move faster with tools they actually want to use.' },
      { title: 'Slow, fragile sites that break under real traffic.', metric: 'Performance Risk', solution: 'Optimized, scalable builds and clean architecture.', impact: 'Pages load fast and stay reliable as you grow.' },
      { title: 'Brands that lose trust because of a poor mobile experience.', metric: 'Trust Gap', solution: 'Responsive, accessible design that works on every device.', impact: 'Your digital presence feels as credible as your business.' },
      { title: 'Builds that are impossible for your team to maintain.', metric: 'Lock-In', solution: 'CMS setup, documentation, and training included.', impact: 'You stay in control without depending on developers.' }
    ],
    caseStudies: [
      { title: 'Caribbean Business Platform', summary: 'Custom web application that streamlined operations and improved customer engagement for a regional services company.', image: 'web-dev.png', tags: ['Web App', 'B2B'], href: '../../portfolio.html' },
      { title: 'Conversion-Focused Website Rebuild', summary: 'A modern, fast website that turned a static brochure into a steady source of qualified leads.', image: 'uiux.png', tags: ['Web Design', 'UX'], href: '../../portfolio.html' }
    ],
    platforms: [
      { category: 'Design & Frontend', items: ['Figma', 'React', 'Next.js', 'Webflow', 'Tailwind CSS'] },
      { category: 'Backend & APIs', items: ['Node.js', 'Python', 'PostgreSQL', 'REST & GraphQL', 'Firebase'] },
      { category: 'Mobile', items: ['React Native', 'Flutter', 'iOS', 'Android', 'PWA'] },
      { category: 'CMS & Commerce', items: ['Webflow CMS', 'WordPress', 'Shopify', 'Stripe', 'Custom dashboards'] }
    ],
    faq: [
      { question: 'How do we know if we need a new website or app?', answer: 'If your current site is not generating leads, feels misaligned with how your business has evolved, or is difficult for your team to manage, it may be time for a rebuild. We look at performance data and structural limitations before recommending changes—in some cases targeted improvements are enough.' },
      { question: 'How long does a typical project take?', answer: 'Marketing websites typically take 8–12 weeks. Custom web or mobile applications range from 3–6 months depending on scope. Every engagement starts with a clear milestone roadmap so your team has full visibility from day one.' },
      { question: 'Can you integrate with our existing systems?', answer: 'Yes. We connect websites and apps to CRMs, accounting platforms, inventory systems, and other backend tools so information flows automatically and your team spends less time on manual data entry.' },
      { question: 'Do you provide training after launch?', answer: 'Every project includes hands-on training tailored to your build. You will learn how to manage content, update pages, and operate new tools confidently—with documentation and walkthrough videos for long-term reference.' },
      { question: 'How do you approach SEO and AI search visibility?', answer: 'We build SEO-compliant structure from day one—clean URLs, metadata, internal linking, and technical performance. We also structure content for AI-driven search with clear hierarchy and question-driven clarity.' },
      { question: 'What makes Melior different from other agencies?', answer: 'We treat digital products as operational and revenue tools—not just visual projects. Strategy, integrations, performance, and measurable outcomes are built into the foundation from the start.' }
    ]
  },

  'artificial-intelligence': {
    slug: 'artificial-intelligence',
    brand: 'Artificial Intelligence',
    navName: 'Artificial Intelligence',
    title: 'Artificial Intelligence Solutions in the Caribbean | Melior',
    metaDescription: 'Custom AI applications, autonomous agents, and chatbots that automate real work and deliver measurable results for Caribbean businesses.',
    hero: {
      headline: 'Put AI to Work in Your Business.',
      subcopy: 'We design, build, and deploy practical AI—custom applications, autonomous agents, and chatbots—that automate real work and deliver measurable results, without the hype.',
      cta: 'Explore AI for Your Business'
    },
    stat: {
      quote: 'Businesses that apply AI to routine workflows report 20–40% time savings on the tasks they automate.',
      source: 'Industry research & Melior deployments',
      narrative: 'AI is only valuable when it does real work. We focus on practical, secure use cases that pay for themselves—not science projects.'
    },
    howWeHelp: {
      intro: 'From custom AI applications to autonomous agents and chatbots, we build AI that automates real work, answers questions instantly, and integrates securely with your systems.',
      offerings: [
        { title: 'AI Application Development', icon: 'aiapp-dev.png', link: 'ai-application-development.html', bullets: ['Custom AI tools for your workflows', 'Document processing and data extraction', 'Secure, business-ready AI integrations'] },
        { title: 'AI Agents & Automations', icon: 'ai-agents.png', link: 'ai-agents-automation.html', bullets: ['Autonomous agents for repetitive tasks', 'Workflow automation across your tools', 'Human-in-the-loop guardrails'] },
        { title: 'AI Chatbot Development', icon: 'ai-chatbots.png', link: 'ai-chatbots.html', bullets: ['Customer support chatbots', 'Internal knowledge assistants', 'WhatsApp and web channel deployment'] }
      ]
    },
    differentiator: {
      tag: 'What Makes Us Different',
      headline: 'AI That\u2019s Built Around Your Workflows—Not the Other Way Around.',
      body: 'Most AI projects stall because they start with the technology instead of the problem. We start with the work you actually do, then build AI that fits in securely and reliably.',
      emphasis: 'We don\u2019t sell AI hype. We ship AI that does a real job and earns its place.',
      steps: [
        { num: 'Step 1', label: 'Identify the Work', desc: 'We pinpoint the repetitive, high-cost tasks where AI will pay off first.' },
        { num: 'Step 2', label: 'Build & Integrate', desc: 'We build the AI and wire it securely into your existing systems and data.' },
        { num: 'Step 3', label: 'Monitor & Improve', desc: 'We watch results, add guardrails, and refine the model as your needs evolve.' }
      ],
      quote: '"If it doesn\u2019t save time or make money, it doesn\u2019t ship."'
    },
    challenges: [
      { title: 'AI hype with no practical, secure path to value.', metric: 'Hype Gap', solution: 'Focused use cases tied to real workflows and ROI.', impact: 'AI that earns its place instead of sitting unused.' },
      { title: 'Teams drowning in repetitive, manual tasks.', metric: 'Manual Overload', solution: 'Agents and automations that handle the busywork.', impact: 'Staff focus on judgement work, not copy-paste.' },
      { title: 'Customer questions piling up faster than you can answer.', metric: 'Support Backlog', solution: 'AI chatbots across web and WhatsApp with human handoff.', impact: 'Instant answers around the clock, escalated when needed.' },
      { title: 'Documents and data scattered with no easy way to search.', metric: 'Knowledge Sprawl', solution: 'AI assistants that read your documents and surface answers.', impact: 'Find the right information in seconds, not hours.' },
      { title: 'Worry that AI will leak sensitive business data.', metric: 'Data Risk', solution: 'Secure, business-ready integrations with guardrails.', impact: 'Adopt AI with privacy and control built in.' },
      { title: 'Generic AI tools that don\u2019t understand your business.', metric: 'Context Gap', solution: 'Custom AI grounded in your data and processes.', impact: 'Answers and actions that fit how you actually operate.' },
      { title: 'Automations that break the moment a process changes.', metric: 'Brittle Bots', solution: 'Resilient agents with human-in-the-loop oversight.', impact: 'Automation that adapts instead of failing silently.' },
      { title: 'No idea where AI could actually help your business.', metric: 'Blind Spot', solution: 'An AI readiness audit that prioritizes high-impact wins.', impact: 'A clear roadmap from quick wins to bigger bets.' }
    ],
    caseStudies: [
      { title: 'AI-Powered Customer Assistant', summary: 'Intelligent chatbot deployed across web and WhatsApp to handle inquiries and route qualified leads automatically.', image: 'ai-chatbots.png', tags: ['AI', 'Chatbot'], href: '../../portfolio.html' },
      { title: 'Document Processing Automation', summary: 'A custom AI tool that extracts and structures data from documents, cutting manual data entry dramatically.', image: 'aiapp-dev.png', tags: ['AI', 'Automation'], href: '../../portfolio.html' }
    ],
    platforms: [
      { category: 'AI Models', items: ['OpenAI', 'Anthropic', 'Llama', 'Mistral'] },
      { category: 'Frameworks', items: ['LangChain', 'LlamaIndex', 'Vector databases', 'RAG pipelines'] },
      { category: 'Automation', items: ['n8n', 'Zapier', 'Make', 'Custom agents'] },
      { category: 'Channels', items: ['Web', 'WhatsApp', 'Slack', 'Email'] }
    ],
    faq: [
      { question: 'Where should we start with AI?', answer: 'Start with a specific, repetitive task that costs you time or money—support replies, document processing, lead routing. We run a short readiness review, identify the highest-impact opportunities, and build a quick win first so you see value early.' },
      { question: 'Is our business data safe with AI?', answer: 'Yes. We design secure integrations with clear data boundaries, access controls, and guardrails. Sensitive data stays under your control, and we can keep processing private depending on your requirements.' },
      { question: 'Can AI work with our existing systems?', answer: 'Absolutely. We connect AI to your CRM, knowledge base, spreadsheets, and other tools through APIs so it acts on real, current information instead of generic answers.' },
      { question: 'What\u2019s the difference between a chatbot and an AI agent?', answer: 'A chatbot answers questions in a conversation. An AI agent takes action—looking things up, updating records, triggering workflows—often with a human approving key steps. We build both, depending on the job.' },
      { question: 'How long does an AI project take?', answer: 'A focused chatbot or automation can launch in 2–6 weeks. Larger custom AI applications are scoped individually with a clear milestone roadmap and a working prototype early in the process.' },
      { question: 'What happens if the AI makes a mistake?', answer: 'We build with guardrails, confidence thresholds, and human-in-the-loop review for sensitive actions. You stay in control, and we monitor and refine the system continuously after launch.' }
    ]
  },

  consultancy: {
    slug: 'consultancy',
    brand: 'Consultancy',
    navName: 'Consultancy',
    title: 'Tech & Digital Strategy Consulting | Melior',
    metaDescription: 'Digital strategy, research, AI readiness, MVP planning, and training that help Caribbean organisations make confident technology decisions.',
    hero: {
      headline: 'Plan Smarter Technology Investments.',
      subcopy: 'From research and digital strategy to AI readiness assessments and hands-on training, we help Caribbean organisations make confident technology decisions that actually deliver.',
      cta: 'Book a Strategy Session'
    },
    stat: {
      quote: 'Organisations with a clear digital strategy are 2× more likely to achieve their technology ROI within the first year.',
      source: 'Digital transformation research',
      narrative: 'Technology spending without strategy leads to wasted budgets, frustrated teams, and tools that never get adopted. Clarity comes before code.'
    },
    howWeHelp: {
      intro: 'We help you understand where you are, define where you need to go, and build a practical roadmap your team can actually execute.',
      offerings: [
        { title: 'Research', icon: 'research.png', link: 'research.html', bullets: ['Market and user research', 'Competitive and landscape analysis', 'Feasibility studies for new initiatives'] },
        { title: 'Strategy', icon: 'strategy.png', link: 'strategy.html', bullets: ['Digital transformation roadmaps', 'Technology stack recommendations', 'MVP and phased rollout planning'] },
        { title: 'Training', icon: 'training.png', link: 'training.html', bullets: ['Hands-on workshops for your team', 'Tool-specific training sessions', 'Change management support'] },
        { title: 'AI Readiness Assessment', icon: 'ai-assess-train.png', link: 'ai-readiness-assessment.html', bullets: ['Audit of AI opportunities in your workflows', 'Risk and data readiness evaluation', 'Prioritized AI adoption roadmap'] }
      ]
    },
    differentiator: {
      tag: 'What Makes Us Different',
      headline: 'Practical Guidance from People Who Also Build.',
      body: 'We are not slide-deck consultants. We build websites, apps, AI tools, smart homes, and fleet systems, so our advice is grounded in what actually works in the Caribbean.',
      emphasis: 'Strategy without execution is just a document. We bridge both.',
      steps: [
        { num: 'Step 1', label: 'Discover', desc: 'We run research, audits, and interviews to understand your real situation.' },
        { num: 'Step 2', label: 'Define', desc: 'We turn findings into a prioritized roadmap with clear, measurable milestones.' },
        { num: 'Step 3', label: 'Deliver', desc: 'We support execution—training your team or handing off to our build crews.' }
      ],
      quote: '"We don\u2019t hand you a plan and walk away—we help you execute it."'
    },
    challenges: [
      { title: 'Unclear priorities among too many technology options.', metric: 'Decision Paralysis', solution: 'A prioritized roadmap tied to business outcomes.', impact: 'Everyone knows what to do first and why.' },
      { title: 'Previous digital projects that failed to deliver ROI.', metric: 'Sunk Cost', solution: 'Evidence-based strategy with measurable milestones.', impact: 'Investment finally tied to results you can track.' },
      { title: 'Teams resistant to new tools without proper training.', metric: 'Adoption Drag', solution: 'Hands-on training and change management.', impact: 'Tools get used, not abandoned after launch.' },
      { title: 'No internal expertise to evaluate AI or automation vendors.', metric: 'Vendor Risk', solution: 'Independent evaluation and build-vs-buy analysis.', impact: 'Confident choices without the sales pressure.' },
      { title: 'Strategy documents that never translate into action.', metric: 'Shelfware', solution: 'Roadmaps with owners, timelines, and a delivery handoff.', impact: 'Plans that actually get executed.' },
      { title: 'Budget spent on tools that duplicate what you already have.', metric: 'Waste', solution: 'A process and stack audit before you spend.', impact: 'Every dollar goes to capability you don\u2019t already own.' },
      { title: 'Leadership unsure where to start with digital transformation.', metric: 'Starting-Line Stall', solution: 'Discovery and a phased, practical plan.', impact: 'A confident first step with momentum behind it.' },
      { title: 'Data scattered across systems with no unified view.', metric: 'Data Silos', solution: 'A data strategy that connects your systems.', impact: 'One source of truth your team can trust.' }
    ],
    caseStudies: [
      { title: 'Digital Strategy for a Regional Organisation', summary: 'Technology roadmap and phased implementation plan for a Caribbean services organisation modernizing operations.', image: 'strategy.png', tags: ['Strategy', 'Roadmap'], href: '../../portfolio.html' },
      { title: 'AI Readiness Workshop', summary: 'Team training and opportunity assessment that identified three high-impact AI automation targets.', image: 'ai-assess-train.png', tags: ['AI', 'Training'], href: '../../portfolio.html' }
    ],
    platforms: [
      { category: 'Strategy & Planning', items: ['Digital roadmaps', 'MVP scoping', 'Process audits', 'Stakeholder workshops'] },
      { category: 'Research Methods', items: ['User interviews', 'Surveys', 'Competitive analysis', 'Feasibility studies'] },
      { category: 'AI & Innovation', items: ['AI readiness audits', 'Use case prioritization', 'Risk assessment', 'Pilot planning'] },
      { category: 'Training & Enablement', items: ['Team workshops', 'Tool training', 'Documentation', 'Office hours'] }
    ],
    faq: [
      { question: 'How is Melior consultancy different from big consulting firms?', answer: 'We are a small, hands-on team based in Saint Lucia. We do not deliver 200-page reports—we deliver actionable roadmaps and can implement what we recommend through our build teams.' },
      { question: 'What does an AI readiness assessment include?', answer: 'We audit your workflows, data, team skills, and technology stack to identify where AI can deliver real value. You receive a prioritized roadmap with quick wins and longer-term initiatives.' },
      { question: 'Can you help us choose between build vs buy?', answer: 'Yes. Strategy engagements often include vendor evaluation, build-vs-buy analysis, and total cost of ownership comparisons tailored to Caribbean operations.' },
      { question: 'Do you offer training for non-technical teams?', answer: 'Absolutely. We run hands-on workshops for tools, processes, and AI literacy—designed so your team adopts new technology confidently, not reluctantly.' },
      { question: 'How long does a strategy engagement take?', answer: 'Research and strategy projects typically run 4–8 weeks. AI readiness assessments can be completed in 2–3 weeks. Training ranges from half-day workshops to multi-week programs.' },
      { question: 'Can consultancy lead into a build project?', answer: 'Yes—and it often should. Strategy engagements include a clear handoff path to our software, AI, smart home, or fleet teams when you are ready to implement.' }
    ]
  },

  'smart-home-automations': {
    slug: 'smart-home-automations',
    brand: 'Smart Home Automations',
    navName: 'Smart Home Automations',
    title: 'Smart Home Automations (Home Assistant) in Saint Lucia | Melior',
    metaDescription: 'Home Assistant smart home and building automation for homes, villas, offices, and commercial properties across Saint Lucia and the Caribbean.',
    hero: {
      headline: 'Smart Homes That Work for Caribbean Living.',
      subcopy: 'We design, install, and support Home Assistant smart home and building systems for homes, villas, offices, and commercial spaces across Saint Lucia and the Caribbean.',
      cta: 'Plan Your Smart Home'
    },
    stat: {
      quote: 'Smart home automation can reduce energy costs by 10–25% while improving security and guest experience for rental properties.',
      source: 'Industry research & Melior installations',
      narrative: 'Whether you manage a family home or a villa rental portfolio, automation should simplify your life—not add complexity. We build systems anyone can use.'
    },
    howWeHelp: {
      intro: 'From initial setup to custom automations, we help you control lighting, climate, security, and access from one simple dashboard.',
      offerings: [
        { title: 'Home Assistant Setup', icon: 'cpu-1.svg', link: 'home-assistant-setup.html', bullets: ['Professional hub installation and configuration', 'Device integrations and network setup', 'Custom dashboards for every family member or role'] },
        { title: 'Automation Design & Installation', icon: 'codepen.svg', link: 'automation-design.html', bullets: ['Motion-triggered lighting and security routines', 'Climate control based on occupancy and time', 'Leak detection with automatic shutoff and alerts'] },
        { title: 'Villa & Rental Automation', icon: 'ai-agents.png', link: 'villa-rental-automation.html', bullets: ['Guest access codes and checkout routines', 'AC control and energy savings between bookings', 'Property manager notifications for issues'] },
        { title: 'Commercial Building Automation', icon: 'web-dev.png', link: 'commercial-building-automation.html', bullets: ['Office lighting and HVAC schedules', 'Access control for staff and visitors', 'Simple dashboards non-technical staff can use'] }
      ]
    },
    differentiator: {
      tag: 'What Makes Us Different',
      headline: 'Local Installation, Reliable Support, and Systems You Actually Control.',
      body: 'Unlike off-the-shelf kits, we build on open-source Home Assistant, giving you full ownership of your automations with local support when you need it.',
      emphasis: 'Your home should work for you—even when you are away.',
      steps: [
        { num: 'Step 1', label: 'Plan & Design', desc: 'We map your rooms, devices, and routines before any hardware goes in.' },
        { num: 'Step 2', label: 'Install & Configure', desc: 'We install the hub and devices, then build and test every automation.' },
        { num: 'Step 3', label: 'Support & Expand', desc: 'We train you, support the system, and add new automations over time.' }
      ],
      quote: '"We build smart homes you can run yourself—not ones that depend on us forever."'
    },
    challenges: [
      { title: 'Too many apps for different devices with no central control.', metric: 'App Chaos', solution: 'One Home Assistant dashboard for everything.', impact: 'Control the whole property from a single screen.' },
      { title: 'Automations that break when Wi-Fi drops or devices update.', metric: 'Reliability Gap', solution: 'Local-first automations that run without the cloud.', impact: 'Your routines keep working even when internet doesn\u2019t.' },
      { title: 'Villa managers juggling guest access manually.', metric: 'Manual Turnover', solution: 'Automated access codes and checkout routines.', impact: 'Hands-off turnovers between every booking.' },
      { title: 'No alerts when leaks, break-ins, or AC failures happen.', metric: 'Blind Spots', solution: 'Sensors with instant WhatsApp and mobile alerts.', impact: 'Problems caught early, before they become costly.' },
      { title: 'Smart home setups that only the installer understands.', metric: 'Lock-In', solution: 'Simple dashboards and training for every user.', impact: 'Anyone in the household or team can run the system.' },
      { title: 'Devices that fail in Caribbean humidity and heat.', metric: 'Climate Risk', solution: 'Hardware chosen and tested for local conditions.', impact: 'Equipment that keeps working year-round.' },
      { title: 'Energy wasted on lights and AC when nobody is home.', metric: 'Energy Drain', solution: 'Occupancy and schedule-based climate control.', impact: 'Lower bills without thinking about it.' },
      { title: 'Commercial buildings with no visibility into energy or access.', metric: 'Ops Blind Spot', solution: 'Building automation with staff-friendly dashboards.', impact: 'Clear control over access, lighting, and HVAC.' }
    ],
    caseStudies: [
      { title: 'Villa Rental Smart Automation', summary: 'Guest access, checkout routines, and leak alerts for a multi-property rental portfolio in Saint Lucia.', image: 'ai-agents.png', tags: ['Villa', 'Automation'], href: '../../portfolio.html' },
      { title: 'Residential Home Assistant Setup', summary: 'Full smart home with motion lighting, climate control, and security integration for a family residence.', image: 'cpu-1.svg', tags: ['Home', 'Security'], href: '../../portfolio.html' }
    ],
    platforms: [
      { category: 'Smart Home Hub', items: ['Home Assistant', 'MQTT', 'Zigbee2MQTT', 'Node-RED'] },
      { category: 'Smart Lighting', items: ['Philips Hue', 'Aqara', 'Shelly', 'Sonoff', 'LIFX'] },
      { category: 'Smart Switches & Plugs', items: ['Shelly', 'Sonoff', 'Aqara', 'TP-Link', 'Zooz'] },
      { category: 'Smart Locks', items: ['Aqara', 'Yale', 'August', 'Schlage', 'Nuki'] },
      { category: 'Leak & Water Sensors', items: ['Aqara', 'Shelly Flood', 'Zooz', 'Sonoff'] },
      { category: 'Curtain & Blind Motors', items: ['Aqara', 'SwitchBot', 'Zemismart', 'Soma'] },
      { category: 'Climate & HVAC', items: ['Sensibo', 'Tado', 'Aqara TRV', 'Ecobee', 'Shelly'] },
      { category: 'Security & Cameras', items: ['Reolink', 'Frigate', 'UniFi Protect', 'ONVIF', 'Ring'] },
      { category: 'Sensors & Detectors', items: ['Motion', 'Door & window', 'Temperature', 'Smoke', 'Air quality'] },
      { category: 'Protocols', items: ['Zigbee', 'Z-Wave', 'Wi-Fi', 'Matter', 'Thread'] },
      { category: 'Notifications', items: ['WhatsApp alerts', 'Mobile app', 'Email', 'Dashboard panels'] }
    ],
    faq: [
      { question: 'What is Home Assistant and why do you use it?', answer: 'Home Assistant is an open-source smart home platform that runs locally on your property. Unlike cloud-only systems, it gives you full control, works offline, and supports thousands of devices—without monthly subscription fees.' },
      { question: 'Do I need good internet for smart home automation?', answer: 'Most automations run locally on your hub, so they work even when internet is down. Remote access and notifications need internet, but day-to-day control does not depend on the cloud.' },
      { question: 'Can you automate an existing home without rewiring?', answer: 'Yes. Most installations use wireless switches, sensors, and smart plugs that retrofit into existing homes and villas without major electrical work.' },
      { question: 'How long does installation take?', answer: 'A starter home setup takes 1–2 days. Larger villas or commercial properties with multiple zones typically take 3–5 days depending on device count and automation complexity.' },
      { question: 'Do you support villa and rental properties?', answer: 'Yes. We specialize in guest access codes, checkout routines, AC scheduling between bookings, leak alerts, and property manager notifications—built for Airbnb and long-term rental operators.' },
      { question: 'What happens after installation?', answer: 'We provide training, documentation, and optional support packages. You can also use our Automation Builder to plan additions and submit requests for new automations.' }
    ]
  },

  'fleet-management-telematics': {
    slug: 'fleet-management-telematics',
    brand: 'Fleet Management',
    navName: 'Fleet Management',
    title: 'Fleet Management & GPS Tracking (WhatsGPS) | Melior',
    metaDescription: 'Real-time GPS tracking, geofencing, alerts, and fleet reporting for rental operators, delivery businesses, and fleet managers across the Caribbean.',
    hero: {
      headline: 'Know Where Your Vehicles Are—Always.',
      subcopy: 'Real-time GPS tracking, geofencing, alerts, and fleet reporting for rental operators, delivery businesses, and fleet managers across the Caribbean.',
      cta: 'Request a Fleet Demo'
    },
    stat: {
      quote: 'Businesses using GPS fleet tracking report up to 30% reduction in unauthorized vehicle use and fuel waste.',
      source: 'Fleet telematics industry data',
      narrative: 'When you cannot see where your vehicles are, you cannot manage costs, protect assets, or hold drivers accountable. Visibility is the foundation of fleet control.'
    },
    howWeHelp: {
      intro: 'We set up GPS tracking and fleet dashboards tailored to how Caribbean businesses actually operate—rentals, deliveries, field teams, and security.',
      offerings: [
        { title: 'GPS Vehicle Tracking', icon: 'activity.svg', link: 'gps-vehicle-tracking.html', bullets: ['Real-time location on map and mobile', 'Trip history and route playback', 'Speed and idle time monitoring'] },
        { title: 'Rental Car Tracking', icon: 'shopping-cart-1.svg', link: 'rental-car-tracking.html', bullets: ['Track rental fleet across the island', 'Geofence alerts for unauthorized zones', 'Recovery support for stolen vehicles'] },
        { title: 'Business Fleet Tracking', icon: 'activity.svg', link: 'business-fleet-tracking.html', bullets: ['Multi-vehicle dashboard for managers', 'Driver accountability and usage reports', 'Maintenance scheduling reminders'] },
        { title: 'Fleet Management Dashboard', icon: 'activity.svg', link: 'fleet-management-dashboard.html', bullets: ['Centralized view of your entire fleet', 'Custom alerts and notification rules', 'Exportable reports for accounting'] }
      ]
    },
    differentiator: {
      tag: 'What Makes Us Different',
      headline: 'Fleet Visibility, Alerts, and Reporting—Built for Caribbean Operators.',
      body: 'We do not just install GPS hardware. We configure alerts, dashboards, and reports that match how your business runs, whether you manage 5 rental cars or 50 delivery vehicles.',
      emphasis: 'You cannot manage what you cannot see.',
      steps: [
        { num: 'Step 1', label: 'Assess & Plan', desc: 'We map your vehicles, routes, and the alerts that matter most to you.' },
        { num: 'Step 2', label: 'Install & Configure', desc: 'We fit the GPS hardware and set up geofences, alerts, and dashboards.' },
        { num: 'Step 3', label: 'Monitor & Optimize', desc: 'We tune alerts, deliver reports, and scale the system as your fleet grows.' }
      ],
      quote: '"We turn raw GPS data into the few alerts and reports that actually matter."'
    },
    challenges: [
      { title: 'No visibility into where company vehicles are during work hours.', metric: 'Location Blind Spot', solution: 'Real-time GPS tracking on map and mobile.', impact: 'Know where every vehicle is, instantly.' },
      { title: 'Rental cars used outside agreed zones without detection.', metric: 'Zone Abuse', solution: 'Geofences with instant entry and exit alerts.', impact: 'Catch unauthorized use the moment it happens.' },
      { title: 'Fuel costs rising with no data on idle time or detours.', metric: 'Fuel Waste', solution: 'Idle, speed, and trip reporting per vehicle.', impact: 'Pinpoint waste and hold trips accountable.' },
      { title: 'Drivers denying misuse because there is no proof.', metric: 'Accountability Gap', solution: 'Trip history and route playback on demand.', impact: 'Facts replace arguments about vehicle use.' },
      { title: 'Manual logbooks that nobody fills in accurately.', metric: 'Bad Records', solution: 'Automatic trip logs and mileage capture.', impact: 'Accurate records with zero paperwork.' },
      { title: 'Stolen vehicles with no way to track or recover them.', metric: 'Recovery Risk', solution: 'Live tracking and recovery support.', impact: 'A real chance to recover assets fast.' },
      { title: 'Managers spending hours calling drivers to locate them.', metric: 'Coordination Drain', solution: 'One dashboard showing the whole fleet live.', impact: 'Check status and dispatch without a phone call.' },
      { title: 'No consolidated reporting for accounting or insurance.', metric: 'Reporting Gap', solution: 'Exportable reports for every vehicle and period.', impact: 'Clean data ready for accounting and claims.' }
    ],
    caseStudies: [
      { title: 'Rental Fleet GPS Deployment', summary: 'Real-time tracking and geofencing for a Caribbean car rental operator with multi-island coverage.', image: 'activity.svg', tags: ['Rental', 'GPS'], href: '../../portfolio.html' },
      { title: 'Delivery Business Fleet Dashboard', summary: 'Centralized fleet view with route history and driver accountability for a regional delivery company.', image: 'shopping-cart-1.svg', tags: ['Delivery', 'Dashboard'], href: '../../portfolio.html' }
    ],
    platforms: [
      { category: 'Tracking Hardware', items: ['GPS trackers', 'OBD-II devices', 'Hardwired units', 'Battery backup'] },
      { category: 'Fleet Software', items: ['Live map dashboard', 'Geofencing', 'Trip history', 'Alert engine'] },
      { category: 'Reports & Alerts', items: ['Speed alerts', 'Idle time reports', 'Zone entry/exit', 'After-hours movement'] },
      { category: 'Notifications', items: ['SMS', 'Email', 'WhatsApp', 'Mobile app'] }
    ],
    faq: [
      { question: 'How quickly can we get GPS tracking on our vehicles?', answer: 'Most fleets can be fully tracked within 1–2 weeks depending on vehicle count. Hardware installation typically takes 30–60 minutes per vehicle.' },
      { question: 'Does GPS tracking work across all of Saint Lucia?', answer: 'Yes. Our GPS solutions use cellular networks with coverage across the island. Trip history is stored in the cloud so you can review data anytime.' },
      { question: 'Can we set up geofences for rental cars?', answer: 'Absolutely. Define allowed zones and receive instant alerts when a vehicle enters or exits restricted areas—ideal for rental and lease operators.' },
      { question: 'Will drivers know they are being tracked?', answer: 'We recommend transparent policies with your team. Hardware can be visible or discreet depending on your requirements and local regulations.' },
      { question: 'What reports are available?', answer: 'Trip history, speed summaries, idle time, mileage, geofence events, and after-hours movement—exportable for accounting, insurance, or internal review.' },
      { question: 'Do you provide ongoing support?', answer: 'Yes. We offer setup, training, alert configuration, and ongoing support packages so your fleet system stays reliable as your business grows.' }
    ]
  }
};
