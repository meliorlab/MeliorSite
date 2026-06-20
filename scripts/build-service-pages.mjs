/**
 * Build the five Dotlogics-style Melior service category pages.
 *
 * Clones services/dotlogics-sample/index.html (layout, animations, scripts),
 * injects per-category content from js/data/dotlogics-pages-content.js, rewrites
 * the shared asset paths to ../dotlogics-sample/assets/, swaps in a Melior header
 * + footer, and writes services/<slug>/index.html for each category.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SAMPLE = path.join(ROOT, 'services', 'dotlogics-sample', 'index.html');
const CONTACT = 'https://calendar.app.google/mjyPcT8CxX9z1rri7';

function loadContent() {
  const src = fs.readFileSync(path.join(ROOT, 'js/data/dotlogics-pages-content.js'), 'utf8');
  const fn = new Function(src.replace('window.MELIOR_DOTLOGICS_PAGES = ', 'return '));
  return fn();
}

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const CATS = [
  { slug: 'web-development', name: 'Software Development' },
  { slug: 'artificial-intelligence', name: 'Artificial Intelligence' },
  { slug: 'consultancy', name: 'Consultancy' },
  { slug: 'smart-home-automations', name: 'Smart Home Automations' },
  { slug: 'fleet-management-telematics', name: 'Fleet Management' }
];

/* --- shared SVG snippets pulled from the template --- */
const FEATURE_CHECK = '<svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.6505 10.3357L2.83569 10.3357C2.37415 10.3357 2 9.96154 2 9.5C2 9.03846 2.37415 8.66431 2.83569 8.66431L12.6505 8.66431L8.60404 4.79964C8.2516 4.46303 8.2516 3.9003 8.60404 3.56369C8.9343 3.24827 9.4542 3.24827 9.78446 3.56369L15.2428 8.77684C15.6553 9.17074 15.6553 9.82926 15.2428 10.2232L9.78446 15.4363C9.4542 15.7517 8.9343 15.7517 8.60404 15.4363C8.2516 15.0997 8.2516 14.537 8.60404 14.2004L12.6505 10.3357Z" fill="#212329"></path></svg>';
const LEARN_ARROW = '<span class="btn-arrow"><svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1.69141H11M11 1.69141V11.6914M11 1.69141L1 11.6914" stroke="#212329" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>';
const CASE_ARROW = '<span aria-hidden="true"><svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1.69141H11M11 1.69141V11.6914M11 1.69141L1 11.6914" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>';
const LINKEDIN = '<svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.91869 18.2914H1.10398V6.54079H4.91869V18.2914ZM3.00928 4.93789C1.78946 4.93789 0.800049 3.97144 0.800049 2.80463C0.800049 2.24417 1.03281 1.70666 1.44712 1.31036C1.86143 0.914049 2.42336 0.691406 3.00928 0.691406C3.59521 0.691406 4.15713 0.914049 4.57144 1.31036C4.98575 1.70666 5.21851 2.24417 5.21851 2.80463C5.21851 3.97144 4.22869 4.93789 3.00928 4.93789ZM19.1959 18.2914H15.3894V12.5713C15.3894 11.208 15.3607 9.45978 13.4061 9.45978C11.4228 9.45978 11.1188 10.9409 11.1188 12.4731V18.2914H7.30823V6.54079H10.9669V8.14368H11.0203C11.5295 7.22045 12.7736 6.24614 14.6296 6.24614C18.4903 6.24614 19.2 8.67798 19.2 11.8366V18.2914H19.1959Z" fill="white"></path></svg>';

const STEPPER_SCRIPT = `                <script>
                (function () {
                    function initStepper(root) {
                        var nodes = Array.prototype.slice.call(root.querySelectorAll('.melior-stepper__node'));
                        var fill = root.querySelector('[data-stepper-fill]');
                        var numEl = root.querySelector('[data-stepper-num]');
                        var labelEl = root.querySelector('[data-stepper-label]');
                        var descEl = root.querySelector('[data-stepper-desc]');
                        if (!nodes.length) return;
                        var total = nodes.length;
                        function activate(idx) {
                            nodes.forEach(function (n, i) {
                                var on = i === idx;
                                n.classList.toggle('is-active', on);
                                n.classList.toggle('is-complete', i < idx);
                                n.setAttribute('aria-selected', on ? 'true' : 'false');
                            });
                            var node = nodes[idx];
                            if (numEl) numEl.textContent = node.getAttribute('data-num') || '';
                            if (labelEl) labelEl.textContent = node.getAttribute('data-label') || '';
                            if (descEl) descEl.textContent = node.getAttribute('data-desc') || '';
                            if (fill) fill.style.width = (total > 1 ? (idx / (total - 1)) * 100 : 0) + '%';
                        }
                        nodes.forEach(function (n, i) {
                            n.addEventListener('click', function () { activate(i); });
                            n.addEventListener('mouseenter', function () { activate(i); });
                            n.addEventListener('focus', function () { activate(i); });
                        });
                    }
                    function boot() {
                        document.querySelectorAll('[data-stepper]').forEach(initStepper);
                    }
                    if (document.readyState === 'loading') {
                        document.addEventListener('DOMContentLoaded', boot);
                    } else {
                        boot();
                    }
                })();
                </script>`;

