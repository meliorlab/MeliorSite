import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const NAV_PATCH = {
  root: {
    desktopLinks: `            <a href="about.html" class="individual-nav-link w-inline-block">
              <div>About</div>
              <div class="div-block-3"></div>
            </a>
            <div data-w-id="5e4be822-818a-5fab-51f2-e1634c89abe3" class="individual-nav-link">
              <div class="div-block-2">
                <div>Services</div><img src="images/chevron-down.svg" loading="lazy" alt="" class="image-3">
              </div>
              <div class="div-block-3"></div>
            </div>
            <a href="smart-home-automation/index.html" class="individual-nav-link w-inline-block">
              <div>Smart Home</div>
              <div class="div-block-3"></div>
            </a>
            <a href="fleet-management/index.html" class="individual-nav-link w-inline-block">
              <div>Fleet</div>
              <div class="div-block-3"></div>
            </a>
            <a href="portfolio.html" class="individual-nav-link w-inline-block">
              <div>Portfolio</div>
              <div class="div-block-3"></div>
            </a>
            <a href="blog.html" class="individual-nav-link w-inline-block">
              <div>Blog</div>
              <div class="div-block-3"></div>
            </a>
            <a href="#contact-section" class="individual-nav-link w-inline-block">
              <div>Contact</div>
              <div class="div-block-3"></div>
            </a>`,
    megaMenu: `            <div class="innergrid melior-nav-expanded">
              <div class="service-heading">
                <a href="services/software-development.html" class="nav-link-heading">Software Development</a>
              </div>
              <div class="service-heading">
                <a href="services/artificial-intelligence.html" class="nav-link-heading">Artificial Intelligence</a>
              </div>
              <div class="service-heading">
                <a href="services/consultancy.html" class="nav-link-heading">Consultancy</a>
              </div>
              <div class="service-heading">
                <a href="services/home-automation.html" class="nav-link-heading">Smart Home Automation</a>
              </div>
              <div class="service-heading">
                <a href="services/fleet-management.html" class="nav-link-heading">Fleet Management</a>
              </div>
              <a href="services/software-development.html#uiux-design" class="individual-link-nav w-inline-block"><img src="images/uiux.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>UI/UX Design</div></div></a>
              <a href="services/artificial-intelligence.html#assessment-training-implementation-strategy" class="individual-link-nav w-inline-block"><img src="images/ai-assess-train.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Assessment, Training &amp; Implementation</div></div></a>
              <a href="services/consultancy.html#research" class="individual-link-nav w-inline-block"><img src="images/research.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Research</div></div></a>
              <a href="smart-home-automation/index.html" class="individual-link-nav w-inline-block"><img src="images/ai-agents.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Smart Home Hub</div></div></a>
              <a href="fleet-management/index.html" class="individual-link-nav w-inline-block"><img src="images/activity.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Fleet Management Hub</div></div></a>
              <a href="services/software-development.html#website-development" class="individual-link-nav w-inline-block"><img src="images/web-dev.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Website Development</div></div></a>
              <a href="services/artificial-intelligence.html#ai-app-development" class="individual-link-nav w-inline-block"><img src="images/aiapp-dev.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>AI Application Development</div></div></a>
              <a href="services/consultancy.html#strategy" class="individual-link-nav w-inline-block"><img src="images/strategy.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Strategy</div></div></a>
              <a href="smart-home-automation/devices/index.html" class="individual-link-nav w-inline-block"><img src="images/cpu-1.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Supported Devices</div></div></a>
              <a href="fleet-management/gps-vehicle-tracking.html" class="individual-link-nav w-inline-block"><img src="images/activity.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>GPS Vehicle Tracking</div></div></a>
              <a href="services/software-development.html#web-mobile-app-development" class="individual-link-nav w-inline-block"><img src="images/webapp-dev.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Web &amp; Mobile App Development</div></div></a>
              <a href="services/artificial-intelligence.html#ai-agents-automation" class="individual-link-nav w-inline-block"><img src="images/ai-agents.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>AI Agents &amp; Automations</div></div></a>
              <a href="services/consultancy.html#training" class="individual-link-nav w-inline-block"><img src="images/training.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Training</div></div></a>
              <a href="smart-home-automation/automation-builder.html" class="individual-link-nav w-inline-block"><img src="images/codepen.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Automation Builder</div></div></a>
              <a href="fleet-management/rental-car-tracking.html" class="individual-link-nav w-inline-block"><img src="images/shopping-cart-1.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Rental Car Tracking</div></div></a>
              <a href="services/artificial-intelligence.html#ai-chatbots" class="individual-link-nav w-inline-block"><img src="images/ai-chatbots.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>AI Chatbots</div></div></a>
              <a href="smart-home-automation/packages.html" class="individual-link-nav w-inline-block"><img src="images/mage_notion.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Smart Home Packages</div></div></a>
              <a href="fleet-management/business-fleet-tracking.html" class="individual-link-nav w-inline-block"><img src="images/activity.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Business Fleet Tracking</div></div></a>
            </div>`,
    mobileNav: `              <a href="index.html" class="nav-link">Home</a>
              <a href="about.html" class="nav-link">About</a>
              <div class="nav-link">Services</div>
              <a href="services/software-development.html" class="nav-link">Software Development</a>
              <a href="services/artificial-intelligence.html" class="nav-link">AI</a>
              <a href="services/consultancy.html" class="nav-link">Consultancy</a>
              <a href="services/home-automation.html" class="nav-link">Home Automation</a>
              <a href="services/fleet-management.html" class="nav-link">Fleet Management</a>
              <a href="smart-home-automation/index.html" class="nav-link">Smart Home Automation</a>
              <a href="fleet-management/index.html" class="nav-link">Fleet Management Hub</a>
              <a href="portfolio.html" class="nav-link">Portfolio</a>
              <a href="blog.html" class="nav-link">Blog</a>
              <a href="#contact-section" class="nav-link">Contact</a>`,
    footerLinks: `                <a href="index.html" class="footer-link">Home</a>
                <a href="about.html" class="footer-link">About</a>
                <a href="services/software-development.html" class="footer-link">Software Development</a>
                <a href="services/artificial-intelligence.html" class="footer-link">AI</a>
                <a href="services/consultancy.html" class="footer-link">Consultancy</a>
                <a href="services/home-automation.html" class="footer-link">Home Automation</a>
                <a href="services/fleet-management.html" class="footer-link">Fleet Management</a>
                <a href="portfolio.html" class="footer-link">Portfolio</a>
                <a href="blog.html" class="footer-link">Blog</a>`
  }
};

