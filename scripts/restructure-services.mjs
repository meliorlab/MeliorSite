import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SERVICES = path.join(ROOT, 'services');

const CATEGORIES = {
  'web-development': {
    slug: 'web-development',
    name: 'Web Development',
    title: 'Web Development Services in the Caribbean | Melior',
    description: 'Websites, web apps, mobile apps, UI/UX design, and custom AI-powered applications for Caribbean businesses.',
    heroTitle: 'Web Development',
    heroIntro: 'From polished websites to powerful web and mobile applications—we build custom digital products that help Caribbean businesses launch, automate, and scale with confidence.',
    active: 'web-dev',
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
    title: 'Smart Home Automations in Saint Lucia | Melior',
    description: 'Home Assistant smart home and building automation for homes, villas, offices, and commercial properties in the Caribbean.',
    heroTitle: 'Smart Home Automations',
    heroIntro: 'Design, install, and support smart home and smart building systems powered by Home Assistant—for homes, villas, offices, and commercial spaces across the Caribbean.',
    active: 'smart-home',
    pages: [
      { slug: 'home-assistant-setup', name: 'Home Assistant Setup', icon: 'cpu-1.svg', description: 'Professional Home Assistant installation, hub configuration, integrations, and dashboard setup tailored to your property.' },
      { slug: 'automation-design', name: 'Automation Design & Installation', icon: 'codepen.svg', description: 'Custom automations for lighting, security, climate control, access management, leak detection, and property routines.' },
      { slug: 'villa-rental-automation', name: 'Villa & Rental Automation', icon: 'ai-agents.png', description: 'Guest access, checkout routines, AC control, leak alerts, and property manager notifications for villas and Airbnb properties.' },
      { slug: 'commercial-building-automation', name: 'Commercial Building Automation', icon: 'web-dev.png', description: 'Smart automation for offices, schools, restaurants, and small commercial buildings with staff-friendly dashboards.' }
    ],
    linkedPages: [
      { slug: 'devices/index', name: 'Supported Devices', icon: 'cpu-1.svg', href: 'devices/index.html' },
      { slug: 'automation-builder', name: 'Automation Builder', icon: 'codepen.svg', href: 'automation-builder.html' },
      { slug: 'automation-templates', name: 'Automation Templates', icon: 'mage_notion.svg', href: 'automation-templates.html' },
      { slug: 'packages', name: 'Smart Home Packages', icon: 'mage_notion.svg', href: 'packages.html' }
    ]
  },
  'fleet-management-telematics': {
    slug: 'fleet-management-telematics',
    name: 'Fleet Management & Telematics',
    title: 'Fleet Management & Telematics | Melior',
    description: 'GPS vehicle tracking, fleet telematics, geofencing, and fleet reporting for Caribbean businesses.',
    heroTitle: 'Fleet Management & Telematics',
    heroIntro: 'Monitor vehicles, improve accountability, reduce misuse, and manage your fleet with real-time GPS tracking, telematics, alerts, and reporting.',
    active: 'fleet',
    pages: [
      { slug: 'gps-vehicle-tracking', name: 'GPS Vehicle Tracking', icon: 'activity.svg', type: 'fleet' },
      { slug: 'rental-car-tracking', name: 'Rental Car Tracking', icon: 'shopping-cart-1.svg', type: 'fleet' },
      { slug: 'business-fleet-tracking', name: 'Business Fleet Tracking', icon: 'activity.svg', type: 'fleet' },
      { slug: 'fleet-management-dashboard', name: 'Fleet Management Dashboard', icon: 'activity.svg', type: 'fleet' },
      { slug: 'vehicle-security', name: 'Vehicle Security & Monitoring', icon: 'activity.svg', type: 'fleet' }
    ]
  },
  consultancy: {
    slug: 'consultancy',
    name: 'Consultancy',
    title: 'Tech & Digital Strategy Consulting | Melior',
    description: 'Digital strategy, research, AI readiness, MVP planning, process audits, and training for Caribbean organisations.',
    heroTitle: 'Consultancy',
    heroIntro: 'From research and strategy to training and AI readiness—we help Caribbean organisations plan smarter technology investments and digital transformation.',
    active: 'consultancy',
    pages: [
      { slug: 'research', name: 'Research', icon: 'research.png', source: 'consultancy.html', sectionId: 'research' },
      { slug: 'strategy', name: 'Strategy', icon: 'strategy.png', source: 'consultancy.html', sectionId: 'strategy' },
      { slug: 'training', name: 'Training', icon: 'training.png', source: 'consultancy.html', sectionId: 'training' },
      { slug: 'ai-readiness-assessment', name: 'AI Readiness Assessment', icon: 'ai-assess-train.png', source: 'artificial-intelligence.html', sectionId: 'assessment-training-implementation-strategy' }
    ]
  }
};

