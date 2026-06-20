/**
 * Melior services hierarchy – 4 main categories with individual sub-pages.
 */
window.MELIOR_SERVICE_CATEGORIES = {
  'web-development': {
    slug: 'web-development',
    name: 'Web Development',
    landing: true,
    title: 'Web Development Services in the Caribbean | Melior',
    description: 'Websites, web apps, mobile apps, UI/UX design, and custom AI-powered applications for Caribbean businesses.',
    heroTitle: 'Web Development',
    heroIntro: 'From polished websites to powerful web and mobile applications—we build custom digital products that help Caribbean businesses launch, automate, and scale with confidence.',
    pages: [
      { slug: 'uiux-design', name: 'UI/UX Design', icon: 'uiux.png', source: 'software-development.html', sectionId: 'uiux-design' },
      { slug: 'website-development', name: 'Website Development', icon: 'web-dev.png', source: 'software-development.html', sectionId: 'website-development' },
      { slug: 'web-mobile-app-development', name: 'Web & Mobile App Development', icon: 'webapp-dev.png', source: 'software-development.html', sectionId: 'web-mobile-app-development' },
      { slug: 'ai-application-development', name: 'AI Application Development', icon: 'aiapp-dev.png', source: 'artificial-intelligence.html', sectionId: 'ai-app-development' },
      { slug: 'ai-agents-automation', name: 'AI Agents & Automations', icon: 'ai-agents.png', source: 'artificial-intelligence.html', sectionId: 'ai-agents-automation' },
      { slug: 'ai-chatbots', name: 'AI Chatbot Development', icon: 'ai-chatbots.png', source: 'artificial-intelligence.html', sectionId: 'ai-chatbots' }
    ]
  },
  'smart-home-automations': {
    slug: 'smart-home-automations',
    name: 'Smart Home Automations',
    landing: true,
    title: 'Smart Home Automations in Saint Lucia | Melior',
    description: 'Home Assistant smart home and building automation for homes, villas, offices, and commercial properties in the Caribbean.',
    heroTitle: 'Smart Home Automations',
    heroIntro: 'Design, install, and support smart home and smart building systems powered by Home Assistant—for homes, villas, offices, and commercial spaces across the Caribbean.',
    pages: [
      { slug: 'home-assistant-setup', name: 'Home Assistant Setup', icon: 'cpu-1.svg', type: 'hub-section', description: 'Professional Home Assistant installation, configuration, and dashboard setup for your property.' },
      { slug: 'automation-design', name: 'Automation Design & Installation', icon: 'codepen.svg', type: 'hub-section', description: 'Custom automations for lighting, security, climate, access, and property management routines.' },
      { slug: 'devices', name: 'Supported Devices', icon: 'cpu-1.svg', type: 'link', href: 'devices/index.html' },
      { slug: 'automation-builder', name: 'Automation Builder', icon: 'codepen.svg', type: 'link', href: 'automation-builder.html' },
      { slug: 'automation-templates', name: 'Automation Templates', icon: 'mage_notion.svg', type: 'link', href: 'automation-templates.html' },
      { slug: 'packages', name: 'Smart Home Packages', icon: 'mage_notion.svg', type: 'link', href: 'packages.html' }
    ]
  },
  'fleet-management-telematics': {
    slug: 'fleet-management-telematics',
    name: 'Fleet Management & Telematics',
    landing: true,
    title: 'Fleet Management & Telematics | Melior',
    description: 'GPS vehicle tracking, fleet telematics, geofencing, and fleet reporting for Caribbean businesses.',
    heroTitle: 'Fleet Management & Telematics',
    heroIntro: 'Monitor vehicles, improve accountability, reduce misuse, and manage your fleet with real-time GPS tracking, telematics, alerts, and reporting.',
    pages: [
      { slug: 'gps-vehicle-tracking', name: 'GPS Vehicle Tracking', icon: 'activity.svg', type: 'fleet-seo' },
      { slug: 'rental-car-tracking', name: 'Rental Car Tracking', icon: 'shopping-cart-1.svg', type: 'fleet-seo' },
      { slug: 'business-fleet-tracking', name: 'Business Fleet Tracking', icon: 'activity.svg', type: 'fleet-seo' },
      { slug: 'fleet-management-dashboard', name: 'Fleet Management Dashboard', icon: 'activity.svg', type: 'fleet-seo' },
      { slug: 'vehicle-security', name: 'Vehicle Security & Monitoring', icon: 'activity.svg', type: 'fleet-seo' }
    ]
  },
  consultancy: {
    slug: 'consultancy',
    name: 'Consultancy',
    landing: true,
    title: 'Tech & Digital Strategy Consulting | Melior',
    description: 'Digital strategy, research, AI readiness, MVP planning, process audits, and training for Caribbean organisations.',
    heroTitle: 'Consultancy',
    heroIntro: 'From research and strategy to training and AI readiness—we help Caribbean organisations plan smarter technology investments and digital transformation.',
    pages: [
      { slug: 'research', name: 'Research', icon: 'research.png', source: 'consultancy.html', sectionId: 'research' },
      { slug: 'strategy', name: 'Strategy', icon: 'strategy.png', source: 'consultancy.html', sectionId: 'strategy' },
      { slug: 'training', name: 'Training', icon: 'training.png', source: 'consultancy.html', sectionId: 'training' },
      { slug: 'ai-readiness-assessment', name: 'AI Readiness Assessment', icon: 'ai-assess-train.png', source: 'artificial-intelligence.html', sectionId: 'assessment-training-implementation-strategy' }
    ]
  }
};