function patchFile(relPath, pre = '') {
  const filePath = path.join(ROOT, relPath);
  if (!fs.existsSync(filePath)) return;
  let html = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  if (!html.includes('melior-pages.css')) {
    html = html.replace(
      /(<link href="[^"]*melior-revamped\.webflow\.css" rel="stylesheet" type="text\/css">)/,
      `$1\n  <link href="${pre}css/melior-pages.css" rel="stylesheet" type="text/css">`
    );
    changed = true;
  }

  if (!html.includes('melior-nav-expanded')) {
    html = html.replace(
      /<div class="innergrid">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<div class="nav-container">/,
      `<div class="cta-wrap nav">\n            ${NAV_PATCH.root.megaMenu.replace(/images\//g, pre + 'images/').replace(/services\//g, pre + 'services/').replace(/smart-home-automation\//g, pre + 'smart-home-automation/').replace(/fleet-management\//g, pre + 'fleet-management/')}\n          </div>\n        </div>\n        <div class="nav-container">`
    );
    changed = true;
  }

  // Patch desktop nav links if missing Smart Home
  if (!html.includes('Smart Home</div>') && html.includes('class="nlinkswrap"')) {
    html = html.replace(
      /<div class="nlinkswrap">[\s\S]*?<\/div>\s*<div class="nctawrap">/,
      `<div class="nlinkswrap">\n${NAV_PATCH.root.desktopLinks.replace(/images\//g, pre + 'images/').replace(/smart-home-automation\//g, pre + 'smart-home-automation/').replace(/fleet-management\//g, pre + 'fleet-management/').replace(/about\.html/g, pre + 'about.html').replace(/portfolio\.html/g, pre + 'portfolio.html').replace(/blog\.html/g, pre + 'blog.html')}\n          </div>\n          <div class="nctawrap">`
    );
    changed = true;
  }

  // Patch mobile nav
  if (!html.includes('Home Automation</a>') && html.includes('nav-links-wrap')) {
    html = html.replace(
      /<div class="nav-links-wrap">[\s\S]*?<\/div>\s*<div class="nav-bottom-links">/,
      `<div class="nav-links-wrap">\n${NAV_PATCH.root.mobileNav.replace(/index\.html/g, pre + 'index.html').replace(/about\.html/g, pre + 'about.html').replace(/services\//g, pre + 'services/').replace(/smart-home-automation\//g, pre + 'smart-home-automation/').replace(/fleet-management\//g, pre + 'fleet-management/').replace(/portfolio\.html/g, pre + 'portfolio.html').replace(/blog\.html/g, pre + 'blog.html')}\n            </div>\n            <div class="nav-bottom-links">`
    );
    changed = true;
  }

  // Patch footer
  if (!html.includes('Home Automation</a>') && html.includes('top-link-wrap')) {
    html = html.replace(
      /<div class="top-link-wrap">[\s\S]*?<\/div>\s*<div class="bottom-link-wrap">/,
      `<div class="top-link-wrap">\n${NAV_PATCH.root.footerLinks.replace(/index\.html/g, pre + 'index.html').replace(/about\.html/g, pre + 'about.html').replace(/services\//g, pre + 'services/').replace(/portfolio\.html/g, pre + 'portfolio.html').replace(/blog\.html/g, pre + 'blog.html')}\n              </div>\n              <div class="bottom-link-wrap">`
    );
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(filePath, html, 'utf8');
    console.log('Patched', relPath);
  }
}

['index.html', 'about.html', 'blog.html', 'portfolio.html',
 'services/software-development.html', 'services/artificial-intelligence.html', 'services/consultancy.html'
].forEach(f => patchFile(f, f.startsWith('services/') ? '../' : ''));

console.log('Nav patch done.');
