/**
 * Update every Melior Webflow page (root pages + service/tool sub-pages) so the
 * mega-menu, mobile nav, and footer reflect the five service categories:
 *   Software Development, Artificial Intelligence, Consultancy,
 *   Smart Home Automations, Fleet Management.
 *
 * Works in-place via tolerant regex replacements (does not regenerate bodies).
 * Skips the Dotlogics-style hub pages (which carry their own header/footer) and
 * the legacy singular smart-home-automation/ and fleet-management/ folders that
 * are converted to redirects elsewhere.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const CATS = [
  { slug: 'web-development', name: 'Software Development', links: [
    { name: 'UI/UX Design', icon: 'uiux.png', href: 'uiux-design.html' },
    { name: 'Website Development', icon: 'web-dev.png', href: 'website-development.html' },
    { name: 'Web &amp; Mobile Apps', icon: 'webapp-dev.png', href: 'web-mobile-app-development.html' }
  ] },
  { slug: 'artificial-intelligence', name: 'Artificial Intelligence', links: [
    { name: 'AI Application Development', icon: 'aiapp-dev.png', href: 'ai-application-development.html' },
    { name: 'AI Agents &amp; Automations', icon: 'ai-agents.png', href: 'ai-agents-automation.html' },
    { name: 'AI Chatbots', icon: 'ai-chatbots.png', href: 'ai-chatbots.html' }
  ] },
  { slug: 'consultancy', name: 'Consultancy', links: [
    { name: 'Research', icon: 'research.png', href: 'research.html' },
    { name: 'Strategy', icon: 'strategy.png', href: 'strategy.html' },
    { name: 'Training', icon: 'training.png', href: 'training.html' },
    { name: 'AI Readiness Assessment', icon: 'ai-assess-train.png', href: 'ai-readiness-assessment.html' }
  ] },
  { slug: 'smart-home-automations', name: 'Smart Home Automations', links: [
    { name: 'Home Assistant Setup', icon: 'cpu-1.svg', href: 'home-assistant-setup.html' },
    { name: 'Automation Design', icon: 'codepen.svg', href: 'automation-design.html' },
    { name: 'Villa &amp; Rental Automation', icon: 'ai-agents.png', href: 'villa-rental-automation.html' },
    { name: 'Automation Builder', icon: 'codepen.svg', href: 'automation-builder.html' }
  ] },
  { slug: 'fleet-management-telematics', name: 'Fleet Management', links: [
    { name: 'GPS Vehicle Tracking', icon: 'activity.svg', href: 'gps-vehicle-tracking.html' },
    { name: 'Rental Car Tracking', icon: 'shopping-cart-1.svg', href: 'rental-car-tracking.html' },
    { name: 'Business Fleet Tracking', icon: 'activity.svg', href: 'business-fleet-tracking.html' },
    { name: 'Fleet Management Dashboard', icon: 'activity.svg', href: 'fleet-management-dashboard.html' }
  ] }
];

const prefix = (depth) => (depth ? '../'.repeat(depth) : '');

function buildMega(pre) {
  const sp = pre + 'services/';
  const headings = CATS.map(c =>
    `              <div class="service-heading"><a href="${sp}${c.slug}/index.html" class="nav-link-heading">${c.name}</a></div>`
  ).join('\n');
  const maxLinks = Math.max(...CATS.map(c => c.links.length));
  let rows = '';
  for (let r = 0; r < maxLinks; r++) {
    rows += '\n' + CATS.map(c => {
      const l = c.links[r];
      if (!l) return '              <div class="individual-link-nav nav-link-empty" aria-hidden="true"></div>';
      return `              <a href="${sp}${c.slug}/${l.href}" class="individual-link-nav w-inline-block"><img src="${pre}images/${l.icon}" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>${l.name}</div></div></a>`;
    }).join('\n');
  }
  return `${headings}${rows}`;
}

function buildMobile(pre) {
  const sp = pre + 'services/';
  const cats = CATS.map(c => `              <a href="${sp}${c.slug}/index.html" class="nav-link">${c.name}</a>`).join('\n');
  return `              <a href="${pre}index.html" class="nav-link">Home</a>
              <a href="${pre}about.html" class="nav-link">About</a>
              <div class="nav-link">Services</div>
${cats}
              <a href="${pre}portfolio.html" class="nav-link">Portfolio</a>
              <a href="${pre}blog.html" class="nav-link">Blog</a>
              <a href="#contact-section" class="nav-link">Contact</a>`;
}

function buildFooter(pre) {
  const sp = pre + 'services/';
  const cats = CATS.map(c => `        <a href="${sp}${c.slug}/index.html" class="footer-link">${c.name}</a>`).join('\n');
  return `        <a href="${pre}index.html" class="footer-link">Home</a>
        <a href="${pre}about.html" class="footer-link">About</a>
${cats}
        <a href="${pre}portfolio.html" class="footer-link">Portfolio</a>
        <a href="${pre}blog.html" class="footer-link">Blog</a>`;
}

function patch(file) {
  const rel = path.relative(ROOT, file).split(path.sep).join('/');
  let html = fs.readFileSync(file, 'utf8');
  if (!html.includes('melior-nav-expanded')) return false;

  const depth = rel.includes('/') ? rel.split('/').length - 1 : 0;
  const pre = prefix(depth);
  let changed = false;

  // Repoint moved AI sub-pages anywhere they are still linked under web-development/.
  ['ai-application-development.html', 'ai-agents-automation.html', 'ai-chatbots.html'].forEach(f => {
    const re = new RegExp(`web-development/${f.replace(/[.]/g, '\\.')}`, 'g');
    if (re.test(html)) { html = html.replace(re, `artificial-intelligence/${f}`); changed = true; }
  });

  // Mega-menu: replace the innergrid content, preserving its wrapper + closing divs.
  const megaRe = /(<div class="innergrid melior-nav-expanded)[^"]*(">)[\s\S]*?(<\/div>(?:\s*<\/div>)*\s*<div class="nav-container">)/;
  if (megaRe.test(html)) {
    html = html.replace(megaRe, (m, p1, p2, p3) => `${p1}${p2}\n${buildMega(pre)}\n            ${p3}`);
    changed = true;
  }

  // Mobile nav links.
  const mobileRe = /(<div class="nav-links-wrap">)[\s\S]*?(<\/div>\s*<div class="nav-bottom-links">)/;
  if (mobileRe.test(html)) {
    html = html.replace(mobileRe, (m, p1, p2) => `${p1}\n${buildMobile(pre)}\n            ${p2}`);
    changed = true;
  }

  // Footer service links.
  const footerRe = /(<div class="top-link-wrap">)[\s\S]*?(<\/div>)/;
  if (footerRe.test(html)) {
    html = html.replace(footerRe, (m, p1, p2) => `${p1}\n${buildFooter(pre)}\n      ${p2}`);
    changed = true;
  }

  // Ensure the five-column grid CSS exists.
  if (!/\.innergrid\.melior-nav-expanded\s*\{/.test(html) && html.includes('</style>')) {
    html = html.replace('</style>', '.innergrid.melior-nav-expanded{grid-template-columns:repeat(5,1fr);}@media screen and (max-width:991px){.innergrid.melior-nav-expanded{grid-template-columns:repeat(2,1fr);}}\n</style>');
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(file, html, 'utf8');
    console.log('Patched', rel);
  }
  return changed;
}

function walk(dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = path.relative(ROOT, full).split(path.sep).join('/');
    if (entry.isDirectory()) {
      if (['node_modules', '.git'].includes(entry.name)) continue;
      if (rel === 'services/dotlogics-sample') continue;
      // Legacy singular folders become redirects; skip patching them.
      if (rel === 'smart-home-automation' || rel === 'fleet-management') continue;
      walk(full, out);
    } else if (entry.name.endsWith('.html')) {
      out.push(full);
    }
  }
}

const files = [];
walk(ROOT, files);
let count = 0;
files.forEach(f => { if (patch(f)) count++; });
console.log(`Done. Patched ${count} files.`);