function heroSection(d) {
  return `            <section>
                <div class="service-header">
                    <div class="container">
                        <div class="banner-content">
                            <div class="banner-left">
                                <h1 class="reveal-text" style="visibility: visible;">${esc(d.hero.headline)}</h1>
                                <p data-aos="fade-in" data-aos-delay="400">${esc(d.hero.subcopy)}</p>
                                <a href="${CONTACT}" target="_blank" rel="noopener" class="btn-banner">${esc(d.hero.cta)}</a>
                            </div>
                            <div class="banner-right">
                                <div class="image-wrapper">
                                    <img src="./assets/digital-exp.png" alt="${esc(d.brand)} services by Melior">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>`;
}

function stickyNav(d) {
  return `            <section class="sticky-wrap">
            <div class="nav nav--secondary secondry-navbar">
                    <div class="container">
                        <header class="sec-nav-header">
                            <div class="brand-text">${esc(d.brand)}</div>
                            <div class="separator"></div>
                            <div class="nav-scroll">
                                <button class="nav-arrow nav-arrow--left hidden" aria-label="Scroll left">‹</button>
                                <nav class="navigation">
                                    <a href="#how-we-help" class="nav-link active">How We Help</a>
                                    <a href="#challenges" class="nav-link">Key Challenges</a>
                                    <a href="#case-studies" class="nav-link">Success Stories</a>
                                    <a href="#integrations" class="nav-link">Platforms</a>
                                    <a href="#faq" class="nav-link">FAQ</a>
                                </nav>
                                <button class="nav-arrow nav-arrow--right hidden" aria-label="Scroll right">›</button>
                            </div>
                            <div class="get-started-wrapper">
                                <a href="${CONTACT}" target="_blank" rel="noopener" class="get-started-btn">Get Started</a>
                            </div>
                        </header>
                    </div>
                </div></section>`;
}

function helpCard(o) {
  const features = o.bullets.map(b =>
    `                                            <div class="feature-item">
                                                ${FEATURE_CHECK}
                                                <span class="feature-text">${esc(b)}</span>
                                            </div>`).join('\n');
  const href = o.link ? o.link : CONTACT;
  const target = o.link ? '' : ' target="_blank" rel="noopener"';
  return `                                    <div class="service-card">
                                        <div class="card-icon melior-card-icon">
                                            <img src="../../images/${o.icon}" alt="" loading="lazy">
                                        </div>
                                        <h3 class="card-title">${esc(o.title)}</h3>
                                        <div class="features-list">
${features}
                                        </div>
                                        <hr class="separator">
                                        <div class="cta-wrapper d-flex">
                                            <a href="${href}"${target} class="learn-more">
                                                <span class="learn-more-text">${o.link ? 'Learn More' : 'Speak with an Advisor'}</span>
                                                ${LEARN_ARROW}
                                            </a>
                                        </div>
                                    </div>`;
}

function howWeHelp(d) {
  const cards = d.howWeHelp.offerings.map(helpCard).join('\n');
  return `            <div class="content-wrap">
                <section id="how-we-help">
                    <div class="online-consumer">
                        <div class="container">
                            <div class="content-wrapper scroll-section">
                                <h2 class="animated-text">${esc(d.stat.quote)}</h2>
                            </div>
                            <div class="forrester-insight">
                                <h3 class="forrester-insight__title">— ${esc(d.stat.source)}</h3>
                                <p class="forrester-insight__copy">${esc(d.stat.narrative)}</p>
                            </div>
                        </div>
                    </div>
                    <div class="how-we-can-help-wrapper">
                        <div class="container">
                            <div class="cards-section cta-page">
                                <div class="sticky-header">
                                    <h3>How We Help</h3>
                                    <p>${esc(d.howWeHelp.intro)}</p>
                                    <div class="get-started-wrapper">
                                        <a href="${CONTACT}" target="_blank" rel="noopener" class="get-started-btn">Let’s Talk</a>
                                    </div>
                                </div>
                                <div class="cards-container" id="cardsContainer">
${cards}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>`;
}

