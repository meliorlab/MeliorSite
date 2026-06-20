import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const NEW_MEGA = `<div class="innergrid melior-nav-expanded melior-nav-four-col">
              <div class="service-heading"><a href="services/web-development/index.html" class="nav-link-heading">Web Development</a></div>
              <div class="service-heading"><a href="services/smart-home-automations/index.html" class="nav-link-heading">Smart Home Automations</a></div>
              <div class="service-heading"><a href="services/fleet-management-telematics/index.html" class="nav-link-heading">Fleet Management &amp; Telematics</a></div>
              <div class="service-heading"><a href="services/consultancy/index.html" class="nav-link-heading">Consultancy</a></div>
              <a href="services/web-development/uiux-design.html" class="individual-link-nav w-inline-block"><img src="images/uiux.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>UI/UX Design</div></div></a>
              <a href="services/smart-home-automations/home-assistant-setup.html" class="individual-link-nav w-inline-block"><img src="images/cpu-1.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Home Assistant Setup</div></div></a>
              <a href="services/fleet-management-telematics/gps-vehicle-tracking.html" class="individual-link-nav w-inline-block"><img src="images/activity.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>GPS Vehicle Tracking</div></div></a>
              <a href="services/consultancy/research.html" class="individual-link-nav w-inline-block"><img src="images/research.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Research</div></div></a>
              <a href="services/web-development/website-development.html" class="individual-link-nav w-inline-block"><img src="images/web-dev.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Website Development</div></div></a>
              <a href="services/smart-home-automations/automation-builder.html" class="individual-link-nav w-inline-block"><img src="images/codepen.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Automation Builder</div></div></a>
              <a href="services/fleet-management-telematics/rental-car-tracking.html" class="individual-link-nav w-inline-block"><img src="images/shopping-cart-1.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Rental Car Tracking</div></div></a>
              <a href="services/consultancy/strategy.html" class="individual-link-nav w-inline-block"><img src="images/strategy.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Strategy</div></div></a>
              <a href="services/web-development/web-mobile-app-development.html" class="individual-link-nav w-inline-block"><img src="images/webapp-dev.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Web &amp; Mobile Apps</div></div></a>
              <a href="services/smart-home-automations/devices/index.html" class="individual-link-nav w-inline-block"><img src="images/cpu-1.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Supported Devices</div></div></a>
              <a href="services/fleet-management-telematics/business-fleet-tracking.html" class="individual-link-nav w-inline-block"><img src="images/activity.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Business Fleet Tracking</div></div></a>
              <a href="services/consultancy/training.html" class="individual-link-nav w-inline-block"><img src="images/training.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Training</div></div></a>
              <a href="services/web-development/ai-chatbots.html" class="individual-link-nav w-inline-block"><img src="images/ai-chatbots.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>AI Chatbots</div></div></a>
              <a href="services/smart-home-automations/packages.html" class="individual-link-nav w-inline-block"><img src="images/mage_notion.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Smart Home Packages</div></div></a>
              <a href="services/fleet-management-telematics/vehicle-security.html" class="individual-link-nav w-inline-block"><img src="images/activity.svg" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>Vehicle Security</div></div></a>
              <a href="services/consultancy/ai-readiness-assessment.html" class="individual-link-nav w-inline-block"><img src="images/ai-assess-train.png" loading="lazy" alt="" class="service-icon"><div class="service-div-header"><div>AI Readiness Assessment</div></div></a>
            </div>`;

const MOBILE = `              <a href="index.html" class="nav-link">Home</a>
              <a href="about.html" class="nav-link">About</a>
              <div class="nav-link">Services</div>
              <a href="services/web-development/index.html" class="nav-link">Web Development</a>
              <a href="services/smart-home-automations/index.html" class="nav-link">Smart Home Automations</a>
              <a href="services/fleet-management-telematics/index.html" class="nav-link">Fleet Management &amp; Telematics</a>
              <a href="services/consultancy/index.html" class="nav-link">Consultancy</a>
              <a href="portfolio.html" class="nav-link">Portfolio</a>
              <a href="blog.html" class="nav-link">Blog</a>
              <a href="#contact-section" class="nav-link">Contact</a>`;

const FOOTER = `                <a href="index.html" class="footer-link">Home</a>
                <a href="about.html" class="footer-link">About</a>
                <a href="services/web-development/index.html" class="footer-link">Web Development</a>
                <a href="services/smart-home-automations/index.html" class="footer-link">Smart Home Automations</a>
                <a href="services/fleet-management-telematics/index.html" class="footer-link">Fleet Management &amp; Telematics</a>
                <a href="services/consultancy/index.html" class="footer-link">Consultancy</a>
                <a href="portfolio.html" class="footer-link">Portfolio</a>
                <a href="blog.html" class="footer-link">Blog</a>`;

function patch(file, pre = '') {
  let html = fs.readFileSync(path.join(ROOT, file), 'utf8');
  // Remove Smart Home / Fleet top nav links
  html = html.replace(/\s*<a href="[^"]*smart-home[^"]*" class="individual-nav-link[^"]*">[\s\S]*?<\/a>\s*/g, '');
  html = html.replace(/\s*<a href="[^"]*fleet-management[^"]*" class="individual-nav-link[^"]*">[\s\S]*?<\/a>\s*/g, '');
  // Replace mega menu
  html = html.replace(/<div class="innergrid melior-nav[^"]*">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<div class="nav-container">/, `<div class="cta-wrap nav">${NEW_MEGA.replace(/images\//g, pre + 'images/').replace(/services\//g, pre + 'services/')}</div></div></div><div class="nav-container">`);
  // Mobile nav
  html = html.replace(/<div class="nav-links-wrap">[\s\S]*?<\/div>\s*<div class="nav-bottom-links">/, `<div class="nav-links-wrap">\n${MOBILE.replace(/index\.html/g, pre + 'index.html').replace(/about\.html/g, pre + 'about.html').replace(/services\//g, pre + 'services/').replace(/portfolio\.html/g, pre + 'portfolio.html').replace(/blog\.html/g, pre + 'blog.html')}\n            </div>\n            <div class="nav-bottom-links">`);
  // Footer
  html = html.replace(/<div class="top-link-wrap">[\s\S]*?<\/div>\s*<div class="bottom-link-wrap">/, `<div class="top-link-wrap">\n${FOOTER.replace(/index\.html/g, pre + 'index.html').replace(/about\.html/g, pre + 'about.html').replace(/services\//g, pre + 'services/').replace(/portfolio\.html/g, pre + 'portfolio.html').replace(/blog\.html/g, pre + 'blog.html')}\n              </div>\n              <div class="bottom-link-wrap">`);
  if (!html.includes('melior-nav-four-col') && html.includes('melior-pages.css')) {
    html = html.replace('</style>', '.innergrid.melior-nav-four-col{grid-template-columns:repeat(4,1fr);}@media(max-width:991px){.innergrid.melior-nav-four-col{grid-template-columns:repeat(2,1fr);}}\n</style>');
  }
  fs.writeFileSync(path.join(ROOT, file), html, 'utf8');
  console.log('Patched', file);
}

['index.html', 'about.html', 'blog.html', 'portfolio.html'].forEach(f => patch(f, f === 'index.html' ? '' : ''));
console.log('Done.');