const prefix = (depth) => (depth ? '../'.repeat(depth) : '');

function loadLandingContent() {
  const src = fs.readFileSync(path.join(ROOT, 'js/data/service-landing-content.js'), 'utf8');
  const fn = new Function(src.replace('window.MELIOR_SERVICE_LANDING = ', 'return '));
  return fn();
}

function escHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function hubLandingHtml(cat, depth) {
  const pre = prefix(depth);
  const landing = loadLandingContent()[cat.slug];
  if (!landing) return hubCards(cat, depth);

  const offerings = landing.howWeHelp.offerings;
  const tabBtns = offerings.map((o, i) =>
    `<button type="button" class="melior-svc-tab-btn${i === 0 ? ' is-active' : ''}" data-tab="${i}"><img src="${pre}images/${o.icon}" alt="" loading="lazy"><span>${escHtml(o.title)}</span></button>`
  ).join('');

  const tabPanels = offerings.map((o, i) =>
    `<div class="melior-svc-tab-panel${i === 0 ? ' is-active' : ''}" data-tab="${i}"><h4>${escHtml(o.title)}</h4><ul>${o.bullets.map(b => `<li>${escHtml(b)}</li>`).join('')}</ul><a href="${o.link}" class="buttom-custom-wrap melior-svc-tab-cta w-inline-block"><div class="button-left"><div class="body bold">Learn More</div></div><div class="button-separator"></div><div class="button-right"><img src="${pre}images/send.svg" loading="lazy" alt=""></div></a></div>`
  ).join('');

  const steps = landing.differentiator.steps.map(s =>
    `<div class="melior-svc-process-step"><div class="step-label">${escHtml(s.num)}</div><h5>${escHtml(s.label)}</h5><p>${escHtml(s.desc)}</p></div>`
  ).join('');

  const challenges = landing.challenges.map(c =>
    `<div class="melior-svc-challenge-card">${escHtml(c)}</div>`
  ).join('');

  const cases = landing.caseStudies.map(cs =>
    `<a href="${cs.href}" class="melior-svc-case-card"><div class="melior-svc-case-thumb"><img src="${pre}images/${cs.image}" alt="" loading="lazy"></div><div class="melior-svc-case-body"><h4>${escHtml(cs.title)}</h4><p>${escHtml(cs.summary)}</p></div></a>`
  ).join('');

  const platforms = landing.platforms.map(pg =>
    `<div class="melior-svc-platform-group"><h5>${escHtml(pg.category)}</h5><div class="melior-svc-platform-pills">${pg.items.map(it => `<span class="melior-svc-platform-pill">${escHtml(it)}</span>`).join('')}</div></div>`
  ).join('');

  const resources = landing.resources.map(r =>
    `<a href="${r.href}" class="melior-svc-resource-card"><h4>${escHtml(r.title)}</h4><p>${escHtml(r.summary)}</p></a>`
  ).join('');

  const faq = landing.faq.map((f, i) =>
    `<div class="melior-svc-faq-item${i === 0 ? ' is-open' : ''}"><button type="button" class="melior-svc-faq-q"><span>${escHtml(f.question)}</span><span class="melior-svc-faq-icon">+</span></button><div class="melior-svc-faq-a">${escHtml(f.answer)}</div></div>`
  ).join('');

  return `${heroSection(pre, landing.heroHeadline, landing.heroSubcopy, landing.ctaLabel, '#contact-section')}
<div id="melior-service-landing" class="melior-svc-landing" data-service-category="${cat.slug}">
  <div class="melior-svc-nav-wrap"><div class="container w-container"><nav class="melior-svc-nav" aria-label="Page sections">
    <a href="#how-we-help" class="is-active">How We Help</a>
    <a href="#challenges">Key Challenges</a>
    <a href="#case-studies">Case Studies</a>
    <a href="#platforms">Tools &amp; Platforms</a>
    <a href="#resources">Resources</a>
    <a href="#faq">FAQ</a>
  </nav></div></div>
  <section class="section gr2" id="overview"><div class="container w-container">${breadcrumb(pre, cat)}<div class="melior-svc-stat"><blockquote>${escHtml(landing.stat.quote)}</blockquote><cite>— ${escHtml(landing.stat.source)}</cite><p class="melior-svc-stat-narrative">${escHtml(landing.stat.narrative)}</p></div></div></section>
  <section class="section gr3" id="how-we-help"><div class="container w-container"><div class="melior-svc-section-tag">How We Help</div><h3 class="melior-svc-section-headline">Solutions That Match Your Needs</h3><p class="melior-svc-section-intro">${escHtml(landing.howWeHelp.intro)}</p><div class="melior-svc-tabs"><div class="melior-svc-tab-list">${tabBtns}</div><div class="melior-svc-tab-panels">${tabPanels}</div></div></div></section>
  <section class="section gr2" id="differentiator"><div class="container w-container"><div class="melior-svc-section-tag">${escHtml(landing.differentiator.tag)}</div><div class="melior-svc-diff-grid"><div><h3 class="melior-svc-section-headline">${escHtml(landing.differentiator.headline)}</h3><p class="melior-svc-section-intro">${escHtml(landing.differentiator.body)}</p><blockquote class="melior-svc-quote">${escHtml(landing.differentiator.quote)}</blockquote></div><div class="melior-svc-process">${steps}</div></div></div></section>
  <section class="section gr4" id="challenges"><div class="container w-container"><div class="melior-svc-section-tag">Key Challenges</div><h3 class="melior-svc-section-headline">The Problems We Help You Solve</h3><p class="melior-svc-section-intro">Sound familiar? These are the challenges Caribbean businesses bring to us—and the ones we make disappear.</p><div class="melior-svc-challenges">${challenges}</div></div></section>
  <section class="section gr2" id="case-studies"><div class="container w-container"><div class="melior-svc-section-tag">What Progress Looks Like</div><h3 class="melior-svc-section-headline">Real Outcomes for Real Businesses</h3><p class="melior-svc-section-intro">Every project starts with a clear goal. Here is what it looks like when technology is built with growth in mind.</p><div class="melior-svc-cases">${cases}</div><div class="melior-svc-cases-footer"><a href="${pre}portfolio.html" class="buttom-custom-wrap white w-inline-block"><div class="button-left"><div class="body bold black">View All Case Studies</div></div><div class="button-separator"></div><div class="button-right"><img src="${pre}images/send.svg" loading="lazy" alt=""></div></a></div></div></section>
  <section class="section gr3" id="expert"><div class="container w-container"><div class="melior-svc-expert"><div><div class="melior-svc-section-tag">Why Melior</div><h3 class="melior-svc-section-headline">${escHtml(landing.expert.headline)}</h3><p class="melior-svc-section-intro">${escHtml(landing.expert.body)}</p><a href="#contact-section" class="buttom-custom-wrap w-inline-block"><div class="button-left"><div class="body bold">Speak with Our Team</div></div><div class="button-separator"></div><div class="button-right"><img src="${pre}images/send.svg" loading="lazy" alt=""></div></a></div><div class="melior-svc-expert-visual"><img src="${pre}images/Melior_2.svg" alt="Melior" loading="lazy"></div></div></div></section>
  <section class="section gr2" id="platforms"><div class="container w-container"><div class="melior-svc-section-tag">Tools &amp; Platforms</div><h3 class="melior-svc-section-headline">Technologies We Work With</h3><p class="melior-svc-section-intro">We choose proven tools that fit your budget, team, and long-term needs—not whatever is trending this week.</p><div class="melior-svc-platforms">${platforms}</div></div></section>
  <section class="section gr4" id="resources"><div class="container w-container"><div class="melior-svc-section-tag">Resources</div><h3 class="melior-svc-section-headline">Learn More</h3><div class="melior-svc-resources">${resources}</div></div></section>
  <section class="section gr3" id="faq"><div class="container w-container"><div class="melior-svc-section-tag">FAQ</div><h3 class="melior-svc-section-headline">Frequently Asked Questions</h3><p class="melior-svc-section-intro">Clear answers about how we work, what to expect, and how our services fit your business.</p><div class="melior-svc-faq">${faq}</div></div></section>
  <section class="section gr2"><div class="container w-container"><div class="melior-svc-pre-cta"><h3>Let&#x27;s Create Real Digital Impact</h3><p>Ready to get started? Tell us about your project and we will follow up within 24 hours.</p><a href="#contact-section" class="buttom-custom-wrap w-inline-block"><div class="button-left"><div class="body bold">Start the Conversation</div></div><div class="button-separator"></div><div class="button-right"><img src="${pre}images/send.svg" loading="lazy" alt=""></div></a></div></div></section>
</div>`;
}