function differentiator(d) {
  const dx = d.differentiator;
  const nodes = dx.steps.map((s, i) =>
    `                                    <button class="melior-stepper__node${i === 0 ? ' is-active' : ''}" type="button" data-step="${i}" aria-selected="${i === 0 ? 'true' : 'false'}" data-num="${esc(s.num)}" data-label="${esc(s.label)}" data-desc="${esc(s.desc || '')}">
                                        <span class="melior-stepper__dot"><span class="melior-stepper__num">${i + 1}</span></span>
                                        <span class="melior-stepper__node-label">${esc(s.label)}</span>
                                    </button>`).join('\n');
  const first = dx.steps[0];
  const fill = dx.steps.length > 1 ? (0 / (dx.steps.length - 1)) * 100 : 0;
  return `                <section>
                    <div class="cpq-wrapper">
                        <div class="cpq-implement">
                            <div class="container">
                                <div class="cpq-implement__head">
                                    <span class="cpq-implement__eyebrow">${esc(dx.tag)}</span>
                                    <h2 class="cpq-implement__title">${esc(dx.headline)}</h2>
                                    <p class="cpq-implement__intro">${esc(dx.body)}</p>
                                    <p class="mb-0 mt-3"><b>${esc(dx.emphasis)}</b></p>
                                </div>
                                <div class="melior-stepper" data-stepper data-steps="${dx.steps.length}">
                                    <div class="melior-stepper__track">
                                        <span class="melior-stepper__line" aria-hidden="true"><span class="melior-stepper__line-fill" data-stepper-fill style="width: ${fill}%;"></span></span>
                                        <div class="melior-stepper__nodes" role="tablist" aria-label="${esc(dx.tag)}">
${nodes}
                                        </div>
                                    </div>
                                    <div class="melior-stepper__panel" aria-live="polite">
                                        <span class="melior-stepper__pill" data-stepper-num>${esc(first.num)}</span>
                                        <h3 class="melior-stepper__title" data-stepper-label>${esc(first.label)}</h3>
                                        <p class="melior-stepper__desc" data-stepper-desc>${esc(first.desc || '')}</p>
                                    </div>
                                </div>
                                <div class="connected-growth-loop__inner">
                                    <span class="connected-growth-loop__eyebrow">The Melior Approach</span>
                                    <blockquote class="connected-growth-loop__quote">${esc(dx.quote)}</blockquote>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
${STEPPER_SCRIPT}`;
}

function challenges(d) {
  const items = d.challenges.map((c, i) => {
    const idx = String(i + 1).padStart(2, '0');
    return `                                    <button class="melior-challenges__item challenge-card card-${i}${i === 0 ? ' is-active' : ''}" type="button" role="option" aria-selected="${i === 0 ? 'true' : 'false'}" data-index="${idx}" data-metric="${esc(c.metric)}" data-title="${esc(c.title)}" data-solution="${esc(c.solution)}" data-impact="${esc(c.impact)}" data-testid="card-challenge-${i}">
                                        <span class="melior-challenges__number">${idx}</span>
                                        <span class="melior-challenges__item-text">${esc(c.title)}</span>
                                    </button>`;
  }).join('\n');
  const first = d.challenges[0];
  return `                <section class="how-we-help-sec-2" id="challenges">
                    <div class="melior-challenges">
                        <div class="container">
                            <header class="melior-challenges__header">
                                <p class="melior-challenges__eyebrow">Key Challenges</p>
                                <h2 class="melior-challenges__title">The Challenges We Make <span>Disappear For You</span></h2>
                                <p class="melior-challenges__desc">Common friction points we remove so your ${esc(d.brand.toLowerCase())} actually works for the business.</p>
                            </header>
                            <p class="melior-challenges__hint"><span class="melior-challenges__hint-dot" aria-hidden="true"></span>Select a challenge to run the diagnosis</p>
                            <div class="melior-challenges__board" data-challenge-board>
                                <div class="melior-challenges__rail" role="listbox" aria-label="${esc(d.brand)} challenges">
${items}
                                </div>
                                <aside class="melior-challenges__panel" aria-live="polite">
                                    <div class="melior-challenges__panel-top">
                                        <span class="melior-challenges__panel-kicker">Active Diagnosis</span>
                                        <span class="melior-challenges__panel-index" data-challenge-index>01</span>
                                    </div>
                                    <div class="melior-challenges__metric" data-challenge-metric>${esc(first.metric)}</div>
                                    <h3 data-challenge-title>${esc(first.title)}</h3>
                                    <div class="melior-challenges__divider" aria-hidden="true"></div>
                                    <p class="melior-challenges__solution" data-challenge-solution>${esc(first.solution)}</p>
                                    <p class="melior-challenges__impact" data-challenge-impact>${esc(first.impact)}</p>
                                    <div class="melior-challenges__signal" aria-hidden="true">
                                        <span></span><span></span><span></span><span></span>
                                    </div>
                                </aside>
                            </div>
                        </div>
                    </div>
                </section>`;
}

