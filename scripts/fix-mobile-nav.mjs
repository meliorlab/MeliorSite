import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const MOBILE_NAV = (pre) => `              <a href="${pre}index.html" class="nav-link">Home</a>
              <a href="${pre}about.html" class="nav-link">About</a>
              <div class="nav-link">Services</div>
              <a href="${pre}services/software-development.html" class="nav-link">Software Development</a>
              <a href="${pre}services/artificial-intelligence.html" class="nav-link">AI</a>
              <a href="${pre}services/consultancy.html" class="nav-link">Consultancy</a>
              <a href="${pre}services/home-automation.html" class="nav-link">Home Automation</a>
              <a href="${pre}services/fleet-management.html" class="nav-link">Fleet Management</a>
              <a href="${pre}smart-home-automation/index.html" class="nav-link">Smart Home Automation</a>
              <a href="${pre}fleet-management/index.html" class="nav-link">Fleet Management Hub</a>
              <a href="${pre}portfolio.html" class="nav-link">Portfolio</a>
              <a href="${pre}blog.html" class="nav-link">Blog</a>
              <a href="#contact-section" class="nav-link">Contact</a>`;

const FOOTER = (pre) => `                <a href="${pre}index.html" class="footer-link">Home</a>
                <a href="${pre}about.html" class="footer-link">About</a>
                <a href="${pre}services/software-development.html" class="footer-link">Software Development</a>
                <a href="${pre}services/artificial-intelligence.html" class="footer-link">AI</a>
                <a href="${pre}services/consultancy.html" class="footer-link">Consultancy</a>
                <a href="${pre}services/home-automation.html" class="footer-link">Home Automation</a>
                <a href="${pre}services/fleet-management.html" class="footer-link">Fleet Management</a>
                <a href="${pre}portfolio.html" class="footer-link">Portfolio</a>
                <a href="${pre}blog.html" class="footer-link">Blog</a>`;

function fixMobileAndFooter(relPath, pre) {
  const filePath = path.join(ROOT, relPath);
  let html = fs.readFileSync(filePath, 'utf8');
  html = html.replace(
    /<div class="nav-links-wrap">[\s\S]*?<\/div>\s*<div class="nav-bottom-links">/,
    `<div class="nav-links-wrap">\n${MOBILE_NAV(pre)}\n            </div>\n            <div class="nav-bottom-links">`
  );
  if (!html.includes('fleet-management.html" class="footer-link">Fleet Management')) {
    html = html.replace(
      /<div class="top-link-wrap">[\s\S]*?<\/div>\s*<div class="bottom-link-wrap">/,
      `<div class="top-link-wrap">\n${FOOTER(pre)}\n              </div>\n              <div class="bottom-link-wrap">`
    );
  }
  fs.writeFileSync(filePath, html, 'utf8');
  console.log('Fixed', relPath);
}

['about.html', 'blog.html', 'portfolio.html',
 'services/software-development.html', 'services/artificial-intelligence.html', 'services/consultancy.html'
].forEach(f => fixMobileAndFooter(f, f.startsWith('services/') ? '../' : ''));

console.log('Done.');