function extractSection(html, sectionId) {
  const re = new RegExp(`<div id="${sectionId}">([\\s\\S]*?)</div>\\s*(?=<div id=|<div class="pre-footer|<section class="section gr3"|</div>\\s*<div class="pre-footer)`, 'i');
  const m = html.match(re);
  if (!m) return null;
  let content = m[1];
  content = content.replace(/src="\.\.\/images\//g, 'src="IMAGES_PREFIX');
  return content;
}

function fixPaths(content, depth) {
  const pre = prefix(depth);
  return content.replace(/IMAGES_PREFIX/g, `${pre}images/`);
}

function navHtml(depth, active = '') {
  const pre = prefix(depth);
  const sp = pre + 'services/';
  const acNav = (page) => active === page ? ' aria-current="page" class="individual-nav-link w-inline-block w--current"' : ' class="individual-nav-link w-inline-block"';
  const acNavLink = (page) => active === page ? ' aria-current="page" class="nav-link w--current"' : ' class="nav-link"';

  const col = (cat) => {
    const base = `${sp}${cat.slug}/`;
    let links = cat.pages.slice(0, 4).map(p => {
      const href = p.href || `${p.slug}.html`;
      return `<a href="${base}${href}" class="individual-link-nav w-inline-block"><img src="${pre}images/${p.icon}" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>${p.name}</div></div></a>`;
    }).join('');
    if (cat.linkedPages) {
      links += cat.linkedPages.slice(0, 2).map(p =>
        `<a href="${base}${p.href}" class="individual-link-nav w-inline-block"><img src="${pre}images/${p.icon}" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>${p.name}</div></div></a>`
      ).join('');
    }
    return `<div class="service-heading"><a href="${base}index.html" class="nav-link-heading">${cat.name}</a></div>${links}`;
  };

  const cats = Object.values(CATEGORIES);
  const mega = cats.map(col).join('');

  return `    <div class="nav-bar-section">
      <div class="w-layout-blockcontainer container relative hasbgcolour w-container">
        <div class="nnavbarwrap">
          <a href="${pre}index.html" class="nlogowrap w-inline-block"><img src="${pre}images/Melior_2.svg" loading="lazy" alt="Melior"></a>
          <div class="nlinkswrap">
            <a href="${pre}about.html"${acNav('about')}><div>About</div><div class="div-block-3"></div></a>
            <div data-w-id="5e4be822-818a-5fab-51f2-e1634c89abe3" class="individual-nav-link"><div class="div-block-2"><div>Services</div><img src="${pre}images/chevron-down.svg" loading="lazy" alt="" class="image-3"></div><div class="div-block-3"></div></div>
            <a href="${pre}portfolio.html"${acNav('portfolio')}><div>Portfolio</div><div class="div-block-3"></div></a>
            <a href="${pre}blog.html"${acNav('blog')}><div>Blog</div><div class="div-block-3"></div></a>
            <a href="#contact-section" class="individual-nav-link w-inline-block"><div>Contact</div><div class="div-block-3"></div></a>
          </div>
          <div class="nctawrap">
            <a href="https://calendar.app.google/mjyPcT8CxX9z1rri7" target="_blank" class="buttom-custom-wrap w-inline-block">
              <div class="button-left small"><div class="body bold">Schedule A Call</div></div>
              <div class="button-separator"></div>
              <div class="button-right small"><img src="${pre}images/send.svg" loading="lazy" alt=""></div>
            </a>
          </div>
        </div>
        <div class="absolute"><div class="cta-wrap nav"><div class="innergrid melior-nav-expanded melior-nav-four-col">${mega}</div></div></div>
        <div class="nav-container">
          <div class="nav-mid-wrap">
            <a href="${pre}index.html" class="w-inline-block"><img src="${pre}images/Melior_2.svg" loading="lazy" alt="" class="logo"></a>
            <div class="hamburger-wrap"><div data-w-id="6342fc0f-03d4-6820-e06e-82e901091c29" data-is-ix2-target="1" class="lottie-animation" data-animation-type="lottie" data-src="${pre}documents/8161-hamburger-menu-animation.json" data-loop="0" data-direction="1" data-autoplay="0" data-renderer="svg" data-default-duration="1.5" data-duration="0" data-loading="eager"></div></div>
          </div>
          <div class="nav-menu-bg">
            <div class="nav-links-wrap">
              <a href="${pre}index.html"${acNavLink('home')}>Home</a>
              <a href="${pre}about.html"${acNavLink('about')}>About</a>
              <div class="nav-link">Services</div>
              ${cats.map(c => `<a href="${sp}${c.slug}/index.html" class="nav-link">${c.name}</a>`).join('\n              ')}
              <a href="${pre}portfolio.html"${acNavLink('portfolio')}>Portfolio</a>
              <a href="${pre}blog.html"${acNavLink('blog')}>Blog</a>
              <a href="#contact-section" class="nav-link">Contact</a>
            </div>
            <div class="nav-bottom-links">
              <a href="mailto:hello@meliorlab.tech" class="email-link nav">hello@meliorlab.tech</a>
              <a href="tel:17587190323" class="footer-link black">+1 758 719 0323</a>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

function headHtml(depth, title, description, extraCss = '') {
  const pre = prefix(depth);
  return `  <meta charset="utf-8">
  <title>${title}</title>
  <meta content="${description}" name="description">
  <meta content="${title}" property="og:title">
  <meta content="${description}" property="og:description">
  <meta content="${title}" name="twitter:title">
  <meta content="${description}" name="twitter:description">
  <meta property="og:type" content="website">
  <meta content="summary_large_image" name="twitter:card">
  <meta content="width=device-width, initial-scale=1" name="viewport">
  <link href="${pre}css/normalize.css" rel="stylesheet" type="text/css">
  <link href="${pre}css/webflow.css" rel="stylesheet" type="text/css">
  <link href="${pre}css/melior-revamped.webflow.css" rel="stylesheet" type="text/css">
  <link href="${pre}css/melior-pages.css" rel="stylesheet" type="text/css">${extraCss}
  <script type="text/javascript">!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);</script>
  <link href="${pre}images/favicon.png" rel="shortcut icon" type="image/x-icon">
  <style>#home-hero-glow{position:absolute;transform:translate(-50%,-50%);pointer-events:none;}.innergrid.melior-nav-four-col{grid-template-columns:repeat(4,1fr);}@media(max-width:991px){.innergrid.melior-nav-four-col{grid-template-columns:repeat(2,1fr);}}</style>`;
}