function caseStudies(d) {
  const cards = d.caseStudies.map((cs, i) => {
    const tags = (cs.tags || []).map(t => `<span class="melior-case-studies__tag">${esc(t)}</span>`).join('');
    const featured = i === 0 ? ' melior-case-studies__card--featured' : '';
    return `                                <a href="${cs.href}" class="melior-case-studies__card${featured}">
                                    <div class="melior-case-studies__media">
                                        <img src="../../images/${cs.image}" alt="${esc(cs.title)}" loading="lazy">
                                        <div class="melior-case-studies__overlay"></div>
                                    </div>
                                    <div class="melior-case-studies__body">
                                        <div class="melior-case-studies__meta">${tags}</div>
                                        <h3>${esc(cs.title)}</h3>
                                        <p class="melior-case-studies__summary">${esc(cs.summary)}</p>
                                        <span class="melior-case-studies__cta">View case study →</span>
                                    </div>
                                </a>`;
  }).join('\n');
  return `                <section id="case-studies">
                    <div class="melior-case-studies">
                        <div class="container">
                            <header class="melior-case-studies__header">
                                <div class="melior-case-studies__intro">
                                    <p class="melior-case-studies__eyebrow">Success Stories</p>
                                    <h2 class="melior-case-studies__title">What Progress <span>Looks Like</span></h2>
                                    <p class="melior-case-studies__desc">Real outcomes for Caribbean teams who needed more from their technology. Here is what it looks like when every decision is made with growth in mind.</p>
                                </div>
                                <a href="../../portfolio.html" class="melior-case-studies__all-link">View All Case Studies${CASE_ARROW}</a>
                            </header>
                            <div class="melior-case-studies__grid">
${cards}
                            </div>
                        </div>
                </section>`;
}

function platforms(d) {
  const cards = d.platforms.map(pg => {
    const names = pg.items.map(it => `<span class="melior-platform-name">${esc(it)}</span>`).join('<span class="dot"></span>');
    return `                                <div class="platform-card">
                                    <div class="card-content">
                                        <h3 class="card-title">${esc(pg.category)}</h3>
                                        <div class="cards-icons-group melior-platform-group">${names}</div>
                                    </div>
                                </div>`;
  }).join('\n');
  return `                <div class="sticky-wrapper platform-cards-section" id="stickyWrapper" aria-label="Melior ${esc(d.brand)} platforms and tools">
                    <section id="integrations" class="sticky-section">
                        <div class="container">
                            <header class="platform-card-header">
                                <h3 data-aos="fade-up">Tools and Technology We Work With</h3>
                                <p data-aos="fade-in" data-aos-delay="300">Proven platforms chosen to fit your budget, team, and long-term needs—working together as one connected system.</p>
                            </header>
                            <div class="platform-cards-container" id="cardsList">
${cards}
                            </div>
                        </div>
                    </section>
                </div>`;
}

function faq(d) {
  const items = d.faq.map(f => {
    return `                                        <div class="faq-item">
                                            <button class="faq-question" type="button" aria-expanded="false">
                                                <span>${esc(f.question)}</span>
                                                <span class="faq-icon" aria-hidden="true"></span>
                                            </button>
                                            <div class="faq-answer" style="max-height: 0px;">
                                                <p>${esc(f.answer)}</p>
                                            </div>
                                        </div>`;
  }).join('\n');
  return `               <section id="faq" aria-labelledby="faq-heading">
                    <div class="services-faq">
                        <div class="container">
                            <div class="faq-wrapper">
                                <div class="faq-sticky-content">
                                    <div class="faq-header">
                                        <h2 id="faq-heading">Frequently Asked Questions</h2>
                                        <p>Clear answers to common questions about how we work and how our services fit your business. Still have questions? Feel free to<a href="${CONTACT}" target="_blank" rel="noopener"> contact our team</a></p>
                                    </div>
                                </div>
                                <div class="faq-content">
                                    <div class="faq-accordion">
${items}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
            </section>`;
}