function contactFooter(depth) {
  const pre = prefix(depth);
  const sp = pre + 'services/';
  const footerCats = Object.values(CATEGORIES).map(c =>
    `<a href="${sp}${c.slug}/index.html" class="footer-link">${c.name}</a>`
  ).join('\n                ');
  return `      <div class="pre-footer-cta"><div class="section"><div class="container w-container"><div id="contact-section" class="cta-wrap">
        <div class="contact-left">
          <div class="contact-option-wrap"><div class="contact-icon"><img src="${pre}images/mail-2.svg" loading="lazy" alt="" class="contact-sub-icon"></div><div class="contact-option-text"><div class="body bold">Send us an email</div><a href="mailto:hello@meliorlab.tech" class="email-link">hello@meliorlab.tech</a></div></div>
          <div class="contact-option-wrap"><div class="contact-icon"><img src="${pre}images/phone-call.svg" loading="lazy" alt="" class="contact-sub-icon"></div><div class="contact-option-text"><div class="body bold">Call us directly</div><a href="tel:17587339797" class="email-link">+1 (758) 733 9797</a></div></div>
          <div class="contact-option-wrap"><div class="contact-icon"><img src="${pre}images/calendar-2.svg" loading="lazy" alt="" class="contact-sub-icon"></div><div class="contact-option-text"><div class="body bold">Schedule a call</div><a href="https://calendar.app.google/mjyPcT8CxX9z1rri7" target="_blank" class="email-link">Schedule online</a></div></div>
        </div>
        <div class="contact-right"><div class="contact-heading-wrap"><h4 class="form-h4">Let&#x27;s Talk</h4><div class="body medium">Tell us about your project and we will follow up within 24 hours.</div></div>
          <div class="form-block w-form"><form class="form" method="get"><input class="form-input w-input" name="Full-Name" placeholder="Full Name" type="text" required><input class="form-input w-input" name="Email-Address" placeholder="Email Address" type="email" required><textarea placeholder="Tell us about your inquiry" name="field" class="form-input variable w-input"></textarea><input type="submit" class="form-submit-button w-button" value="Submit"></form></div>
        </div>
      </div></div></div></div>
    <div class="footer-wrap"><div class="section"><div class="container w-container"><div class="footer-wrap-bottom">
      <div class="left-foot-wrap"><div class="top-link-wrap">
        <a href="${pre}index.html" class="footer-link">Home</a>
        <a href="${pre}about.html" class="footer-link">About</a>
        ${footerCats}
        <a href="${pre}portfolio.html" class="footer-link">Portfolio</a>
        <a href="${pre}blog.html" class="footer-link">Blog</a>
      </div></div>
      <div class="footer-links"><a href="mailto:hello@meliorlab.tech" class="blue">hello@meliorlab.tech</a><div class="footer-location">44 Orchard Park, Rodney Heights, St Lucia</div></div>
    </div></div></div></div>`;
}

function scriptsHtml(depth, extra = '') {
  const pre = prefix(depth);
  return `  <script src="https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js?site=6393ec83fcb10405c3eaf8c7" type="text/javascript" crossorigin="anonymous"></script>
  <script src="${pre}js/webflow.js" type="text/javascript"></script>
${extra}  <script>document.addEventListener('mousemove',function(e){var c=document.getElementById('home-hero-glow');if(!c)return;var cx=Math.max(0,Math.min(e.pageX-c.offsetWidth/2,innerWidth-c.offsetWidth));var cy=Math.max(0,Math.min(e.pageY-c.offsetHeight/2,innerHeight-c.offsetHeight));c.style.left=cx+'px';c.style.top=cy+'px';});</script>`;
}

function heroSection(pre, h1, intro, ctaText, ctaHref) {
  const cta = ctaText ? `<div class="melior-hero-dual-cta"><a href="${ctaHref || '#contact-section'}" class="buttom-custom-wrap w-inline-block"><div class="button-left"><div class="body bold">${ctaText}</div></div><div class="button-separator"></div><div class="button-right"><img src="${pre}images/send.svg" loading="lazy" alt=""></div></a></div>` : '';
  return `      <div class="section_hero"><div class="hero-bg"><div class="hero-contents"><div class="w-layout-blockcontainer container w-container"><div class="hero-heading"><h1><strong>${h1}</strong></h1><div>${intro}</div>${cta}</div></div></div></div><div id="home-hero-glow" class="hero-glow"></div></div>`;
}