function ctaSection() {
  return `                <section id="framework" aria-labelledby="cta">
                    <div class="service-banner">
                        <div class="container">
                            <div class="row" role="contentinfo">
                                <div class="col-md-6">
                                    <h3 class="roi" id="cta" data-aos="fade-up">Let’s Create Real Digital Impact</h3>
                                </div>
                                <div class="col-md-6">
                                    <div class="cta-sec">
                                        <h4>Let's build technology that drives real, measurable growth, and makes your investment impossible to question.</h4>
                                        <div class="see-all-cta">
                                            <a href="${CONTACT}" target="_blank" rel="noopener" class="btn btn-primary" aria-label="Start the conversation with Melior">Start the Conversation</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>`;
}

function buildBody(d) {
  return `        <div class="service-page-wrapper web-design-wrapper">
${heroSection(d)}
${stickyNav(d)}
${howWeHelp(d)}
${differentiator(d)}
${challenges(d)}
${caseStudies(d)}
${platforms(d)}
${faq(d)}
${ctaSection()}
        </div>`;
}

function meliorHeader(activeSlug) {
  const navLink = (slug, label) => {
    const cur = slug === activeSlug ? ' aria-current="page"' : '';
    return `<li><a href="../../services/${slug}/index.html"${cur}>${label}</a></li>`;
  };
  const cats = CATS.map(c => navLink(c.slug, c.name)).join('\n                        ');
  const mobileCats = CATS.map(c => `<li><a href="../../services/${c.slug}/index.html">${c.name}</a></li>`).join('\n                ');
  return `<header role="header" aria-label="Site header">
    <div class="header-container scrolled" style="top: 0px; opacity: 1; visibility: inherit; background-color: transparent;">
        <div class="container">
            <div class="header ctl-header">
                <a href="../../index.html" class="logo white-logo" aria-label="Melior Home">
                    <img src="../../images/Melior_2.svg" alt="Melior" id="logo-img" loading="lazy">
                </a>
                <a href="../../index.html" class="logo dark-logo d-none" aria-label="Melior Home">
                    <img src="../../images/Melior_2.svg" alt="Melior" id="logo-img" loading="lazy">
                </a>
                <nav class="nav-middle" role="navigation" aria-label="Main navigation">
                    <ul>
                        <li><a href="../../index.html">Home</a></li>
                        ${cats}
                    </ul>
                </nav>
                <div class="right-side">
                    <a href="${CONTACT}" target="_blank" rel="noopener" class="btn-contact dark-theme">Get in Touch</a>
                    <div class="menu-btn-1 dark-theme" aria-label="Toggle menu" aria-expanded="false" aria-controls="nav-menu">
                        <span aria-hidden="true"></span>
                    </div>
                </div>
            </div>
        </div>
        <div class="glossy-bg" aria-hidden="true" style="margin-top: 0px; top: 0px; border-radius: 0px; height: 100%; width: 100%; background: white; backdrop-filter: blur(0px);"></div>
    </div><nav class="nav-menu" id="nav-menu" role="navigation" aria-label="Mobile navigation">
        <div class="container">
            <ul>
                <li><a href="../../index.html">Home</a></li>
                ${mobileCats}
                <li><a href="../../about.html">About</a></li>
                <li><a href="../../portfolio.html">Portfolio</a></li>
                <li><a href="../../blog.html">Blog</a></li>
                <li><a href="${CONTACT}" target="_blank" rel="noopener">Contact Us</a></li>
            </ul>
        </div>
    </nav>
</header>`;
}