function breadcrumb(pre, cat, pageName) {
  return `<div class="melior-breadcrumb body small"><a href="${pre}index.html">Home</a> · <a href="index.html">${cat.name}</a>${pageName ? ` · ${pageName}` : ''}</div>`;
}

function hubCards(cat, depth) {
  const pre = prefix(depth);
  let cards = cat.pages.map(p => {
    const href = p.href || `${p.slug}.html`;
    const desc = p.description || `Learn more about ${p.name} from Melior.`;
    return `<a href="${href}" class="melior-service-card-link"><div class="melior-framework-card"><h4>${p.name}</h4><div class="body">${desc}</div></div></a>`;
  }).join('');
  if (cat.linkedPages) {
    cards += cat.linkedPages.map(p =>
      `<a href="${p.href}" class="melior-service-card-link"><div class="melior-framework-card"><h4>${p.name}</h4><div class="body">Explore ${p.name.toLowerCase()} options and resources.</div></div></a>`
    ).join('');
  }
  return `<section class="section gr2"><div class="container w-container">${breadcrumb(pre, cat)}<h3 class="text-align-center" style="margin-top:16px">Our ${cat.name} Services</h3><div class="melior-service-cards-grid">${cards}</div></div></section>`;
}

function writePage(filePath, depth, head, nav, content, contact, scripts) {
  const html = `<!DOCTYPE html>
<html data-wf-page="6393ec83fcb10453aceaf8c8" data-wf-site="6393ec83fcb10405c3eaf8c7" lang="en">
<head>\n${head}\n</head>
<body><div class="page-wrapper">\n${nav}\n<div class="main-wrapper">\n${content}\n${contact}\n</div>\n${scripts}\n</body></html>`;
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, html, 'utf8');
  console.log('Created', path.relative(ROOT, filePath));
}

function redirectPage(oldPath, newPath, depth) {
  const pre = prefix(depth);
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${newPath}"><link rel="canonical" href="${newPath}"><title>Redirecting…</title><script>location.replace("${newPath}");</script></head><body><p>Redirecting to <a href="${newPath}">${newPath}</a></p></body></html>`;
  fs.mkdirSync(path.dirname(oldPath), { recursive: true });
  fs.writeFileSync(oldPath, html, 'utf8');
  console.log('Redirect', path.relative(ROOT, oldPath), '->', newPath);
}

// Load legacy source files
const legacy = {};
['software-development.html', 'artificial-intelligence.html', 'consultancy.html'].forEach(f => {
  legacy[f] = fs.readFileSync(path.join(SERVICES, f), 'utf8');
});

// Generate category hubs and sub-pages
for (const cat of Object.values(CATEGORIES)) {
  const catDir = path.join(SERVICES, cat.slug);
  const depth = 2;
  const pre = prefix(depth);

  // Hub page (Dotlogics-style landing)
  const hubContent = hubLandingHtml(cat, depth);
  const landingCss = `\n  <link href="${pre}css/service-landing.css" rel="stylesheet" type="text/css">`;
  const landingJs = `  <script src="${pre}js/service-landing.js" type="text/javascript"></script>\n`;
  writePage(path.join(catDir, 'index.html'), depth,
    headHtml(depth, cat.title, cat.description, landingCss),
    navHtml(depth, cat.active),
    hubContent,
    contactFooter(depth),
    scriptsHtml(depth, landingJs)
  );

  // Individual pages
  for (const page of cat.pages) {
    if (page.type === 'fleet') continue; // handled by fleet data
    if (page.source && page.sectionId) {
      const section = extractSection(legacy[page.source], page.sectionId);
      const body = section ? fixPaths(section, depth) : `<section class="section gr2"><div class="container w-container"><div class="body">${page.description || page.name}</div></div></section>`;
      const content = heroSection(pre, page.name, page.description || `${page.name} services from Melior for Caribbean businesses.`) +
        `<div style="padding-top:16px">${breadcrumb(pre, cat, page.name)}</div>${body}` +
        `<section class="section gr3"><div class="container w-container"><div class="melior-internal-links"><a href="index.html">All ${cat.name} Services</a></div></div></section>`;
      writePage(path.join(catDir, `${page.slug}.html`), depth,
        headHtml(depth, `${page.name} | ${cat.name} – Melior`, `${page.name} services from Melior.`),
        navHtml(depth, cat.active),
        content, contactFooter(depth), scriptsHtml(depth)
      );
    } else if (page.description) {
      // Smart home hub-section pages
      const content = heroSection(pre, page.name, page.description, 'Request a Quote', '#contact-section') +
        `<section class="section gr2"><div class="container w-container">${breadcrumb(pre, cat, page.name)}<div class="melior-section-intro body">${page.description}</div><div class="melior-hero-dual-cta" style="margin-top:24px"><a href="automation-builder.html" class="buttom-custom-wrap w-inline-block"><div class="button-left"><div class="body bold">Build Your Automation Plan</div></div></a><a href="index.html" class="buttom-custom-wrap white w-inline-block"><div class="button-left"><div class="body bold black">Back to ${cat.name}</div></div></a></div></div></section>`;
      writePage(path.join(catDir, `${page.slug}.html`), depth,
        headHtml(depth, `${page.name} | ${cat.name} – Melior`, page.description),
        navHtml(depth, cat.active),
        content, contactFooter(depth), scriptsHtml(depth)
      );
    }
  }
}