function meliorFooter() {
  const svc = CATS.map(c => `                        <li><a href="../../services/${c.slug}/index.html" class="nav-link">${c.name}</a></li>`).join('\n');
  return `    <footer>
    <div class="container">
        <div class="footer-nav-wrapper">
            <div class="footer-left">
                <div class="logo-footer">
                    <a href="../../index.html">
                        <img src="../../images/Melior_2.svg" alt="Melior" class="footer-logo">
                    </a>
                </div>
                <p>Melior helps Caribbean businesses build software, AI, smart home, and fleet systems that drive measurable growth.</p>
                <div class="footer-social">
                    <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">
                        ${LINKEDIN}
                        <span>Follow us on LinkedIn</span>
                    </a>
                </div>
            </div>
            <div class="footer-links">
                <div class="nav-column">
                    <h4>Services</h4>
                    <ul>
${svc}
                    </ul>
                </div>
                <div class="nav-column">
                    <h4>Company</h4>
                    <ul>
                        <li><a href="../../index.html" class="nav-link">Home</a></li>
                        <li><a href="../../about.html" class="nav-link">About</a></li>
                        <li><a href="../../portfolio.html" class="nav-link">Portfolio</a></li>
                        <li><a href="../../blog.html" class="nav-link">Blog</a></li>
                        <li><a href="${CONTACT}" target="_blank" rel="noopener" class="nav-link">Contact</a></li>
                    </ul>
                </div>
                <div class="nav-column">
                    <h4>Get in Touch</h4>
                    <ul>
                        <li><a href="mailto:hello@meliorlab.tech" class="nav-link">hello@meliorlab.tech</a></li>
                        <li><a href="tel:17587339797" class="nav-link">+1 (758) 733 9797</a></li>
                    </ul>
                    <p class="footer-address">44 Orchard Park, Rodney Heights, St Lucia</p>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <p>© 2026 Melior. All Rights Reserved.</p>
            <p class="contact-info">Contact us at
                <a href="mailto:hello@meliorlab.tech" class="contact-link">hello@meliorlab.tech</a>
            </p>
        </div>
    </div>
</footer>`;
}

function build() {
  const template = fs.readFileSync(SAMPLE, 'utf8');
  const content = loadContent();

  const headerStart = template.indexOf('<header role="header"');
  const headerEnd = template.indexOf('</header>') + '</header>'.length;
  const bodyStart = template.indexOf('<div class="service-page-wrapper web-design-wrapper">');
  const footerStart = template.indexOf('    <footer>');
  const footerEnd = template.indexOf('</footer>') + '</footer>'.length;

  if (headerStart < 0 || bodyStart < 0 || footerStart < 0) {
    throw new Error('Template markers not found.');
  }

  const preStuff = template.slice(0, headerStart);
  const afterHeader = template.slice(headerEnd, bodyStart);
  const scriptsTail = template.slice(footerEnd);

  for (const cat of CATS) {
    const d = content[cat.slug];
    if (!d) { console.warn('No content for', cat.slug); continue; }

    let page = preStuff + meliorHeader(cat.slug) + afterHeader +
      buildBody(d) + '\n    </div>\n    <div class="clearfix"></div>\n' +
      meliorFooter() + scriptsTail;

    // Per-page title + meta
    page = page.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(d.title)}</title>`);
    page = page.replace(/<meta name="theme-color" content="#000000">/,
      `<meta name="description" content="${esc(d.metaDescription)}">\n    <meta property="og:title" content="${esc(d.title)}">\n    <meta property="og:description" content="${esc(d.metaDescription)}">\n    <meta name="theme-color" content="#000000">`);

    // Rewrite shared asset references to the dotlogics-sample folder.
    page = page
      .replace(/\.\/melior-dotlogics-theme\.css/g, '../dotlogics-sample/melior-dotlogics-theme.css')
      .replace(/\.\/assets\//g, '../dotlogics-sample/assets/');

    // Author meta to Melior.
    page = page.replace(/<meta name="author" content="Dotlogics">/, '<meta name="author" content="Melior">');

    // Drop external Dotlogics favicons (keep the Melior favicon).
    page = page.replace(/\n<link rel="icon" type="image\/svg\+xml" href="https:\/\/dotlogics\.com[^>]*>/, '');
    page = page.replace(/\n<link rel="shortcut icon" href="https:\/\/dotlogics\.com[^>]*>/, '');
    page = page.replace(/\n<link rel="apple-touch-icon"[^>]*href="https:\/\/dotlogics\.com[^>]*>/, '');
    page = page.replace(/\n<link rel="manifest" href="https:\/\/dotlogics\.com[^>]*>/, '');
    page = page.replace(/<link rel="canonical" href="https:\/\/www\.dotlogics\.com\/">/,
      `<link rel="canonical" href="https://www.meliorlab.tech/services/${cat.slug}/index.html">`);

    const outDir = path.join(ROOT, 'services', cat.slug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), page, 'utf8');
    console.log('Built', path.relative(ROOT, path.join(outDir, 'index.html')));
  }
  console.log('Done.');
}

build();