// Copy smart-home tool pages into services/smart-home-automations/
const shSrc = path.join(ROOT, 'smart-home-automation');
const shDest = path.join(SERVICES, 'smart-home-automations');
const shFiles = ['automation-templates.html', 'packages.html'];
shFiles.forEach(f => {
  if (fs.existsSync(path.join(shSrc, f))) {
    let html = fs.readFileSync(path.join(shSrc, f), 'utf8');
    html = html.replace(/\.\.\/css\//g, '../../css/').replace(/\.\.\/js\//g, '../../js/').replace(/\.\.\/images\//g, '../../images/').replace(/\.\.\/documents\//g, '../../documents/').replace(/\.\.\/index\.html/g, '../../index.html').replace(/\.\.\/about\.html/g, '../../about.html').replace(/\.\.\/services\//g, '../').replace(/\.\.\/smart-home-automation\//g, '').replace(/\.\.\/fleet-management\//g, '../fleet-management-telematics/');
    fs.writeFileSync(path.join(shDest, f), html, 'utf8');
    console.log('Copied', f, 'to smart-home-automations/');
  }
});

// Copy devices folder
const devSrc = path.join(shSrc, 'devices');
const devDest = path.join(shDest, 'devices');
if (fs.existsSync(devSrc)) {
  fs.mkdirSync(devDest, { recursive: true });
  fs.readdirSync(devSrc).forEach(f => {
    let html = fs.readFileSync(path.join(devSrc, f), 'utf8');
    html = html.replace(/\.\.\/\.\.\/css\//g, '../../../css/').replace(/\.\.\/\.\.\/js\//g, '../../../js/').replace(/\.\.\/\.\.\/images\//g, '../../../images/').replace(/\.\.\/\.\.\/index\.html/g, '../../../index.html').replace(/\.\.\/automation-builder/g, '../automation-builder').replace(/\.\.\/services\/home-automation/g, '../index').replace(/\.\.\/\.\.\/services\//g, '../../');
    fs.writeFileSync(path.join(devDest, f), html, 'utf8');
    console.log('Copied devices/', f);
  });
}

// Generate fleet pages under fleet-management-telematics
const fleetData = fs.readFileSync(path.join(ROOT, 'js/data/fleet-pages.js'), 'utf8');
const FLEET_SLUGS = ['gps-vehicle-tracking', 'rental-car-tracking', 'business-fleet-tracking', 'fleet-management-dashboard', 'vehicle-security'];
const cat = CATEGORIES['fleet-management-telematics'];
const depth = 2;
const pre = prefix(depth);

FLEET_SLUGS.forEach(slug => {
  const extra = `  <script src="${pre}js/data/fleet-pages.js"></script><script>document.addEventListener("DOMContentLoaded",function(){var d=window.MELIOR_FLEET_PAGES&&window.MELIOR_FLEET_PAGES["${slug}"];if(!d)return;var r=document.getElementById("fleet-content");function l(i){return '<ul class="melior-list-check">'+i.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul>';}r.innerHTML='<section class="section gr2"><div class="container w-container"><div class="body">'+d.intro+'</div></div></section><section class="section gr3"><div class="container w-container"><h3 class="text-align-center">Who It Is For</h3>'+l(d.audience)+'</div></section><section class="section gr2"><div class="container w-container"><h3 class="text-align-center">Key Benefits</h3>'+l(d.benefits)+'</div></section><section class="section gr4"><div class="container w-container"><h3 class="text-align-center">Features</h3>'+l(d.features)+'</div></section>';});</script>`;
  const page = cat.pages.find(p => p.slug === slug);
  const content = heroSection(pre, page.name, 'Fleet telematics and GPS tracking for Caribbean businesses.') + `<div id="fleet-content"></div><section class="section gr3"><div class="container w-container"><div class="melior-internal-links"><a href="index.html">All Fleet Services</a></div><div class="melior-hero-dual-cta" style="margin-top:24px"><a href="#contact-section" class="buttom-custom-wrap w-inline-block"><div class="button-left"><div class="body bold">Request a Fleet Consultation</div></div></a></div></div></section>`;
  writePage(path.join(SERVICES, cat.slug, `${slug}.html`), depth, headHtml(depth, `${page.name} | Melior`, `${page.name} for Caribbean businesses.`), navHtml(depth, cat.active), content, contactFooter(depth), scriptsHtml(depth, extra));
});

// Redirects for old URLs
const redirects = [
  ['services/software-development.html', 'services/web-development/index.html', 1],
  ['services/artificial-intelligence.html', 'services/web-development/index.html', 1],
  ['services/home-automation.html', 'services/smart-home-automations/index.html', 1],
  ['services/fleet-management.html', 'services/fleet-management-telematics/index.html', 1],
  ['services/consultancy.html', 'services/consultancy/index.html', 1],
  ['smart-home-automation/index.html', 'services/smart-home-automations/index.html', 1],
  ['fleet-management/index.html', 'services/fleet-management-telematics/index.html', 1],
];
redirects.forEach(([old, neu, d]) => {
  const preR = prefix(d);
  redirectPage(path.join(ROOT, old), preR + neu, d);
});

// Update sitemap
const routes = ['index.html', 'about.html', 'portfolio.html', 'blog.html'];
Object.values(CATEGORIES).forEach(c => {
  routes.push(`services/${c.slug}/index.html`);
  c.pages.forEach(p => routes.push(`services/${c.slug}/${p.slug}.html`));
  if (c.linkedPages) c.linkedPages.forEach(p => routes.push(`services/${c.slug}/${p.href}`));
});
routes.push('services/smart-home-automations/devices/index.html');
['smart-light-switches', 'smart-locks', 'motion-sensors', 'water-leak-sensors', 'ac-controllers'].forEach(s => routes.push(`services/smart-home-automations/devices/${s}.html`));
['automation-builder.html', 'automation-templates.html', 'packages.html'].forEach(f => routes.push(`services/smart-home-automations/${f}`));

let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
routes.forEach(r => { xml += `  <url><loc>https://www.meliorlab.tech/${r}</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>\n`; });
xml += '</urlset>\n';
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml, 'utf8');
console.log('Updated sitemap.xml');
console.log('Done.');
